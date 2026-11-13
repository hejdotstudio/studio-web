import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { StatusBadge } from "@/components/sections/product-list";
import { ButtonLink } from "@/components/ui/button";
import { Placeholder } from "@/components/ui/placeholder";
import { SampleTag } from "@/components/ui/sample-tag";
import { PageHeader } from "@/components/ui/section";
import { getProducts } from "@/content/products";
import { fill } from "@/i18n/format";
import { alternates } from "@/i18n/metadata";
import { getI18n } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getI18n();
  return {
    title: dict.productsPage.label,
    description: dict.productsPage.metaDescription,
    alternates: alternates(locale, "/products"),
  };
}

export default async function ProductsPage() {
  const { dict, href } = await getI18n();
  const products = getProducts(dict);

  return (
    <>
      <PageHeader
        label={dict.productsPage.label}
        title={dict.productsPage.title}
        intro={dict.productsPage.intro}
      />

      <div className="container-page flex flex-col gap-24 pb-24 md:gap-36 md:pb-36">
        {products.map((product, index) => (
          <section
            key={product.name}
            className="reveal grid gap-10 md:grid-cols-12 md:gap-x-10"
          >
            <div className="flex flex-col md:col-span-5">
              <div className="label flex items-center gap-4 text-ink-muted">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <StatusBadge
                  status={product.status}
                  label={dict.status[product.status]}
                />
                {product.sample && <SampleTag />}
              </div>
              <h2 className="mt-8 text-h2">{product.name}</h2>
              <p className="mt-4 text-lead">{product.tagline}</p>
              <p className="mt-4 max-w-[44ch] text-ink-muted">
                {product.description}
              </p>
              <div className="mt-8">
                {product.href ? (
                  <ButtonLink href={product.href} variant="secondary">
                    {fill(dict.productsPage.visit, product.name)}
                  </ButtonLink>
                ) : (
                  <ButtonLink href={href("/contact")} variant="quiet" arrow>
                    {dict.productsPage.notify}
                  </ButtonLink>
                )}
              </div>
            </div>
            <div className="md:col-span-7">
              <Placeholder
                caption={product.name}
                art={product.art}
                src={product.image}
                ratio="16/10"
                variant={index % 2 === 0 ? "cobalt" : "surface"}
              />
            </div>
          </section>
        ))}
      </div>

      <CtaBand />
    </>
  );
}
