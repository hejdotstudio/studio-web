import { Heading, Link, Section, Text } from "react-email";
import { site } from "@/content/site";
import { fillLegal } from "@/content/legal";
import { localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fill } from "@/i18n/format";
import { choiceLabels, sampleEnquiry, type Enquiry } from "./enquiry";
import { Card, CobaltCard, EmailLayout, Label, Row } from "./layout";

/** To the sender: "we've got your message", in the language they used the site in. */
export default function EnquiryConfirmation({ enquiry }: { enquiry: Enquiry }) {
  const { locale } = enquiry;
  const dict = dictionaries[locale];
  const copy = dict.email;
  const fields = dict.contact.fields;
  const choices = choiceLabels(enquiry, locale);

  return (
    <EmailLayout
      locale={locale}
      preview={copy.preview}
      footer={
        <>
          <Text className="m-0 text-[12px] leading-[18px] text-ink-muted">
            {copy.why}
          </Text>
          <Text className="m-0 mt-[8px] text-[12px] leading-[18px] text-ink-muted">
            {fillLegal(dict.footer.imprint)}
          </Text>
          <Text className="m-0 mt-[8px] text-[12px] leading-[18px]">
            <Link
              href={site.url + localizePath(locale, "/privacy")}
              className="text-ink-muted underline"
            >
              {dict.ui.privacy}
            </Link>
          </Text>
        </>
      }
    >
      <Heading
        as="h1"
        className="m-0 text-[34px] leading-[38px] font-medium tracking-[-0.03em] text-ink"
      >
        {fill(copy.greeting, enquiry.name.split(" ")[0])}
      </Heading>
      <Text className="m-0 mt-[16px] text-[17px] leading-[26px] text-ink-muted">
        {copy.intro}
      </Text>

      <Section className="mt-[40px] mb-[12px]">
        <Label locale={locale}>{copy.summary}</Label>
      </Section>
      <Card>
        <Row locale={locale} label={fields.services}>
          {choices.services}
        </Row>
        {choices.budget && (
          <Row locale={locale} label={fields.budget}>
            {choices.budget}
          </Row>
        )}
        {choices.timeline && (
          <Row locale={locale} label={fields.timeline}>
            {choices.timeline}
          </Row>
        )}
        {enquiry.company && (
          <Row locale={locale} label={fields.company}>
            {enquiry.company}
          </Row>
        )}
        <Row locale={locale} label={fields.details}>
          {enquiry.details}
        </Row>
      </Card>

      <CobaltCard>
        <Text className="m-0 text-[20px] leading-[28px] font-medium tracking-[-0.01em] text-paper">
          {copy.replyHint}
        </Text>
        <Text className="m-0 mt-[24px] text-[15px] leading-[22px] text-cobalt-muted">
          {copy.signoff}
          <br />
          {copy.team}
        </Text>
      </CobaltCard>
    </EmailLayout>
  );
}

EnquiryConfirmation.PreviewProps = { enquiry: sampleEnquiry };
