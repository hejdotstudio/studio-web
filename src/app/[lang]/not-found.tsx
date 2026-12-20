import Image from "next/image";
import { Go } from "@/components/ui/go";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { dict, href } = await getI18n();
  return (
    <section className="hero lost">
      <div className="wrap hero-in">
        <p className="phead-label">(404)</p>
        <h1 className="hero-title">{dict.notFound.title}</h1>
        <p className="hero-lede">{dict.notFound.body}</p>
        <div className="acts">
          <Go href={href("/")} tone="sun">
            {dict.notFound.back}
          </Go>
        </div>
      </div>
      <div className="hero-city">
        <Image
          src="/art/ostrava.jpg"
          alt=""
          width={3000}
          height={1286}
          sizes="100vw"
        />
      </div>
    </section>
  );
}
