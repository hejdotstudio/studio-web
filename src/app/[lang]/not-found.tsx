import Link from "next/link";
import { getI18n } from "@/i18n/server";

export default async function NotFound() {
  const { dict, href } = await getI18n();

  return (
    <div className="container-page">
      <h1 className="mt-20 max-w-[30ch] text-title font-medium md:mt-28">
        {dict.notFound.title}{" "}
        <span className="text-ink-muted">{dict.notFound.body}</span>
      </h1>
      <Link href={href("/")} className="pill mt-12">
        {dict.notFound.back}
      </Link>
    </div>
  );
}
