import { ButtonLink } from "@/components/ui/button";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { dict, href } = await getI18n();

  return (
    <section className="container-page pt-16 pb-24 md:pt-28 md:pb-36">
      <p
        aria-hidden
        className="font-pixel text-[clamp(6rem,22vw,16rem)] leading-[0.8] text-cobalt"
      >
        404
      </p>
      <p className="sr-only">404</p>
      <h1 className="mt-10 max-w-[16ch] text-h1">{dict.notFound.title}</h1>
      <p className="mt-8 max-w-[44ch] text-lead text-ink-muted">
        {dict.notFound.body}
      </p>
      <div className="mt-10">
        <ButtonLink href={href("/")} arrow>
          {dict.notFound.back}
        </ButtonLink>
      </div>
    </section>
  );
}
