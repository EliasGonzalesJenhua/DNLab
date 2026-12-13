import { notFound } from "next/navigation";
import { DNLabApp } from "../page";

const legacyViews: Record<string, "home" | "about" | "products" | "news" | "contact" | "article"> = {
  "index.html": "home",
  "about.html": "about",
  "products.html": "products",
  "news.html": "news",
  "contact.html": "contact",
  "nutricion-clinica-covid19.html": "article",
};

export default async function LegacyHtmlRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const initialView = legacyViews[slug];
  if (!initialView) notFound();
  return <DNLabApp initialView={initialView} />;
}
