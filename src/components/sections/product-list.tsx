import { getProducts, type ProductStatus } from "@/content/products";
import { ArrowUpRight } from "@/components/ui/icons";
import { SampleTag } from "@/components/ui/sample-tag";
import { getI18n } from "@/i18n/server";
import { tagClasses } from "@/components/ui/tag";
import { cn } from "@/lib/cn";

export async function ProductList() {
  const { dict } = await getI18n();
  const products = getProducts(dict);

  return (
    <ul className="flex flex-col gap-3">
      {products.map((product) => {
        const content = (
          <>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:col-span-4">
              <h3 className="text-h3">{product.name}</h3>
              <StatusBadge
                status={product.status}
                label={dict.status[product.status]}
              />
              {product.sample && <SampleTag className="text-ink-muted" />}
            </div>
            <div className="md:col-span-4">
              <p className="font-medium">{product.tagline}</p>
              <p className="mt-2 max-w-[44ch] text-ink-muted">
                {product.description}
              </p>
            </div>
            <span className="label self-start text-ink-muted md:col-span-1 md:justify-self-end">
              {product.href ? (
                <span className="inline-flex items-center gap-1">
                  {dict.ui.visit}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              ) : (
                dict.ui.soon
              )}
            </span>
          </>
        );
        const rowClasses =
          "reveal pixel-frame grid gap-4 p-6 [--pixel-fill:var(--color-surface)] [--pixel-line:var(--color-surface)] [--pixel-size:4px] md:grid-cols-9 md:gap-x-10 md:px-10 md:py-10";

        return (
          <li key={product.name}>
            {product.href ? (
              <a
                href={product.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  rowClasses,
                  "group hover:[--pixel-fill:var(--color-surface-strong)] hover:[--pixel-line:var(--color-surface-strong)]",
                )}
              >
                {content}
              </a>
            ) : (
              <div className={rowClasses}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function StatusBadge({
  status,
  label,
}: {
  status: ProductStatus;
  label: string;
}) {
  return (
    <span
      className={cn(
        tagClasses,
        "pixel-corners",
        status === "live" && "bg-success/10 text-success",
        status === "beta" && "bg-cobalt/10 text-cobalt",
        status === "soon" && "bg-surface-strong text-ink-muted",
      )}
    >
      <span aria-hidden className="size-1.5 bg-current" />
      {label}
    </span>
  );
}
