"use client";
import { useEffect, useRef, useState } from "react";
import { mapThemeUploadAssetsInData, oakoraAsset, scrollToOakoraSection, useOakoraReveal } from "../../../lib/oakoraAssets";

const DEFAULT_CONTENT: Record<string, unknown> = {
  "eyebrow": "OUR COLLECTIONS",
  "title": "Explore Our",
  "titleHighlight": "Furniture Range",
  "subtitle": "From the living room to the home office, find pieces that fit your space, your style and your budget.",
  "cardHref": "#contact",
  "items": [
    {
      "title": "Living Room Sofas",
      "image": "assets/images/living-sofa.webp",
      "alt": "Green velvet three seater sofa"
    },
    {
      "title": "Bedroom Furniture",
      "image": "assets/images/bedroom.webp",
      "alt": "Upholstered bed with bench and side cabinets"
    },
    {
      "title": "Dining Sets",
      "image": "assets/images/dining.webp",
      "alt": "Dining table with green velvet chairs"
    },
    {
      "title": "Study & Office",
      "image": "assets/images/study-desk.webp",
      "alt": "Wooden study desk and chair"
    }
  ]
};

export default function OakoraFurnitureServices1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const count = items.length || 1;
  const viewRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(count);
  const [instant, setInstant] = useState(false);
  const [width, setWidth] = useState(0);
  const loop = [...items, ...items, ...items];
  const perView = width < 640 ? 1 : width < 1024 ? 2 : 4;
  const card = width / perView;
  const cardHref = String(data.cardHref || "#contact").trim() || "#contact";
  const headReveal = useOakoraReveal<HTMLDivElement>(0, 24);
  const gridReveal = useOakoraReveal<HTMLDivElement>(120, 28);

  useEffect(() => {
    const measure = () => setWidth(viewRef.current?.clientWidth ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  useEffect(() => {
    const timer = window.setInterval(() => {
      setInstant(false);
      setIndex((value) => (value >= count * 2 ? value : value + 1));
    }, 2800);
    return () => window.clearInterval(timer);
  }, [count]);

  const handleCardClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (/^(https?:|mailto:|tel:)/i.test(cardHref)) return;
    event.preventDefault();
    scrollToOakoraSection(cardHref, 108);
  };

  return (
    <section id="services" className="overflow-hidden bg-white pt-10 pb-12" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={headReveal.ref} style={headReveal.style} className="mx-auto max-w-6xl px-4 text-center">
        <p className="flex items-center justify-center gap-3 text-xs font-extrabold tracking-[0.18em] sm:text-sm" style={{ color: "var(--secondary-text)" }}>
          <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
          {String(data.eyebrow || "")}
          <span className="h-[3px] w-8" style={{ background: "var(--primary-bg)" }} />
        </p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
          <span data-editor-inline-format-key="title">{String(data.title ?? "")}</span> <span data-editor-inline-format-key="titleHighlight" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
        </h2>
        <p data-editor-inline-format-key="subtitle" className="mx-auto mt-3 max-w-xl text-sm leading-6 sm:text-base" style={{ color: "var(--secondary-text)" }}>{String(data.subtitle ?? "")}</p>
      </div>
      <div ref={gridReveal.ref} style={gridReveal.style}>
        <div ref={viewRef} className="mx-auto mt-8 max-w-6xl overflow-hidden px-2">
          <div
            className="flex"
            style={{ transform: `translateX(-${index * (card || 0)}px)`, transition: instant ? "none" : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }}
            onTransitionEnd={(event) => {
              if (event.target !== event.currentTarget || index < count * 2) return;
              setInstant(true);
              setIndex(count);
            }}
          >
            {loop.map((item, i) => {
              const src = oakoraAsset(item.image);
              return (
                <article key={i} className="shrink-0 px-1.5" style={{ width: card || "100%" }}>
                  <a
                    href={cardHref}
                    onClick={handleCardClick}
                    className="group block w-full cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--primary-bg)] hover:shadow-md"
                  >
                    <div className="m-2 mb-0 overflow-hidden rounded-xl">
                      <img src={src} alt={item.alt || ""} className="h-[210px] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-[220px]" data-editor-media data-editor-media-type="image" data-editor-media-overlay="show" data-editor-media-src={src} />
                    </div>
                    <h3 className="px-3 pt-2 text-base font-bold" style={{ color: "var(--secondary-text)" }}>{item.title}</h3>
                    <span className="mx-3 mt-1.5 mb-2.5 block h-[3px] w-10 rounded-full transition-all duration-300 group-hover:w-16" style={{ background: "var(--primary-bg)" }} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
(OakoraFurnitureServices1 as typeof OakoraFurnitureServices1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","subtitle","cardHref","items"];
(OakoraFurnitureServices1 as typeof OakoraFurnitureServices1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
