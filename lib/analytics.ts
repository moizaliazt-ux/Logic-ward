export function trackLogicwardEvent(
  eventName: string,
  parameters: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined") return;
  if (window.localStorage.getItem("logicward-cookie-consent") !== "accepted") return;
  const dataLayer = (window as typeof window & { dataLayer?: unknown[] }).dataLayer;
  if (!dataLayer) return;
  dataLayer.push({ event: eventName, ...parameters });
}
