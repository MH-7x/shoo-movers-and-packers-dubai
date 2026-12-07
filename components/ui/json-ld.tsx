type JsonLdProps = {
  data: object;
  id?: string;
};

/**
 * The three characters that are legal inside a JSON string but hostile inside
 * an inline <script> element:
 *
 *   "<"      so a "</script>" in any value cannot close the tag early
 *   U+2028   LINE SEPARATOR      - a literal line terminator in JavaScript
 *   U+2029   PARAGRAPH SEPARATOR - likewise
 *
 * Each maps to its JSON escape sequence, i.e. the six characters \u003c, not
 * the character itself. Writing "\u003c" with a single backslash in a TS
 * string literal produces "<", which is why the previous version of this file
 * replaced "<" with itself and silently did nothing.
 *
 * The pattern and keys are built with String.fromCharCode so that no literal
 * line separator is ever present in this source file, where it would terminate
 * the enclosing expression.
 */
const LINE_SEPARATOR = String.fromCharCode(0x2028);
const PARAGRAPH_SEPARATOR = String.fromCharCode(0x2029);

const SCRIPT_UNSAFE = new RegExp(
  "[<" + LINE_SEPARATOR + PARAGRAPH_SEPARATOR + "]",
  "g",
);

const SCRIPT_ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  [LINE_SEPARATOR]: "\\u2028",
  [PARAGRAPH_SEPARATOR]: "\\u2029",
};

/** JSON, made safe to embed in an inline <script> element. */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(
    SCRIPT_UNSAFE,
    (character) => SCRIPT_ESCAPES[character],
  );
}

/** Server-rendered JSON-LD script tag. */
export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
