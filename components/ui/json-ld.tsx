type JsonLdProps = {
  data: object;
  id?: string;
};

/**
 * Server-rendered JSON-LD script. Escapes "<" (stops "</script>" breaking out of
 * the tag) and the U+2028/U+2029 line separators.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data)
          .replace(/</g, "\u003c")
          .replace(/\u2028/g, "\u2028")
          .replace(/\u2029/g, "\u2029"),
      }}
    />
  );
}
