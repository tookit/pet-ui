import { jsonLdScript, type JsonLdObject } from "@/lib/seo";

/** Renders a schema.org JSON-LD script tag for search and answer engines. */
export function JsonLd({ data }: { data: JsonLdObject | JsonLdObject[] }) {
  return <script {...jsonLdScript(data)} />;
}
