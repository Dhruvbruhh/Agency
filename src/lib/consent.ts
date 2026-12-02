export type ConsentState = "accepted" | "rejected" | "undecided";

const KEY = "ventriee-consent";

export function getConsent(): ConsentState {
  if (typeof window === "undefined") return "undecided";
  const value = window.localStorage.getItem(KEY);
  return value === "accepted" || value === "rejected" ? value : "undecided";
}

export function setConsent(state: Exclude<ConsentState, "undecided">) {
  window.localStorage.setItem(KEY, state);
  window.dispatchEvent(new CustomEvent<ConsentState>("consent-change", { detail: state }));
}
