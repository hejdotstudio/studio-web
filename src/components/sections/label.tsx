/**
 * A section title in (ant)'s manner: lowercase words in brackets over a hairline that runs
 * the width of the page. `as` keeps the outline right where a bigger heading follows.
 */
export function Label({
  children,
  as: Tag = "h2",
  id,
}: {
  children: string;
  as?: "h2" | "p";
  id?: string;
}) {
  return (
    <div className="label-row">
      <Tag className="label" id={id}>
        {children}
      </Tag>
    </div>
  );
}
