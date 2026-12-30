import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const LOCAL_THEMES = process.env.NEXT_PUBLIC_THEME_ASSET_BASE || "http://localhost:4000/uploads/themes";
const THEME_KEY = "oakora-furniture-20261230120000";

function themeKey(value: unknown) {
  return typeof value === "string" && /oakora/i.test(value) ? value.trim() : "";
}

function resolveThemeAssetKey() {
  if (typeof window !== "undefined") {
    const forced = (window as Window & { __LESTOW_THEME_ASSET_KEY__?: string }).__LESTOW_THEME_ASSET_KEY__;
    const fromForced = themeKey(forced);
    if (fromForced) return fromForced;
    const pathKey = window.location.pathname.match(/\/theme\/([^/?#]+)/i);
    const fromPath = themeKey(pathKey && pathKey[1] ? decodeURIComponent(pathKey[1]) : "");
    if (fromPath) return fromPath;
    try {
      const query = new URLSearchParams(window.location.search).get("templateId");
      const fromQuery = themeKey(query);
      if (fromQuery) return fromQuery;
    } catch {
      /* ignore */
    }
  }
  return THEME_KEY;
}

export function oakoraAsset(path: string | undefined | null) {
  const raw = String(path || "").trim();
  if (!raw) return "";
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  const cleaned = raw.replace(/^\.\//, "").replace(/^\/+/, "").replace(/^assets\//i, "").replace(/^logo\//i, "logo/").replace(/^img\//i, "img/");
  const segments = cleaned.split("/").filter(Boolean).map((part) => encodeURIComponent(part));
  return LOCAL_THEMES + "/" + resolveThemeAssetKey() + "/assets/" + segments.join("/");
}

export const themeUploadAsset = oakoraAsset;

export function mapThemeUploadAssetsInData<T>(data: T): T {
  const walk = (value: unknown): unknown => {
    if (typeof value === "string") {
      if (/^(data:|blob:|#|mailto:|tel:)/i.test(value)) return value;
      if (/^https?:/i.test(value)) return /\s|\/themes\//i.test(value) ? encodeURI(value) : value;
      if (/\.(png|jpe?g|webp|gif|svg|avif)(\?|$)/i.test(value)) return oakoraAsset(value);
      return value;
    }
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === "object") {
      const out: Record<string, unknown> = {};
      for (const [key, next] of Object.entries(value as Record<string, unknown>)) out[key] = walk(next);
      return out;
    }
    return value;
  };
  return walk(data) as T;
}

export function getOakoraScrollContainer(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const box = document.querySelector("[data-template-scroll]") as HTMLElement | null;
  if (!box) return null;
  const style = window.getComputedStyle(box);
  const canScroll = box.scrollHeight > box.clientHeight + 4 && /(auto|scroll)/i.test(style.overflowY);
  return canScroll ? box : null;
}

export function scrollToOakoraSection(href: string, offset = 96): boolean {
  if (typeof document === "undefined") return false;
  const hashIdx = href.indexOf("#");
  const rawId = (hashIdx >= 0 ? href.slice(hashIdx + 1) : href).trim();
  if (!rawId) {
    const box = getOakoraScrollContainer();
    if (box) box.scrollTo({ top: 0, behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }
  const el =
    document.getElementById(rawId) ||
    (document.querySelector(`[data-section-id="${rawId}"]`) as HTMLElement | null) ||
    (document.querySelector(`[id$="-${rawId}"]`) as HTMLElement | null);
  if (!el) return false;
  const box = getOakoraScrollContainer();
  if (box) {
    const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - offset;
    box.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }
  return true;
}

export function useOakoraReveal<T extends HTMLElement = HTMLDivElement>(delayMs = 0, distancePx = 28) {
  const ref = useRef<T | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") {
      setShown(true);
      return;
    }
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      const raf = window.requestAnimationFrame(() => setShown(true));
      return () => window.cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );
    observer.observe(node);
    const fallback = window.setTimeout(() => setShown(true), 2400);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const style: CSSProperties = {
    opacity: shown ? 1 : 0,
    transform: shown ? "translate3d(0, 0, 0)" : `translate3d(0, ${distancePx}px, 0)`,
    transition: `opacity 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 700ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
    willChange: shown ? "auto" : "opacity, transform",
  };

  return { ref, style, shown };
}
