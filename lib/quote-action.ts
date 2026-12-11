"use server";

import { BUSINESS } from "./constants";
import type { QuoteField, QuoteState } from "./quote-types";

/* =========================================================
   VALIDATION
========================================================= */

const MOVING_TYPES: Record<string, string> = {
  home: "House Moving",
  villa: "Villa Moving",
  apartment: "Apartment Moving",
  office: "Office Moving",
  furniture: "Furniture Only",
  moving_storage: "Moving & Storage",
  other: "Other",
  // "Home size" options of the detailed form.
  studio: "Studio",
  "1br": "1BR",
  "2br": "2BR",
  "3br": "3BR",
  few_items: "Few items",
};

/** UAE number, tolerant of spaces, dashes, a +971 prefix or a leading 0. */
function normalisePhone(raw: string): string | null {
  const local = raw
    .replace(/[^\d+]/g, "")
    .replace(/^\+?971/, "")
    .replace(/^0+/, "");

  // UAE subscriber numbers are 8 (landline) or 9 (mobile) digits.
  if (!/^\d{8,9}$/.test(local)) return null;

  return `+971${local}`;
}

/** Today in Asia/Dubai, which is UTC+4 year round (no DST). */
function todayInDubai(): string {
  return new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** "7 December 2026" — en-GB, matching the rest of the site. */
function formatSubmittedDate(): string {
  return new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dubai",
  });
}

