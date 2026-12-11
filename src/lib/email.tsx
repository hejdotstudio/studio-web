import { render } from "react-email";
import { Resend } from "resend";
import { site } from "@/content/site";
import { dictionaries } from "@/i18n/dictionaries";
import EnquiryConfirmation from "@/emails/enquiry-confirmation";
import { choiceLabels, type Enquiry } from "@/emails/enquiry";
import EnquiryNotification from "@/emails/enquiry-notification";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

async function renderEmail(email: React.ReactElement) {
  return {
    html: await render(email),
    text: await render(email, { plainText: true }),
  };
}

/**
 * Sends a new enquiry to sales@ (in English) and a confirmation to the sender (in their
 * language). Returns false only if the studio's copy didn't go out: the sender then sees an
 * error and can try again. A failed confirmation is logged but doesn't fail the enquiry.
 */
export async function sendEnquiry(
  enquiry: Enquiry,
  id: string,
): Promise<boolean> {
  if (!resend) {
    // Local development without a key: show the enquiry in the terminal instead.
    console.warn(
      "[contact] RESEND_API_KEY is not set; enquiry not emailed:",
      enquiry,
    );
    return process.env.NODE_ENV !== "production";
  }

  const services = choiceLabels(enquiry, "en").services;
  const notification = await resend.emails.send(
    {
      from: site.email.from.notification,
      to: site.email.sales,
      // Quoted, without quotes or brackets of its own, so a name can't add an address.
      replyTo: `"${enquiry.name.replace(/["<>\\]/g, "")}" <${enquiry.email}>`,
      subject: `${process.env.SITE_ENV === "staging" ? "[staging] " : ""}New enquiry: ${enquiry.name}${enquiry.company ? `, ${enquiry.company}` : ""} (${services})`,
      ...(await renderEmail(<EnquiryNotification enquiry={enquiry} />)),
      tags: [{ name: "type", value: "enquiry-notification" }],
    },
    { idempotencyKey: `enquiry-notification/${id}` },
  );
  if (notification.error) {
    console.error(
      "[contact] Couldn't send the enquiry to sales:",
      notification.error,
    );
    return false;
  }

  const confirmation = await resend.emails.send(
    {
      from: site.email.from.confirmation,
      to: enquiry.email,
      replyTo: site.email.sales,
      subject: dictionaries[enquiry.locale].email.subject,
      ...(await renderEmail(<EnquiryConfirmation enquiry={enquiry} />)),
      tags: [{ name: "type", value: "enquiry-confirmation" }],
    },
    { idempotencyKey: `enquiry-confirmation/${id}` },
  );
  if (confirmation.error) {
    console.error(
      "[contact] Couldn't send the confirmation:",
      confirmation.error,
    );
  }

  return true;
}
