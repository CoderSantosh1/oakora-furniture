"use client";
import { mapThemeUploadAssetsInData, oakoraAsset, scrollToOakoraSection, useOakoraReveal } from "../../../lib/oakoraAssets";

function go(event: React.MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute("href") || "";
  if (/^(https?:|mailto:|tel:)/i.test(href)) return;
  event.preventDefault();
  scrollToOakoraSection(href, 108);
}

const DEFAULT_CONTENT: Record<string, unknown> = {
  "id": "home",
  "eyebrow": "SOLID WOOD & CUSTOM FURNITURE",
  "title": "Furniture Made",
  "titleHighlight": "For Real Living",
  "description": "Handcrafted sofas, beds, dining sets and storage that bring warmth, comfort and lasting style to every room.",
  "primaryButton": "Shop the Collection",
  "primaryHref": "#services",
  "secondaryButton": "Talk to Us",
  "secondaryHref": "#contact",
  "image": "assets/images/banner.webp",
  "imageAlt": "Warm living room with a grey sofa and wooden coffee table"
};

export default function OakoraFurnitureBanner1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const image = oakoraAsset(String(data.image || ""));
  const reveal = useOakoraReveal<HTMLDivElement>(40, 24);
  return (
    <section
      id="home"
      className="relative flex min-h-[520px] items-center overflow-visible text-white sm:min-h-[560px] lg:h-[calc(100dvh-195px)] lg:min-h-[520px] lg:max-h-[760px]"
      style={{ background: "var(--hero-bg)", fontFamily: "var(--font-body)" }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={image}
          alt={String(data.imageAlt || "")}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[72%_center]"
        />
        <div
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--hero-bg) 88%, transparent) 0%, color-mix(in srgb, var(--hero-bg) 82%, transparent) 60%, color-mix(in srgb, var(--hero-bg) 92%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              "linear-gradient(90deg, var(--hero-bg) 0%, color-mix(in srgb, var(--hero-bg) 92%, transparent) 46%, color-mix(in srgb, var(--hero-bg) 15%, transparent) 100%)",
          }}
        />
      </div>
      <div className="relative z-10 mx-auto flex w-full max-w-[1700px] items-center px-5 pt-10 pb-24 sm:px-8 sm:pt-12 sm:pb-28 lg:px-[7%] lg:py-12 lg:pb-24">
        <div ref={reveal.ref} style={reveal.style} className="max-w-xl">
          <p className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-white sm:text-sm">
            <span className="h-[3px] w-8 shrink-0" style={{ background: "var(--primary-bg)" }} />
            <span data-editor-inline-format-key="eyebrow">{String(data.eyebrow ?? "")}</span>
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-heading)", color: "var(--hero-title)" }}>
            <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span>
            <span data-editor-inline-format-key="titleHighlight" className="mt-1 block" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
          </h1>
          <p data-editor-inline-format-key="description" className="mt-4 max-w-md text-sm leading-6 text-white/90 sm:mt-5 sm:text-base">{String(data.description ?? "")}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-7">
            <a href={String(data.primaryHref || "#contact")} onClick={go} className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-bold text-white transition-transform duration-200 hover:-translate-y-0.5" style={{ background: "var(--primary-bg)" }}>
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2" /></svg>
              <span>{String(data.primaryButton || "")}</span>
              <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href={String(data.secondaryHref || "#services")} onClick={go} className="inline-flex items-center gap-2 rounded-lg border border-white/80 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:bg-white/10">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white">
                <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 fill-white"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span>{String(data.secondaryButton || "")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
(OakoraFurnitureBanner1 as typeof OakoraFurnitureBanner1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","description","primaryButton","primaryHref","secondaryButton","secondaryHref","image","imageAlt"];
(OakoraFurnitureBanner1 as typeof OakoraFurnitureBanner1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
