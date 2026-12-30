"use client";
import { mapThemeUploadAssetsInData, useOakoraReveal } from "../../../lib/oakoraAssets";
import { WebsiteIcon } from "../../../lib/websiteIcons";

function SofaIcon() {
  return (
    <svg viewBox="0 0 64 72" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="h-[54px] w-[48px] shrink-0 lg:h-[62px] lg:w-[54px]" aria-hidden="true">
      <path d="M13 36V23C13 19.7 15.7 17 19 17H45C48.3 17 51 19.7 51 23V36" />
      <path d="M13 36C9.1 36 6 39.1 6 43V55H58V43C58 39.1 54.9 36 51 36C47.1 36 44 39.1 44 43V45H20V43C20 39.1 16.9 36 13 36Z" />
      <path d="M12 55V62M52 55V62M32 18V44" />
    </svg>
  );
}

function Expert247Icon({ badge }: { badge: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-12 w-12" aria-hidden="true">
      <path
        d="M39.5 19.5A16.5 16.5 0 0 0 11.2 13.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M11 8.5V14.2H16.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 28.5A16.5 16.5 0 0 0 36.8 34.4"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M37 39.5V33.8H31.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="24"
        y="27.5"
        textAnchor="middle"
        fill="currentColor"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="var(--font-heading, sans-serif)"
      >
        {badge}
      </text>
    </svg>
  );
}

function InfinityLoopIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className="h-11 w-11" aria-hidden="true">
      <path d="M18.2 17.5C13.5 17.5 10 20.4 10 24s3.5 6.5 8.2 6.5c4.5 0 6.8-3.8 11.6-9.2 1.8-2 3.8-3.8 7-3.8 4.4 0 7.2 2.9 7.2 6.5s-2.8 6.5-7.2 6.5c-3.8 0-6.2-2.6-9.6-6.5" />
      <path d="M29.8 30.5c-4.5 0-6.8-3.8-11.6-9.2" />
    </svg>
  );
}

const DEFAULT_CONTENT: Record<string, unknown> = {
  "icon": "Sofa",
  "title": "Crafted to Last",
  "items": [
    {
      "icon": "Headset",
      "title": "Design",
      "text": "Expert Advice",
      "badge": "24/7"
    },
    {
      "icon": "Calendar",
      "title": "Fast",
      "text": "Home Delivery"
    },
    {
      "icon": "Shield",
      "title": "5-Year",
      "text": "Warranty"
    },
    {
      "icon": "Settings",
      "title": "Custom",
      "text": "Made to Order"
    }
  ]
};

export default function OakoraFurnitureFeatures1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const items = Array.isArray(data.items) ? (data.items as Record<string, string>[]) : [];
  const reveal = useOakoraReveal<HTMLDivElement>(100, 24);
  return (
    <section className="relative z-20 -mt-12 w-full px-3 sm:-mt-16 sm:px-5 lg:-mt-20 lg:px-4" style={{ fontFamily: "var(--font-body)" }}>
      <div ref={reveal.ref} style={reveal.style} className="relative mx-auto w-full max-w-[1900px] drop-shadow-[0_10px_18px_rgba(5,20,40,0.18)]">
        <div
          className="relative flex flex-col overflow-hidden rounded-xl text-white lg:flex-row lg:rounded-none lg:[clip-path:polygon(2.7%_0,100%_0,97.3%_100%,0_100%)]"
          style={{ background: "var(--hero-bg)" }}
        >
          <div className="relative z-10 flex shrink-0 items-center justify-center gap-3.5 px-5 py-4 sm:gap-4 sm:px-6 sm:py-5 lg:w-[27%] lg:justify-start lg:py-5 lg:pl-[5%] lg:pr-[3%]" style={{ background: "linear-gradient(180deg, var(--primary-bg), color-mix(in srgb, var(--primary-bg) 70%, #4a2410))" }}>
            {!data.icon || String(data.icon) === "Sofa" ? <SofaIcon /> : <WebsiteIcon name={String(data.icon)} className="h-12 w-12 shrink-0 text-white lg:h-14 lg:w-14" strokeWidth={1.8} />}
            <h2 className="text-[20px] font-extrabold leading-[1.15] text-white sm:text-[24px] lg:text-[clamp(18px,1.9vw,32px)]" style={{ fontFamily: "var(--font-heading)" }}>{String(data.title || "")}</h2>
          </div>
          <div className="relative z-10 grid min-w-0 flex-1 grid-cols-2 sm:grid-cols-4">
            {items.map((item, index) => {
              const iconName = String(item.icon || "Shield").trim();
              return (
                <div key={index} className="relative flex min-h-[104px] flex-col items-center justify-center px-2 py-3.5 text-center lg:min-h-[136px] lg:py-4">
                  <div className="relative mb-1.5 flex h-12 w-12 items-center justify-center text-white lg:mb-2">
                    {item.badge && (!iconName || iconName === "Headset" || iconName === "RefreshCw") ? (
                      <Expert247Icon badge={item.badge} />
                    ) : iconName === "Shield" ? (
                      <WebsiteIcon name="ShieldCheck" className="h-10 w-10 lg:h-11 lg:w-11" strokeWidth={1.7} />
                    ) : iconName === "Settings" ? (
                      <InfinityLoopIcon />
                    ) : (
                      <WebsiteIcon name={iconName} className="h-10 w-10 lg:h-11 lg:w-11" strokeWidth={1.7} />
                    )}
                  </div>
                  <h3 className="text-sm font-extrabold leading-tight sm:text-base lg:text-[clamp(15px,1.35vw,24px)]">{item.title}</h3>
                  <p className="mt-0.5 text-xs font-medium leading-tight text-white/85 sm:text-[13px] lg:text-[clamp(12px,1.1vw,19px)]">{item.text}</p>
                  {index < items.length - 1 ? <span className="absolute right-0 top-1/2 hidden h-[65%] w-px -translate-y-1/2 -skew-x-[8deg] bg-white/30 sm:block" /> : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
(OakoraFurnitureFeatures1 as typeof OakoraFurnitureFeatures1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["icon","title","items"];
(OakoraFurnitureFeatures1 as typeof OakoraFurnitureFeatures1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
