import { Link, Section, Text } from "react-email";
import { site } from "@/content/site";
import { fillLegal } from "@/content/legal";
import { localizePath } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { fill } from "@/i18n/format";
import { choiceLabels, sampleEnquiry, type Enquiry } from "./enquiry";
import { Card, EmailLayout, Headline, Label, NightCard, Row } from "./layout";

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
          <Text className="m-0 text-[12px] leading-[18px] text-dim">
            {copy.why}
          </Text>
          <Text className="m-0 mt-[8px] text-[12px] leading-[18px] text-dim">
            {fillLegal(dict.footer.imprint)}
          </Text>
          <Text className="m-0 mt-[8px] text-[12px] leading-[18px]">
            <Link
              href={site.url + localizePath(locale, "/privacy")}
              className="text-dim underline"
            >
              {dict.ui.privacy}
            </Link>
          </Text>
        </>
      }
    >
      <Headline>{fill(copy.greeting, enquiry.name.split(" ")[0])}</Headline>
      <Text className="m-0 mt-[16px] text-[17px] leading-[26px] text-dim">
        {copy.intro}
      </Text>

      <Section className="mt-[40px] mb-[12px]">
        <Label>{copy.summary}</Label>
      </Section>
      <Card>
        <Row label={fields.services} first>
          {choices.services}
        </Row>
        {choices.budget && <Row label={fields.budget}>{choices.budget}</Row>}
        {choices.timeline && (
          <Row label={fields.timeline}>{choices.timeline}</Row>
        )}
        {enquiry.company && <Row label={fields.company}>{enquiry.company}</Row>}
        {enquiry.website && <Row label={fields.website}>{enquiry.website}</Row>}
        <Row label={fields.details}>{enquiry.details}</Row>
      </Card>

      <NightCard>
        <Text className="m-0 font-display text-[28px] leading-[32px] font-normal text-on-night">
          {copy.replyHint}
        </Text>
        <Text className="m-0 mt-[24px] text-[15px] leading-[22px] text-night-dim">
          {copy.signoff}
          <br />
          <span className="text-on-night">{copy.team}</span>
        </Text>
      </NightCard>
    </EmailLayout>
  );
}

EnquiryConfirmation.PreviewProps = { enquiry: sampleEnquiry };
