import { Heading, Link, Section, Text } from "react-email";
import { site } from "@/content/site";
import { fillLegal } from "@/content/legal";
import { localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fill } from "@/i18n/format";
import { choiceLabels, sampleEnquiry, type Enquiry } from "./enquiry";
import { EmailLayout, Label, Row } from "./layout";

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
        className="m-0 text-[30px] leading-[36px] font-medium tracking-[-0.02em] text-ink"
      >
        {fill(copy.greeting, enquiry.name.split(" ")[0])}
      </Heading>
      <Text className="m-0 mt-[16px] text-[16px] leading-[25px] text-ink">
        {copy.intro}
      </Text>
      <Text className="m-0 mt-[12px] text-[16px] leading-[25px] text-ink-muted">
        {copy.replyHint}
      </Text>

      <Section className="mt-[40px] pb-[10px]">
        <Label locale={locale}>{copy.summary}</Label>
      </Section>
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

      <Text className="m-0 mt-[32px] text-[16px] leading-[25px] text-ink">
        {copy.signoff}
        <br />
        {copy.team}
      </Text>
    </EmailLayout>
  );
}

EnquiryConfirmation.PreviewProps = { enquiry: sampleEnquiry };
