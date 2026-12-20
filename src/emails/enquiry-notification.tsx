import { Link, Section, Text } from "react-email";
import { site } from "@/content/site";
import { choiceLabels, sampleEnquiry, type Enquiry } from "./enquiry";
import { Card, EmailLayout, PillButton, Row } from "./layout";

/** To the studio (sales@): a new enquiry, always in English. Replying goes to the sender. */
export default function EnquiryNotification({ enquiry }: { enquiry: Enquiry }) {
  const choices = choiceLabels(enquiry, "en");
  const language = new Intl.DisplayNames(["en"], { type: "language" }).of(
    enquiry.locale,
  );
  const received = enquiry.submittedAt.toLocaleString("en-GB", {
    timeZone: site.timeZone,
    dateStyle: "long",
    timeStyle: "short",
  });

  return (
    <EmailLayout
      locale="en"
      preview={`${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}: ${choices.services}`}
      label="New enquiry"
      title={enquiry.name}
      soft={enquiry.company || undefined}
      footer={
        <Text className="m-0 text-[12px] leading-[18px] text-dim">
          Sent from the contact form on hej.studio on {received}. The sender got
          a confirmation in {language}.
        </Text>
      }
    >
      <Section className="mb-[8px]">
        <PillButton href={`mailto:${enquiry.email}`}>
          Reply to {enquiry.name.split(" ")[0]}
        </PillButton>
      </Section>

      <Card>
        <Row label="Project details" first>
          {enquiry.details}
        </Row>
        <Row label="What they need">{choices.services}</Row>
        {choices.budget && <Row label="Budget">{choices.budget}</Row>}
        {choices.timeline && <Row label="Timeline">{choices.timeline}</Row>}
        <Row label="Email">
          <Link href={`mailto:${enquiry.email}`} className="text-sky underline">
            {enquiry.email}
          </Link>
        </Row>
        {enquiry.company && <Row label="Company">{enquiry.company}</Row>}
        {enquiry.website && <Row label="Website">{enquiry.website}</Row>}
        <Row label="Language">{language}</Row>
      </Card>
    </EmailLayout>
  );
}

EnquiryNotification.PreviewProps = { enquiry: sampleEnquiry };
