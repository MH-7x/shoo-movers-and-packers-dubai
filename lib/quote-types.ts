/**
 * Types and the initial state for the quote form.
 *
 * These live here, NOT in lib/quote-action.ts, because that file is marked
 * "use server": every export of a "use server" module is turned into a server
 * action reference, so exporting a plain object from it hands the client a
 * function instead of the object and `state.values` arrives undefined.
 */

export type QuoteField =
  | "name"
  | "phone"
  | "moveFrom"
  | "moveTo"
  | "movingType"
  | "date"
  | "details";

export type QuoteState = {
  status: "idle" | "success" | "error";
  /** Message for the aria-live region. */
  message: string;
  /** Per-field validation messages. */
  errors: Partial<Record<QuoteField, string>>;
  /** Echoed back so a failed submit does not wipe what the user typed. */
  values: Partial<Record<QuoteField, string>>;
};

export const initialQuoteState: QuoteState = {
  status: "idle",
  message: "",
  errors: {},
  values: {},
};
