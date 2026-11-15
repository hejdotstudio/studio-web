import { cacheLife } from "next/cache";
import { site } from "@/content/site";

// The overall state of the incident.io status page, from its public widget API
// (https://docs.incident.io/status-pages/widget-api). Read on the server and cached, so
// visitors' browsers never call incident.io, and only the summary is used: no incident text
// from the response reaches the page.

export type SiteStatus =
  "operational" | "maintenance" | "degraded" | "partial" | "major";

const impacts: Record<string, SiteStatus> = {
  degraded_performance: "degraded",
  partial_outage: "partial",
  full_outage: "major",
};
const severity: SiteStatus[] = [
  "operational",
  "maintenance",
  "degraded",
  "partial",
  "major",
];

/** The worst current state, or null when the status page can't be read. */
export async function getSiteStatus(): Promise<SiteStatus | null> {
  "use cache";
  // incident.io caches the response for 30s and suggests polling every 30–60s. A minute
  // here keeps it in the prerendered page and refreshes it in the background.
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });

  try {
    const response = await fetch(`${site.statusPage}/api/v1/summary`, {
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    if (typeof data !== "object" || data === null) return null;
    const { ongoing_incidents: incidents, in_progress_maintenances: works } =
      data as Record<string, unknown>;

    let worst: SiteStatus = "operational";
    const raise = (status: SiteStatus) => {
      if (severity.indexOf(status) > severity.indexOf(worst)) worst = status;
    };
    if (Array.isArray(works) && works.length > 0) raise("maintenance");
    if (Array.isArray(incidents)) {
      for (const incident of incidents) {
        const impact = (incident as { current_worst_impact?: unknown })
          ?.current_worst_impact;
        // Like the status page itself: an incident whose impact is back to "operational"
        // (usually while monitoring) leaves the state as it is; an unknown impact counts
        // as degraded rather than all clear.
        if (impact === "operational") continue;
        raise(
          typeof impact === "string" && impact in impacts
            ? impacts[impact]
            : "degraded",
        );
      }
    }
    return worst;
  } catch {
    return null;
  }
}