/** "D Month YYYY" for the customer's chosen moving date, or a plain fallback. */
function formatMovingDate(iso: string): string {
  if (!iso) return "Not specified";
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

const CONTACT_FALLBACK =
  `We could not send your request just now. Please call or WhatsApp us on ` +
  `${BUSINESS.phoneDisplay} and we will help you straight away.`;

/* =========================================================
   EMAIL TEMPLATE
========================================================= */

/** Escapes text for safe interpolation into HTML — every form value is user input. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** One label/value row in the details table. */
function detailRow(label: string, value: string, isLast = false): string {
  return `
    <tr>
      <td style="padding:12px 0;${isLast ? "" : "border-bottom:1px solid #ececec;"}font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#3a3a3a;width:140px;vertical-align:top;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:12px 0;${isLast ? "" : "border-bottom:1px solid #ececec;"}font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#000000;vertical-align:top;">
        ${value}
      </td>
    </tr>`;
}

type QuoteValues = {
  name: string;
  phone: string;
  movingType: string;
  date: string;
  details: string;
  /** Only sent by the detailed form. */
  moveFrom: string;
  moveTo: string;
};

/**
 * Branded HTML email: the brand's yellow/black header band from
 * app/globals.css (--color-primary #ffdc39, --color-secondary #000000,
 * --color-dark #262626), a plain white body with a details table, and the
 * raw lead at the bottom as inline-styled HTML that reads correctly even in
 * email clients that strip most CSS.
 */
function buildQuoteEmailHtml(values: QuoteValues, phone: string): string {
  const name = escapeHtml(values.name);
  const movingType = escapeHtml(
    MOVING_TYPES[values.movingType] ?? values.movingType,
  );
  const movingDate = escapeHtml(formatMovingDate(values.date));
  const details = values.details
    ? escapeHtml(values.details).replace(/\n/g, "<br>")
    : '<span style="color:#6b6b6b;">No details given.</span>';

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>New website quote</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f2f2f2;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f2f2f2;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:600px;max-width:92%;background-color:#ffffff;border-radius:12px;overflow:hidden;">

            <!-- Brand header -->
            <tr>
              <td style="background-color:#262626;padding:24px 32px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family:Arial,Helvetica,sans-serif;">
                      <span style="display:inline-block;background-color:#ffdc39;color:#000000;font-weight:bold;font-size:13px;letter-spacing:0.04em;text-transform:uppercase;border-radius:999px;padding:6px 14px;">
                        SHOO Movers and Packers
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Headline -->
            <tr>
              <td style="padding:32px 32px 8px;">
                <h1 style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:22px;line-height:1.3;color:#000000;">
                  New quote request from the website
                </h1>
                <p style="margin:8px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#6b6b6b;">
                  Submitted ${escapeHtml(formatSubmittedDate())} via the quote form
                </p>
              </td>
            </tr>

            <!-- Details table -->
            <tr>
              <td style="padding:24px 32px 8px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${detailRow("Name", name)}
                  ${detailRow(
                    "Phone",
                    `<a href="tel:${phone}" style="color:#000000;font-weight:bold;text-decoration:underline;">${escapeHtml(phone)}</a>`,
                  )}
                  ${detailRow(
                    "WhatsApp",
                    `<a href="https://wa.me/${phone.replace("+", "")}" style="color:#075e54;font-weight:bold;text-decoration:underline;">Message on WhatsApp</a>`,
                  )}
                  ${values.moveFrom ? detailRow("Moving from", escapeHtml(values.moveFrom)) : ""}
                  ${values.moveTo ? detailRow("Moving to", escapeHtml(values.moveTo)) : ""}
                  ${detailRow("Moving type", movingType)}
                  ${detailRow("Moving date", movingDate, true)}
                </table>
              </td>
            </tr>

            <!-- Free-text details -->
            <tr>
              <td style="padding:8px 32px 32px;">
                <p style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:0.04em;text-transform:uppercase;color:#3a3a3a;">
                  Moving details
                </p>
                <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#000000;background-color:#f2f2f2;border-radius:8px;padding:16px;">
                  ${details}
                </div>
              </td>
            </tr>

            <!-- CTA -->
            <tr>
              <td style="padding:0 32px 32px;">
                <a href="tel:${phone}" style="display:inline-block;background-color:#ffdc39;color:#000000;font-family:Arial,Helvetica,sans-serif;font-weight:bold;font-size:15px;text-decoration:none;border-radius:8px;padding:12px 24px;">
                  Call ${escapeHtml(phone)}
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#f2f2f2;padding:20px 32px;">
                <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6b6b6b;">
                  This lead was submitted through the quote form on
                  shoomoversandpackersdubai.com and sent only to
                  ${escapeHtml(BUSINESS.email)}.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/** Plain-text fallback for clients that cannot render HTML. */
function buildQuoteEmailText(values: QuoteValues, phone: string): string {
  return [
    "New Quote Request",
    `Submitted: ${formatSubmittedDate()}`,
    "",
    `Name:        ${values.name}`,
    `Phone:       ${phone}`,
    ...(values.moveFrom ? [`Moving from: ${values.moveFrom}`] : []),
    ...(values.moveTo ? [`Moving to:   ${values.moveTo}`] : []),
    `Moving type: ${MOVING_TYPES[values.movingType] ?? values.movingType}`,
    `Moving date: ${formatMovingDate(values.date)}`,
    "",
    "Details:",
    values.details || "(none given)",
  ].join("\n");
}

/* =========================================================
   ACTION
========================================================= */

export async function submitQuote(
  _prevState: QuoteState,
  formData: FormData,
): Promise<QuoteState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();

  const values = {
    name: get("name"),
    phone: get("phone"),
    movingType: get("movingType"),
    date: get("date"),
    details: get("details"),
    moveFrom: get("moveFrom"),
    moveTo: get("moveTo"),
  };

  // Honeypot. A real user never sees this field, so anything in it is a bot.
  // Report success so the bot gets no signal, and send nothing.
  if (get("company")) {
    return {
      status: "success",
      message: "Thanks — we have your request and will call you shortly.",
      errors: {},
      values: {},
    };
  }

  const errors: Partial<Record<QuoteField, string>> = {};

  if (values.name.length < 2) {
    errors.name = "Please enter your name.";
  } else if (values.name.length > 100) {
    errors.name = "Please shorten your name to 100 characters or fewer.";
  }

  const phone = normalisePhone(values.phone);
  if (!phone) {
    errors.phone = "Enter a UAE number, for example 054 188 9225.";
  }

  if (!MOVING_TYPES[values.movingType]) {
    errors.movingType = formData.has("moveFrom")
      ? "Please choose your home size."
      : "Please choose the type of move.";
  }

  for (const key of ["moveFrom", "moveTo"] as const) {
    if (values[key].length > 200) {
      errors[key] = "Please shorten this to 200 characters or fewer.";
    }
  }

  if (values.date && values.date < todayInDubai()) {
    errors.date = "Please choose today or a later date.";
  }

  if (values.details.length > 2000) {
    errors.details = "Please shorten the details to 2000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      errors,
      values,
    };
  }

  // Every validation failure above (including a bad phone) already returned,
  // so this is unreachable — it only narrows `phone` from `string | null` to
  // `string` for TypeScript.
  if (!phone) {
    throw new Error("unreachable: phone passed validation but is still null");
  }

  /* ---- Deliver the lead ---- */

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM;

  // Every lead goes to the business inbox only. This is intentionally not
  // configurable per-request or via an env override that could be pointed
  // elsewhere — a lead enquiry must never be routed to anyone else.
  const to = BUSINESS.email;

  // A lead must never be lost in silence. If delivery is not configured or
  // fails, log the enquiry so it is recoverable from the server logs and tell
  // the user to use a channel that does work.
  if (!apiKey || !from) {
    console.error(
      "[quote] RESEND_API_KEY or QUOTE_FROM is not set; lead NOT emailed:",
      JSON.stringify({ ...values, phone }),
    );
    return {
      status: "error",
      message: CONTACT_FALLBACK,
      errors: {},
      values,
    };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Website quote: ${MOVING_TYPES[values.movingType]} — ${values.name}`,
        html: buildQuoteEmailHtml(values, phone),
        text: buildQuoteEmailText(values, phone),
      }),
    });

    if (!response.ok) {
      const detail = (await response.text()).slice(0, 300);
      throw new Error(`Resend responded ${response.status}: ${detail}`);
    }
  } catch (cause) {
    console.error("[quote] delivery failed; lead NOT emailed.", cause);
    console.error("[quote] lead was:", JSON.stringify({ ...values, phone }));
    return {
      status: "error",
      message: CONTACT_FALLBACK,
      errors: {},
      values,
    };
  }

  return {
    status: "success",
    message:
      `Thanks ${values.name.split(" ")[0]} — we have your request and will ` +
      `call you on ${phone} shortly.`,
    errors: {},
    values: {},
  };
}
