"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const preferenceKey = "leolindo-marketing-consent";
const discoveryPages = new Set([
  "/bilene-travel-guide",
  "/valentines-in-bilene",
  "/easter-in-bilene",
]);

type Preference = "allowed" | "declined";
type MarketingWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  fbq?: (command: "consent", value: "grant" | "revoke") => void;
};

function pushMarketingEvent(event: string, pagePath: string, contactChannel?: string) {
  const browser = window as MarketingWindow;
  browser.dataLayer ??= [];
  browser.dataLayer.push({
    event,
    page_path: pagePath,
    ...(contactChannel ? { contact_channel: contactChannel } : {}),
  });
}

function readPreference(): Preference | null {
  try {
    const value = window.localStorage.getItem(preferenceKey);
    return value === "allowed" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

export function MarketingConsent({ language }: { language: "en" | "pt-MZ" }) {
  const pathname = usePathname();
  const [preference, setPreference] = useState<Preference | null | undefined>(undefined);
  const [editing, setEditing] = useState(false);
  const lastView = useRef<string | null>(null);
  const settingsButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const pt = language === "pt-MZ";

  useEffect(() => {
    setPreference(readPreference());
    function syncPreference(event: StorageEvent) {
      if (event.key === preferenceKey || event.key === null) setPreference(readPreference());
    }
    window.addEventListener("storage", syncPreference);
    return () => window.removeEventListener("storage", syncPreference);
  }, []);

  useEffect(() => {
    if (editing) panel.current?.focus();
  }, [editing]);

  useEffect(() => {
    if (preference === undefined) return;
    (window as MarketingWindow).fbq?.("consent", preference === "allowed" ? "grant" : "revoke");
    if (preference !== "allowed" || !pathname) return;

    if (lastView.current !== pathname) {
      lastView.current = pathname;
      if (discoveryPages.has(pathname)) pushMarketingEvent("leolindo_marketing_view", pathname);
    }

    function trackContact(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";
      const channel = /^tel:/i.test(href) ? "phone" : /^https:\/\/wa[.]me\//i.test(href) ? "whatsapp" : null;
      if (channel && pathname) pushMarketingEvent("leolindo_marketing_contact", pathname, channel);
    }

    document.addEventListener("click", trackContact, true);
    return () => document.removeEventListener("click", trackContact, true);
  }, [pathname, preference]);

  function choose(value: Preference) {
    try {
      window.localStorage.setItem(preferenceKey, value);
    } catch {
      // The choice still applies on the current page if storage is unavailable.
    }
    setPreference(value);
    setEditing(false);
    if (editing) settingsButton.current?.focus();
  }

  const showPanel = preference === null || editing;

  return (
    <>
      <div className="marketing-settings">
        <button ref={settingsButton} type="button" aria-expanded={showPanel} aria-controls="marketing-consent" onClick={() => setEditing(true)}>
          {pt ? "Preferências de marketing" : "Marketing preferences"}
        </button>
      </div>
      {showPanel && (
        <aside ref={panel} className="marketing-consent" id="marketing-consent" tabIndex={-1} aria-labelledby="marketing-consent-title">
          <h2 id="marketing-consent-title">{pt ? "Marketing opcional" : "Optional marketing"}</h2>
          <p>{pt
            ? "Se permitir, usamos o Pixel da Meta para medir visitas a páginas de viagem e cliques de contacto e para personalizar anúncios. Pode mudar a sua escolha nas preferências de marketing."
            : "If you allow it, we use Meta Pixel to measure visits to travel pages and contact clicks, and to personalise ads. You can change your choice in Marketing preferences."}</p>
          <div className="marketing-consent-actions">
            <button type="button" onClick={() => choose("declined")}>{pt ? "Recusar marketing" : "Decline marketing"}</button>
            <button type="button" onClick={() => choose("allowed")}>{pt ? "Permitir marketing" : "Allow marketing"}</button>
          </div>
        </aside>
      )}
    </>
  );
}
