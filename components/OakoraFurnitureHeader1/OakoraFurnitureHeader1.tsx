"use client";

import { mapThemeUploadAssetsInData, oakoraAsset, getOakoraScrollContainer, scrollToOakoraSection } from "../../../lib/oakoraAssets";
import { handlePreviewMenuNavigate } from "../../../lib/sectionScroll";
import { useOptionalPreview } from "../../context/PreviewContext";
import { useEffect, useRef, useState } from "react";
import { WebsiteIcon } from "../../../lib/websiteIcons";
import { Menu, X } from "lucide-react";

function landingSectionHref(url?: string | null) {
  const raw = String(url ?? "").trim();
  if (!raw || raw === "#") return "#home";
  if (/^(https?:|mailto:|tel:)/i.test(raw)) return raw;
  if (raw.startsWith("/published/")) return raw;
  if (raw.startsWith("/#")) return raw.slice(1);
  if (raw.startsWith("#")) return raw.toLowerCase().startsWith("#page-") ? "#" + raw.slice(6) : raw;
  if (/\.(pdf|jpe?g|png|webp|svg)(\?|$)/i.test(raw)) return raw;
  const slug = raw.split(/[?#]/)[0].replace(/^\/+|\/+$/g, "");
  return slug ? "#" + slug : "#home";
}

const REPO_MENU = [
  {
    "label": "Home",
    "href": "#home"
  },
  {
    "label": "About Us",
    "href": "#about"
  },
  {
    "label": "Collections",
    "href": "#services"
  },
  {
    "label": "Why Choose Us",
    "href": "#why"
  },
  {
    "label": "FAQs",
    "href": "#faq"
  },
  {
    "label": "Contact Us",
    "href": "#contact"
  }
];

function menuOf(data: Record<string, unknown>) {
  const raw =
    Array.isArray(data.menu) && data.menu.length > 0
      ? data.menu
      : Array.isArray(data.navLinks) && data.navLinks.length > 0
        ? data.navLinks
        : Array.isArray(data.links) && data.links.length > 0
          ? data.links
          : [];
  const items = raw
    .map((item) => {
      const row = item && typeof item === "object" ? (item as Record<string, unknown>) : {};
      const href = landingSectionHref(String(row.href || row.url || ""));
      const label = String(row.label || row.name || "").trim();
      if (!label || !href) return null;
      return { label, href };
    })
    .filter(Boolean) as typeof REPO_MENU;
  return items.length ? items : REPO_MENU;
}

const DEFAULT_CONTENT: Record<string, unknown> = {
  "logo": "assets/logo/logo.svg",
  "logoImage": "assets/logo/logo.svg",
  "logoAlt": "Oakora Furniture",
  "logoText": "Oakora",
  "logoSub": "Handcrafted Home Furniture",
  "phone": "+100000000000",
  "phoneHref": "tel:+100000000000",
  "topBar": {
    "phone": "+100000000000",
    "email": "info@xyz.com",
    "address": "123 Showroom Avenue, New York, NY 10001",
    "emailLabel": "Send Us Email",
    "locationLabel": "Visit Showroom",
    "emergencyLabel": "Call Our Store"
  },
  "menu": [
    {
      "label": "Home",
      "name": "Home",
      "href": "#home",
      "url": "#home"
    },
    {
      "label": "About Us",
      "name": "About Us",
      "href": "#about",
      "url": "#about"
    },
    {
      "label": "Collections",
      "name": "Collections",
      "href": "#services",
      "url": "#services"
    },
    {
      "label": "Why Choose Us",
      "name": "Why Choose Us",
      "href": "#why",
      "url": "#why"
    },
    {
      "label": "FAQs",
      "name": "FAQs",
      "href": "#faq",
      "url": "#faq"
    },
    {
      "label": "Contact Us",
      "name": "Contact Us",
      "href": "#contact",
      "url": "#contact"
    }
  ],
  "headerType": "sticky"
};

export default function OakoraFurnitureHeader1({ data = {} }: { data?: Record<string, unknown> }) {
  data = mapThemeUploadAssetsInData({ ...DEFAULT_CONTENT, ...data }) as Record<string, unknown>;
  const preview = useOptionalPreview();
  const links = menuOf(data);
  const logo = oakoraAsset(String(data.logoImage || data.logo || ""));
  const headerRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(links[0]?.href || "#home");
  const [scrolled, setScrolled] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [isInEditor, setIsInEditor] = useState(false);

  const bar = (data.topBar && typeof data.topBar === "object" ? data.topBar : {}) as Record<string, string>;
  const headerType = String(data.headerType || "sticky");
  const sticky = headerType !== "scroll";
  const picked = String(data.headerBackgroundColor || "").trim();
  const gradient = String(data.headerGradientColor || "").trim();
  const headerPaint = data.headerBackgroundType === "gradient" && picked && gradient ? `linear-gradient(135deg, ${picked}, ${gradient})` : picked;
  const textPaint = String(data.headerTextColor || "").trim() || "var(--header-text)";
  const activePaint = String(data.headerActiveTextColor || "").trim() || "var(--primary-bg)";
  const barPaint = headerPaint || "var(--header-bg)";
  const navPaint = "var(--blue-bg)";
  const contacts = [
    { icon: "Headset", label: bar.emergencyLabel ?? "Emergency Call", value: bar.phone ?? String(data.phone ?? "") },
    { icon: "Mail", label: bar.emailLabel ?? "Send Us Email", value: bar.email ?? "" },
    { icon: "MapPin", label: bar.locationLabel ?? "Our Location", value: bar.address ?? "" },
  ];

  const go = (href: string, event: React.MouseEvent) => {
    if (/^(https?:|mailto:|tel:)/i.test(href)) return;
    if (href.startsWith("/published/") && !href.includes("#")) return;
    event.preventDefault();
    setOpen(false);
    setActive(href);
    handlePreviewMenuNavigate(href, preview);
    scrollToOakoraSection(href, 108);
  };

  useEffect(() => {
    const linkId = "oakora-fonts";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap";
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const node = headerRef.current;
    if (!node) return;
    setIsInEditor(Boolean(node.closest("[data-editor-live-surface]")));
    const measure = () => {
      if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight);
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(node);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [open]);

  useEffect(() => {
    const box = getOakoraScrollContainer();
    const onScroll = () => {
      const scrollY = box ? box.scrollTop : window.scrollY;
      setScrolled(scrollY > 12);
      const marker = 170;
      let current = links[0]?.href || "#home";
      links.forEach((link) => {
        const hashIdx = link.href.indexOf("#");
        const id = hashIdx >= 0 ? link.href.slice(hashIdx + 1) : "";
        if (!id) return;
        const el =
          document.getElementById(id) ||
          (document.querySelector(`[data-section-id="${id}"]`) as HTMLElement | null);
        if (!el) return;
        const top = box ? el.getBoundingClientRect().top - box.getBoundingClientRect().top : el.getBoundingClientRect().top;
        if (top <= marker) current = link.href;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    box?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      box?.removeEventListener("scroll", onScroll);
    };
  }, [links]);

  const pinFixed = sticky && scrolled && !isInEditor;

  return (
    <>
      {pinFixed && headerHeight > 0 ? <div style={{ height: headerHeight }} aria-hidden="true" /> : null}
      <header
        ref={headerRef}
        data-tf-header-type={headerType}
        className={`${pinFixed ? "fixed top-0 left-0 right-0 shadow-md" : "relative shadow-sm"} z-[80] w-full transition-shadow duration-200`}
        style={{ fontFamily: "var(--font-body)", color: textPaint, background: barPaint }}
      >
        <div className="relative h-[6px] w-full" style={{ background: barPaint }}>
          <div className="absolute inset-y-0 left-0 w-[68%]" style={{ background: navPaint, clipPath: "polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)" }} />
        </div>
        <div className="mx-auto flex max-w-[1920px] items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:gap-6 lg:px-[4.5%]">
          <button type="button" onClick={(event) => go("#home", event)} className="shrink-0">
            <img src={logo} alt={String(data.logoAlt || data.logoText || "Oakora")} className="h-10 w-auto object-contain sm:h-12 lg:h-14" data-editor-media data-editor-media-type="image" data-editor-media-role="logo" data-editor-media-overlay="show" data-editor-media-src={logo} />
          </button>
          <div className="hidden min-w-0 items-center lg:flex">
            {contacts.map((item, index) => (
              <div key={index} className="flex items-center">
                {index > 0 ? <span className="mx-4 h-8 w-px bg-[#c4ae99]" /> : null}
                <span className="flex items-center gap-2.5">
                  <WebsiteIcon name={item.icon} className="h-6 w-6 shrink-0" style={{ color: textPaint }} />
                  <span className="text-left leading-tight">
                    <span className="block whitespace-nowrap text-[11px] font-bold xl:text-xs">{item.label}</span>
                    <span className="mt-0.5 block whitespace-nowrap text-[11px] font-medium xl:text-xs">{item.value}</span>
                  </span>
                </span>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white lg:hidden"
            style={{ background: navPaint }}
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <nav className="relative ml-[5.5%] hidden min-h-[42px] flex-wrap items-center justify-end gap-6 px-6 py-1 lg:flex lg:gap-8 lg:pr-[8%]" style={{ background: navPaint, clipPath: "polygon(28px 0, 100% 0, 100% 100%, 0 100%)" }}>
          {links.map((link, index) => {
            const on = active === link.href;
            return (
              <a key={index} href={link.href} onClick={(event) => go(link.href, event)} className="relative whitespace-nowrap py-2 text-[13px] font-semibold transition-colors xl:text-[15px]" style={{ color: on ? activePaint : "#ffffff" }}>
                {link.label}
                {on ? <span className="absolute bottom-1 left-0 right-0 h-1" style={{ background: activePaint }} /> : null}
              </a>
            );
          })}
        </nav>
        {open ? (
          <div className="border-t border-white/15 px-4 py-4 shadow-xl lg:hidden" style={{ background: navPaint }}>
            <div className="space-y-1">
              {links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(event) => go(link.href, event)}
                  className="block rounded-md px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10"
                  style={{ color: active === link.href ? activePaint : "#ffffff" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-white/90">
              {contacts.filter((c) => c.value).map((item, index) => (
                <div key={index} className="flex items-start gap-2.5 px-3 text-xs">
                  <WebsiteIcon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0" style={{ color: activePaint }} />
                  <div className="min-w-0 leading-snug">
                    <span className="block font-bold text-white">{item.label}</span>
                    <span className="block break-words text-white/80">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
(OakoraFurnitureHeader1 as typeof OakoraFurnitureHeader1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).editorFields = ["logoImage","logoAlt","logoText","topBar"];
(OakoraFurnitureHeader1 as typeof OakoraFurnitureHeader1 & { editorFields: readonly string[]; defaultContent?: Record<string, unknown> }).defaultContent = DEFAULT_CONTENT;
