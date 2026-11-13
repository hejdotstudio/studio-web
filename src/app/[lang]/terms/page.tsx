import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { getLegal } from "@/content/legal";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getI18n();
  const { title, description } = getLegal(locale, "terms");
  return { title, description, alternates: alternates(locale, "/terms") };
}

export default function Page() {
  return <LegalPage doc="terms" />;
}
