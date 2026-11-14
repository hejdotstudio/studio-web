import { Button, Heading, Link, Text } from "react-email";
import { site } from "@/content/site";
import { choiceLabels, sampleEnquiry, type Enquiry } from "./enquiry";
import { Card, EmailLayout, Label, Row } from "./layout";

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
      footer={
        <Text className="m-0 text-[12px] leading-[18px] text-ink-muted">
          Sent from the contact form on hej.studio on {received}. The sender got
          a confirmation in {language}.
        </Text>
      }
    >
      <Label locale="en">New enquiry</Label>
      <Heading
        as="h1"
        className="m-0 mt-[12px] text-[34px] leading-[38px] font-medium tracking-[-0.03em] text-ink"
      >
        {enquiry.name}
        {enquiry.company && (
          <span className="text-ink-muted"> · {enquiry.company}</span>
        )}
      </Heading>
      <Button
        href={`mailto:${enquiry.email}`}
        className="mt-[24px] mb-[32px] box-border rounded-[6px] bg-cobalt px-[20px] py-[13px] text-[15px] leading-[18px] font-medium text-paper no-underline"
      >
        Reply to {enquiry.name.split(" ")[0]}
      </Button>

      <Card>
        <Row locale="en" label="Project details">
          {enquiry.details}
        </Row>
        <Row locale="en" label="What they need">
          {choices.services}
        </Row>
        {choices.budget && (
          <Row locale="en" label="Budget">
            {choices.budget}
          </Row>
        )}
        {choices.timeline && (
          <Row locale="en" label="Timeline">
            {choices.timeline}
          </Row>
        )}
        <Row locale="en" label="Email">
          <Link
            href={`mailto:${enquiry.email}`}
            className="text-cobalt underline"
          >
            {enquiry.email}
          </Link>
        </Row>
        {enquiry.company && (
          <Row locale="en" label="Company">
            {enquiry.company}
          </Row>
        )}
        <Row locale="en" label="Language">
          {language}
        </Row>
      </Card>
    </EmailLayout>
  );
}

EnquiryNotification.PreviewProps = { enquiry: sampleEnquiry };
