import { Go } from "@/components/ui/go";
import { SubHero } from "@/components/ui/sub-hero";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { dict, href } = await getI18n();

  return (
    <SubHero kicker="404" title={dict.notFound.title} lede={dict.notFound.body}>
      <div
        className="acts intro"
        style={{ "--dl": "360ms" } as React.CSSProperties}
      >
        <Go href={href("/")}>{dict.notFound.back}</Go>
      </div>
    </SubHero>
  );
}
