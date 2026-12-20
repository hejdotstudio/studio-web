import { FaqItem } from "@/components/ui/faq-item";
import { Label } from "./label";

/** Questions as big rows over hairlines; a + that turns into an ×. */
export function FaqList({
  label,
  items,
}: {
  label: string;
  items: { question: string; answer: string }[];
}) {
  return (
    <section className="sec faq" aria-label={label}>
      <div className="wrap">
        <Label>{label}</Label>
        <div className="faq-list">
          {items.map((item) => (
            <FaqItem key={item.question} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
