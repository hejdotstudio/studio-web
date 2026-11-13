import { notFound } from "next/navigation";

// Always a 404, so there is nothing to prefetch instantly.
export const instant = false;

// Any unknown URL inside a language renders that language's not-found page.
export default function CatchAll() {
  notFound();
}
