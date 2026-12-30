"use client";
import { mapThemeUploadAssetsInData, oakoraAsset , useOakoraReveal } from "../../../lib/oakoraAssets";
import { WebsiteIcon } from "../../../lib/websiteIcons";

const DEFAULT_CONTENT: Record<string, unknown> = {
  "eyebrow": "WHY CHOOSE US",
  "title": "We Build Lasting",
  "titleHighlight": "Home Comfort",
  "description": "With honest materials, careful joinery and attentive service, we make sure your furniture feels right on day one and for years after.",
  "image": "assets/images/why-choose.webp",
  "imageAlt": "Furniture showroom with a grey sofa and armchairs",
  "points": [
    {
      "icon": "Award",
      "title": "Skilled Craftsmanship",
      "description": "Built by experienced furniture makers."
    },
    {
      "icon": "Leaf",
      "title": "Quality Materials",
      "description": "Seasoned wood and durable fabrics."
    },
    {
      "icon": "ShieldCheck",
      "title": "Assured Warranty",
      "description": "Reliable after-sales care and support."
    },
    {
      "icon": "Wrench",
      "title": "Free Assembly",
      "description": "Delivery and installation at your doorstep."
    }
  ]
};

export default function OakoraFurnitureWhyChooseUs1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const image = oakoraAsset(String(data.image || ""));
  const points = Array.isArray(data.points) ? (data.points as Record<string, string>[]) : [];
  const reveal = useOakoraReveal<HTMLDivElement>(40, 28);
  return (
    <section id="why" className="relative overflow-hidden bg-white" style={{ fontFamily: "var(--font-body)" }}>
      <div className="relative w-full lg:min-h-[480px]">
        <div className="pointer-events-none relative h-[70vw] min-h-[260px] w-full sm:h-[420px] lg:absolute lg:inset-0 lg:h-full">
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover object-[65%_center]" />
        </div>
        <img src={image} alt={String(data.imageAlt || "")} className="absolute inset-y-0 left-0 z-20 h-[70vw] min-h-[260px] w-full object-cover object-[65%_center] opacity-0 sm:h-[420px] lg:h-full lg:w-[34%]" data-editor-media data-editor-media-type="image" data-editor-media-overlay="show" data-editor-media-src={image} />
        <div className="relative z-30 ml-auto w-full lg:w-[69%] lg:pt-6">
          <div className="absolute inset-0 bg-white lg:top-6" style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)" }} />
          <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[40%] w-[7%] lg:block" style={{ background: "linear-gradient(180deg, var(--primary-bg), color-mix(in srgb, var(--primary-bg) 75%, #4a2410))", clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
          <div ref={reveal.ref} style={reveal.style} className="relative z-20 px-5 py-9 sm:px-8 lg:min-h-[456px] lg:py-8 lg:pl-[16%] lg:pr-[7%]">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[3px] w-10" style={{ background: "var(--primary-bg)" }} />
              <span data-editor-inline-format-key="eyebrow" className="text-xs font-extrabold uppercase tracking-[0.14em] sm:text-sm" style={{ color: "var(--secondary-text)" }}>{String(data.eyebrow ?? "")}</span>
            </div>
            <h2 className="text-[30px] font-extrabold leading-[1.12] sm:text-[38px] lg:text-[clamp(28px,2.9vw,54px)]" style={{ fontFamily: "var(--font-heading)", color: "var(--secondary-text)" }}>
              <span data-editor-inline-format-key="title" className="block">{String(data.title ?? "")}</span>
              <span data-editor-inline-format-key="titleHighlight" className="mt-1 block" style={{ color: "var(--primary-bg)" }}>{String(data.titleHighlight ?? "")}</span>
            </h2>
            <p data-editor-inline-format-key="description" className="mt-4 max-w-[900px] text-sm font-medium leading-[1.6] sm:text-base" style={{ color: "var(--secondary-text)" }}>{String(data.description ?? "")}</p>
            <div className="mt-5 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {points.map((point, index) => (
                <div key={index} className="flex items-center gap-3 border-b py-4" style={{ borderColor: "color-mix(in srgb, var(--primary-bg) 25%, transparent)" }}>
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] text-white xl:h-[60px] xl:w-[60px]" style={{ background: "linear-gradient(135deg, var(--primary-bg), color-mix(in srgb, var(--primary-bg) 75%, #4a2410))" }}>
                    <WebsiteIcon name={String(point.icon || "Award")} className="h-7 w-7" />
                  </span>
                  <span className="h-12 w-px shrink-0 bg-[#3b2719]/60" />
                  <div>
                    <h3 className="text-[17px] font-extrabold leading-tight" style={{ color: "var(--secondary-text)" }}>{point.title}</h3>
                    <p className="mt-1 text-[13px] font-medium leading-[1.45]" style={{ color: "var(--secondary-text)" }}>{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
(OakoraFurnitureWhyChooseUs1 as typeof OakoraFurnitureWhyChooseUs1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["eyebrow","title","titleHighlight","description","image","imageAlt","points"];
(OakoraFurnitureWhyChooseUs1 as typeof OakoraFurnitureWhyChooseUs1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
