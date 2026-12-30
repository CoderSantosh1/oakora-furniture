export const scrollTemplateToTop = () => {
  const scrollContainer = document.querySelector<HTMLElement>(
    "[data-template-scroll]",
  );

  if (scrollContainer) {
    scrollContainer.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
};

/**
 * Theme hrefOf sometimes turns `/published/{site}/about` into
 * `#page-published/{site}/about`. Strip that so routing does not double the path.
 */
const stripBrokenPublishedPageSlug = (slug: string) => {
  const cleaned = (slug || "").replace(/^\/+|\/+$/g, "");
  const match = cleaned.match(/^published\/[^/]+(?:\/(.*))?$/i);
  if (!match) return cleaned;
  return (match[1] || "").replace(/^\/+|\/+$/g, "");
};

/** Internal editor href for routed pages: #page-{slug} (not blogs). */
export const getRoutedPageSlugFromHref = (href: string) => {
  const normalized = href.trim().toLowerCase();
  if (normalized.startsWith("#page-")) {
    if (normalized === "#page-blogs" || normalized.startsWith("#page-blog-")) {
      return "";
    }
    return stripBrokenPublishedPageSlug(
      decodeURIComponent(normalized.slice("#page-".length)).replace(
        /^\/+|\/+$/g,
        "",
      ),
    );
  }

  // Published public paths: /published/{siteId}/{slug}
  // Detail routes (/service/x, /event/x, …) are NOT soft page slugs.
  const publishedMatch = normalized.match(/^\/published\/[^/]+\/(.+?)\/?$/i);
  if (publishedMatch) {
    const rest = decodeURIComponent(publishedMatch[1]).replace(/^\/+|\/+$/g, "");
    if (!rest || rest === "blogs" || rest === "blog") return "";
    if (
      /^(?:service|services|event|events|property|properties|portfolio|projects|team|teams|blog|blogs|country|countries)\//i.test(
        rest,
      )
    ) {
      return "";
    }
    // Only single-segment listing/page paths soft-route.
    if (rest.includes("/")) return "";
    return rest;
  }

  if (normalized.startsWith("/") && !normalized.startsWith("/published/")) {
    const rest = decodeURIComponent(
      normalized.replace(/^\/+/, "").split(/[?#]/, 1)[0],
    ).replace(/\/+$/, "");
    if (
      rest &&
      !rest.includes("/") &&
      !["api", "editor", "auth", "user", "preview"].includes(rest)
    ) {
      return rest;
    }
  }

  return "";
};

/** Connected custom domains serve published sites at `/`, not `/published/{slug}`. */
export const isCustomPublishedHost = (
  hostname =
    typeof window !== "undefined" ? window.location.hostname : "",
) => {
  const host = hostname.replace(/^www\./i, "").toLowerCase();
  if (!host || host === "lestow.com" || host === "localhost") return false;
  if (host.endsWith(".lestow.com")) return false;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) return false;
  return true;
};

/**
 * Published URL prefix: `/published/{slug}` on lestow.com, `""` (root) on custom domains.
 * Use `isOnPublishedSite()` to detect published mode — do not use `Boolean(base)`.
 */
export const getPublishedSiteBasePath = (pathname = window.location.pathname) => {
  const match = pathname.match(/^(\/published\/[^/]+)/i);
  if (match?.[1]) return match[1].replace(/\/+$/, "");
  if (typeof window !== "undefined" && isCustomPublishedHost()) return "";
  return "";
};

export const isOnPublishedSite = (
  pathname = typeof window !== "undefined" ? window.location.pathname : "",
) => {
  if (/^\/published\/[^/]+/i.test(pathname)) return true;
  return typeof window !== "undefined" && isCustomPublishedHost();
};

/**
 * Absolute published-home URL + optional hash.
 * Custom domains use `/` — never return a bare `#hash` (that sticks on /day-care#home).
 */
export const buildPublishedHomeHashUrl = (hash = "") => {
  const publishedBase =
    typeof window !== "undefined" ? getPublishedSiteBasePath() : "";
  const homePath = publishedBase || "/";
  const cleaned = String(hash || "").trim();
  const homeOnly =
    !cleaned ||
    cleaned === "#" ||
    cleaned.toLowerCase() === "#home";

  if (typeof window !== "undefined") {
    const url = new URL(homePath, window.location.origin);
    url.hash = homeOnly ? "" : cleaned.replace(/^#/, "");
    return `${url.pathname}${url.search}${url.hash}`;
  }

  if (homeOnly) return homePath;
  const fragment = cleaned.startsWith("#") ? cleaned : `#${cleaned}`;
  return homePath === "/" ? `/${fragment}` : `${homePath}${fragment}`;
};

const joinPublishedSitePath = (sitePath: string, ...segments: string[]) => {
  const rest = segments
    .map((part) => String(part || "").replace(/^\/+|\/+$/g, ""))
    .filter(Boolean)
    .join("/");
  if (!rest) return sitePath || "/";
  return `${sitePath}/${rest}`.replace(/\/{2,}/g, "/");
};

/** CTA labels like "Enquire Now" must not invent /enquire-now pages. */
const looksLikePublishedCtaLabel = (label: string) => {
  const l = (label || "").trim().toLowerCase();
  return (
    /^(book|get|request|schedule|enquire|inquire|enquiry|inquiry|contact|call|visit|quote|demo|appoint)/i.test(
      l,
    ) ||
    /book\s*(a\s*)?(visit|call|demo|appointment)|call\s*agent|get\s*quote|enquire|inquire|contact\s*us/i.test(
      l,
    )
  );
};

/** Map template listing hrefs like /projects/x onto /published/{site}/portfolio/x. */
export const resolvePublishedListingHref = (
  href: string,
  detailBase?: string,
  slug?: string,
) => {
  const raw = (href || "").trim();
  if (
    /^https?:\/\//i.test(raw) ||
    raw.startsWith("mailto:") ||
    raw.startsWith("tel:") ||
    raw.toLowerCase().startsWith("/published/")
  ) {
    return raw || "#";
  }

  const path = raw.split(/[?#]/, 1)[0].replace(/\/+$/, "");
  const siteFromDetail = (detailBase || "").replace(
    /\/(?:property|properties|portfolio|projects|service|services|event|events|team|teams)\/?$/i,
    "",
  );
  const sitePath =
    siteFromDetail ||
    (typeof window !== "undefined" ? getPublishedSiteBasePath() : "");

  const indexMatch = path.match(
    /^\/(properties|property|projects|portfolio|services|service|events|event|buy-a-property|rent)\/?$/i,
  );
  if (indexMatch && (sitePath || isOnPublishedSite())) {
    const page = indexMatch[1].toLowerCase();
    const publicSlug =
      page === "property"
        ? "properties"
        : page === "service"
          ? "services"
          : page === "event"
            ? "events"
            : page;
    return joinPublishedSitePath(sitePath, publicSlug);
  }

  const detailMatch = path.match(
    /^\/(properties|property|projects|portfolio|services|service|events|event)\/([^/]+)$/i,
  );
  if (detailMatch) {
    const kind = detailMatch[1].toLowerCase();
    const mapped =
      kind === "properties" || kind === "property"
        ? "property"
        : kind === "projects"
          ? "projects"
        : kind === "portfolio"
          ? "portfolio"
          : kind === "events" || kind === "event"
            ? "event"
            : "service";
    const itemId = (slug || "").trim() || detailMatch[2];
    if (detailBase && itemId) {
      return `${detailBase.replace(/\/+$/, "")}/${encodeURIComponent(itemId)}`;
    }
    if (sitePath && itemId) {
      return `${sitePath}/${mapped}/${encodeURIComponent(itemId)}`;
    }
  }

  const id =
    (slug || "").trim() ||
    (!raw.startsWith("/") ? path.replace(/[?#].*$/, "").trim() : "");

  if (detailBase && id && id !== "#") {
    return `${detailBase.replace(/\/+$/, "")}/${encodeURIComponent(id)}`;
  }

  return raw || "#";
};

/** Rewrite editor-style internal links onto /published/{site}/... */
export const resolvePublishedPageHref = (
  href: string,
  siteBase?: string,
  options?: { slug?: string; detailBase?: string },
) => {
  const raw = (href || "").trim();
  if (
    !raw ||
    /^https?:\/\//i.test(raw) ||
    raw.startsWith("mailto:") ||
    raw.startsWith("tel:") ||
    raw.startsWith("#")
  ) {
    return raw || "#";
  }

  if (raw.toLowerCase().startsWith("/published/")) {
    return raw.split("#")[0].split("?")[0];
  }

  const listingHref = resolvePublishedListingHref(
    raw,
    options?.detailBase,
    options?.slug,
  );
  if (listingHref !== raw && listingHref.toLowerCase().startsWith("/published/")) {
    return listingHref;
  }

  const baseRaw =
    typeof siteBase === "string" && siteBase.trim()
      ? siteBase.trim()
      : typeof window !== "undefined"
        ? getPublishedSiteBasePath()
        : "";
  // Custom-domain home is "/" — treat as root (""), never produce "//contact".
  const base = baseRaw === "/" ? "" : baseRaw.replace(/\/+$/, "");
  if (!base) {
    // On custom domains keep root-relative paths; still normalize aliases.
    if (isOnPublishedSite()) {
      const [pathPart, ...rest] = raw.split("?");
      const path = pathPart.replace(/\/+$/, "") || "/";
      const query = rest.length ? `?${rest.join("?")}` : "";
      if (path === "/blog") return `/blogs${query}`;
      if (path === "/service") return `/services${query}`;
      if (path === "/event") return `/events${query}`;
      if (path === "/property") return `/properties${query}`;
      if (
        /\/(enquire-now|enquiry-now|inquire-now|enquiry|enquire)$/i.test(path)
      ) {
        return `/contact${query}`;
      }
    }
    return raw;
  }

  const [pathPart, ...rest] = raw.split("?");
  const path = pathPart.replace(/\/+$/, "");
  const query = rest.length ? `?${rest.join("?")}` : "";

  if (path === "/blog" || path === "/blogs") {
    return `${base}/blogs${query}`;
  }

  const blogDetail = path.match(/^\/blog(?:s)?\/([^/]+)$/i);
  if (blogDetail) {
    return `${base}/blog/${encodeURIComponent(blogDetail[1])}${query}`;
  }

  const pageMatch = path.match(/^\/([^/]+)$/);
  if (pageMatch) {
    const slug = pageMatch[1].toLowerCase();
    if (slug === "blog") return `${base}/blogs${query}`;
    if (slug === "service") return `${base}/services${query}`;
    if (slug === "event") return `${base}/events${query}`;
    if (slug === "property") return `${base}/properties${query}`;
    if (
      /^(enquire-now|enquiry-now|inquire-now|enquiry|enquire)$/i.test(slug)
    ) {
      return `${base}/contact${query}`;
    }
    return `${base}/${slug}${query}`;
  }

  const detailMatch = path.match(
    /^\/(properties|property|projects|portfolio|services|service|events|event|team|teams)\/([^/]+)$/i,
  );
  if (detailMatch) {
    const kind = detailMatch[1].toLowerCase();
    const itemId = (options?.slug || "").trim() || detailMatch[2];
    const mapped =
      kind === "properties" || kind === "property"
        ? "property"
        : kind === "projects"
          ? "projects"
          : kind === "portfolio"
            ? "portfolio"
            : kind === "events" || kind === "event"
              ? "event"
              : kind === "teams" || kind === "team"
                ? "team"
                : "service";
    if (options?.detailBase && itemId) {
      return `${options.detailBase.replace(/\/+$/, "")}/${encodeURIComponent(itemId)}${query}`;
    }
    if (itemId) {
      return `${base}/${mapped}/${encodeURIComponent(itemId)}${query}`;
    }
  }

  return raw;
};

type PublishedHrefData = {
  publishedSiteBase?: string;
  portfolioDetailBase?: string;
  propertyDetailBase?: string;
};

/** Resolve internal hrefs using publishedSiteBase injected on section data. */
export const publishedHrefFromData = (
  href: string,
  data?: PublishedHrefData,
  slug?: string,
): string => {
  const siteBase =
    typeof data?.publishedSiteBase === "string"
      ? data.publishedSiteBase.trim()
      : undefined;
  const detailBase =
    typeof data?.portfolioDetailBase === "string"
      ? data.portfolioDetailBase.trim()
      : typeof data?.propertyDetailBase === "string"
        ? data.propertyDetailBase.trim()
        : undefined;
  return resolvePublishedPageHref(href, siteBase, { slug, detailBase });
};

/**
 * Blog / detail published URLs keep their own shell and skip
 * currentPage→path sync — clicks must hard-navigate off these routes.
 */
export const isPublishedSpecialContentRoute = (
  pathname = typeof window !== "undefined" ? window.location.pathname : "",
) => {
  if (
    /\/published\/[^/]+\/(?:blogs?(?:\/|$)|service\/|services\/.+|event\/|events\/.+|property\/|properties\/.+|portfolio\/.+|projects\/.+|team\/|teams\/.+|country\/|countries\/.+)/i.test(
      pathname,
    )
  ) {
    return true;
  }
  // Custom-domain equivalents (no /published/{slug} prefix).
  if (
    isCustomPublishedHost() &&
    /^\/(?:blogs?(?:\/|$)|service\/|services\/.+|event\/|events\/.+|property\/|properties\/.+|portfolio\/.+|projects\/.+|team\/|teams\/.+|country\/|countries\/.+)/i.test(
      pathname,
    )
  ) {
    return true;
  }
  return false;
};

/** Build the public published URL shown in the status bar / hover. */
export const buildPublishedPageHref = (
  siteId: string,
  href: string,
  label = "",
): string => {
  const base = `/published/${encodeURIComponent(siteId)}`;
  const normalizedHref = href.trim();
  const normalizedLabel = label.trim().toLowerCase();

  if (
    normalizedLabel === "home" ||
    !normalizedHref ||
    normalizedHref === "#"
  ) {
    return base;
  }

  if (
    normalizedHref.toLowerCase() === "#page-blogs" ||
    normalizedLabel === "blogs" ||
    normalizedLabel === "blog"
  ) {
    return `${base}/blogs`;
  }

  const masterDetail = normalizedHref.match(
    /^#master-detail\/(service|event|portfolio|team|property|country)\/([^/?#]+)/i,
  );
  if (masterDetail) {
    const kind = masterDetail[1].toLowerCase();
    const slug = decodeURIComponent(masterDetail[2]);
    return `${base}/${kind}/${encodeURIComponent(slug)}`;
  }

  const masterGroup = normalizedHref.match(
    /^#master-group\/(blog|service|event|portfolio|team|property)\/([^/?#]+)/i,
  );
  if (masterGroup) {
    const kind = masterGroup[1].toLowerCase();
    const slug = decodeURIComponent(masterGroup[2]);
    const segment = kind === "blog" ? "blogs" : kind;
    return `${base}/${segment}/category/${encodeURIComponent(slug)}`;
  }

  // Already a clean published path — keep it (strip any hash).
  if (normalizedHref.toLowerCase().startsWith("/published/")) {
    return normalizedHref.split("#")[0].split("?")[0];
  }

  let slug = getRoutedPageSlugFromHref(normalizedHref);
  if (!slug) {
    slug = normalizedLabel
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  if (slug === "home") return base;
  if (slug === "service") slug = "services";
  if (slug === "event") slug = "events";
  if (!slug) return base;
  return `${base}/${slug}`;
};

/** Navigate to blogs listing from any nested published path. */
export const navigatePublishedBlogs = (): boolean => {
  if (typeof window === "undefined") return false;
  if (!isOnPublishedSite()) return false;
  const sitePath = getPublishedSiteBasePath();
  window.location.assign(joinPublishedSitePath(sitePath, "blogs"));
  return true;
};

/**
 * Navigate to a published page from #page-{slug}, /published/{site}/{slug},
 * or root paths like /contact on a connected custom domain.
 */
const splitPathAndHash = (href: string) => {
  const hashIdx = href.indexOf("#");
  if (hashIdx < 0) {
    return { path: href.split("?")[0] || "/", hash: "" };
  }
  return {
    path: href.slice(0, hashIdx).split("?")[0] || "/",
    hash: href.slice(hashIdx),
  };
};

const assignPublishedPathKeepingHash = (path: string, hash: string) => {
  const cleanPath = path || "/";
  const next = `${cleanPath}${hash || ""}`;
  const pathNow = window.location.pathname.replace(/\/+$/, "") || "/";
  const targetPath = cleanPath.replace(/\/+$/, "") || "/";
  // Already on this page — scroll to hash (Vercel /day-care#activities behaviour).
  if (pathNow === targetPath) {
    if (hash && hash !== "#") {
      if (window.location.hash !== hash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}${hash}`,
        );
      }
      scrollToSectionHref(hash);
      return;
    }
    return;
  }
  window.location.assign(next);
};

export const navigatePublishedPageHref = (href: string): boolean => {
  if (typeof window === "undefined") return false;
  if (!isOnPublishedSite()) return false;

  const sitePath = getPublishedSiteBasePath();
  const normalized = href.trim();
  if (!normalized) return false;

  // `#page-published/{site}/about` → `/published/{site}/about` (never double-prefix).
  if (/^#page-published\//i.test(normalized)) {
    const asPath = `/${normalized.slice("#page-".length)}`;
    const { path, hash } = splitPathAndHash(asPath);
    if (
      sitePath &&
      path.toLowerCase().startsWith("/published/") &&
      !path.toLowerCase().startsWith(sitePath.toLowerCase())
    ) {
      return false;
    }
    assignPublishedPathKeepingHash(path || sitePath || "/", hash);
    return true;
  }

  if (normalized.toLowerCase().startsWith("/published/")) {
    // Only follow /published/... links while already on a /published/... host path.
    if (!window.location.pathname.toLowerCase().startsWith("/published/")) {
      return false;
    }
    if (
      sitePath &&
      !normalized.toLowerCase().startsWith(sitePath.toLowerCase())
    ) {
      return false;
    }
    const { path, hash } = splitPathAndHash(normalized);
    assignPublishedPathKeepingHash(path, hash);
    return true;
  }

  // Root-relative published paths (/contact, /about, /day-care#activities).
  if (
    normalized.startsWith("/") &&
    !normalized.startsWith("//") &&
    !/^\/(api|editor|auth|user|preview|admin)(\/|$)/i.test(normalized)
  ) {
    const { path, hash } = splitPathAndHash(normalized);
    // On /published/{site}/... hosts, prefix site base for root-relative paths.
    const targetPath =
      sitePath && !path.toLowerCase().startsWith("/published/")
        ? `${sitePath}${path === "/" ? "" : path}`
        : path || "/";
    assignPublishedPathKeepingHash(targetPath, hash);
    return true;
  }

  const masterDetail = normalized.match(
    /^#master-detail\/(service|event|portfolio|team|property|country)\/([^/?#]+)/i,
  );
  if (masterDetail) {
    const kind = masterDetail[1].toLowerCase();
    const slug = decodeURIComponent(masterDetail[2]);
    window.location.assign(
      joinPublishedSitePath(sitePath, kind, encodeURIComponent(slug)),
    );
    return true;
  }

  const masterGroup = normalized.match(
    /^#master-group\/(blog|service|event|portfolio|team|property)\/([^/?#]+)/i,
  );
  if (masterGroup) {
    const kind = masterGroup[1].toLowerCase();
    const slug = decodeURIComponent(masterGroup[2]);
    const segment = kind === "blog" ? "blogs" : kind;
    window.location.assign(
      joinPublishedSitePath(
        sitePath,
        segment,
        "category",
        encodeURIComponent(slug),
      ),
    );
    return true;
  }

  const slug = getRoutedPageSlugFromHref(href);
  if (!slug) return false;

  // #page-home must land on the site root, never /published/{site}/home.
  if (slug === "home") {
    window.location.assign(sitePath || "/");
    return true;
  }

  const publicSlug =
    slug === "service"
      ? "services"
      : slug === "event"
        ? "events"
        : slug === "enquire-now" ||
            slug === "enquiry-now" ||
            slug === "inquire-now" ||
            slug === "enquiry" ||
            slug === "enquire"
          ? "contact"
          : slug;
  window.location.assign(joinPublishedSitePath(sitePath, publicSlug));
  return true;
};

/** Editor: open master item detail from submenu href. */
export const navigateEditorMasterDetailHref = (href: string): boolean => {
  if (typeof window === "undefined") return false;
  if (window.location.pathname.startsWith("/published/")) return false;
  const match = href
    .trim()
    .match(
      /^#master-detail\/(service|event|portfolio|team|property|country)\/([^/?#]+)/i,
    );
  if (!match) return false;
  window.dispatchEvent(
    new CustomEvent("ai-builder-view-master-detail", {
      detail: {
        master: match[1].toLowerCase(),
        slug: decodeURIComponent(match[2]),
      },
    }),
  );
  scrollTemplateToTop();
  return true;
};

/** Editor: category/type submenu → open master listing page (optionally filtered). */
export const navigateEditorMasterGroupHref = (href: string): boolean => {
  if (typeof window === "undefined") return false;
  if (window.location.pathname.startsWith("/published/")) return false;
  const match = href
    .trim()
    .match(
      /^#master-group\/(blog|service|event|portfolio|team|property)\/([^/?#]+)/i,
    );
  if (!match) return false;
  window.dispatchEvent(
    new CustomEvent("ai-builder-view-master-listing", {
      detail: {
        master: match[1].toLowerCase(),
        groupSlug: decodeURIComponent(match[2]),
      },
    }),
  );
  scrollTemplateToTop();
  return true;
};

export const scrollToSectionHref = (href: string): boolean => {
  const normalized = href.trim();
  if (!normalized || normalized === "#") {
    scrollTemplateToTop();
    return true;
  }
  if (!normalized.startsWith("#")) return false;

  const id = decodeURIComponent(normalized.slice(1));
  if (!id || id.startsWith("page-")) return false;

  const target =
    document.getElementById(id) ||
    document.querySelector<HTMLElement>(`[data-section-id="${id}"]`);
  if (!target) return false;

  // Not laid out yet — caller should retry (avoids "scrolled" to 0 then stuck on top).
  const rect = target.getBoundingClientRect();
  if (rect.height < 2 && target.offsetHeight < 2) return false;

  // Offset for sticky header so the section title isn't hidden under nav.
  const header = document.querySelector<HTMLElement>("header");
  const headerHeight = header?.getBoundingClientRect().height ?? 0;
  const scrollParent = document.querySelector<HTMLElement>(
    "[data-template-scroll]",
  );
  if (scrollParent) {
    const parentRect = scrollParent.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextTop =
      scrollParent.scrollTop + (targetRect.top - parentRect.top) - headerHeight - 8;
    scrollParent.scrollTo({ top: Math.max(0, nextTop), behavior: "smooth" });
  } else {
    const top =
      window.scrollY + target.getBoundingClientRect().top - headerHeight - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }
  return true;
};

/** Keep retrying hash scroll; do not strip the hash (match Vercel /day-care#activities). */
export const scrollToHashWithRetry = (
  hash?: string,
  opts?: { tries?: number; intervalMs?: number },
) => {
  if (typeof window === "undefined") return () => undefined;
  const targetHash = (hash || window.location.hash || "").trim();
  if (!targetHash || targetHash === "#") return () => undefined;

  let tries = 0;
  let timer = 0;
  let stopped = false;
  const maxTries = opts?.tries ?? 40;
  const intervalMs = opts?.intervalMs ?? 50;

  const attempt = () => {
    if (stopped) return;
    if (scrollToSectionHref(targetHash)) {
      // Beat Next.js scroll-to-top restoration on soft navigation.
      window.setTimeout(() => scrollToSectionHref(targetHash), 120);
      window.setTimeout(() => scrollToSectionHref(targetHash), 320);
      return;
    }
    tries += 1;
    if (tries < maxTries) {
      timer = window.setTimeout(attempt, intervalMs);
    }
  };

  const raf = window.requestAnimationFrame(attempt);
  return () => {
    stopped = true;
    window.cancelAnimationFrame(raf);
    window.clearTimeout(timer);
  };
};

export const stripUrlHash = () => {
  if (!window.location.hash) return;
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}`,
  );
};

/**
 * Header/footer menu click for editor + published preview.
 * - Section hashes (#about) → scroll (never SPA page-switch on single-page)
 * - Published paths / #page-* / blogs → real URL navigation (keeps /blogs in bar)
 * - Editor leftovers → setCurrentPage callback
 * Returns true when the click was handled (caller should preventDefault).
 */
export const handlePreviewMenuNavigate = (
  href: string,
  label: string,
  setPage?: (page: string) => void,
): boolean => {
  if (typeof window === "undefined") return false;
  const trimmed = (href || "").trim();
  const normalized = trimmed.toLowerCase();

  if (
    /^(?:https?:|mailto:|tel:|sms:|javascript:)/i.test(trimmed) ||
    /^(?:https?:\/\/)?(?:wa\.me|api\.whatsapp\.com)\b/i.test(normalized)
  ) {
    return false;
  }

  const publishedBase = getPublishedSiteBasePath();
  const publishedHome = publishedBase || "/";
  const onPublished = isOnPublishedSite();
  const pathNow = window.location.pathname.replace(/\/+$/, "") || "/";
  const atPublishedHome =
    onPublished &&
    (pathNow === publishedHome.replace(/\/+$/, "") ||
      pathNow === "/" ||
      (publishedBase !== "" && pathNow === publishedBase));

  // Home
  if (
    (label || "").trim().toLowerCase() === "home" ||
    normalized === "#" ||
    normalized === "#home" ||
    normalized === "/" ||
    (publishedBase !== "" &&
      trimmed.replace(/\/+$/, "") === publishedBase) ||
    (onPublished &&
      isCustomPublishedHost() &&
      (normalized === "/" || trimmed.replace(/\/+$/, "") === ""))
  ) {
    if (onPublished && !atPublishedHome) {
      window.location.assign(publishedHome);
      return true;
    }
    setPage?.("Home");
    scrollTemplateToTop();
    return true;
  }

  // In-page section anchors — scroll on current page first
  // (e.g. /day-care#activities), only fall back to home hash if missing.
  if (
    normalized.startsWith("#") &&
    !normalized.startsWith("#page-") &&
    !normalized.startsWith("#master-")
  ) {
    // #home / # from nested pages must leave the page (never /day-care#home).
    if (
      onPublished &&
      !atPublishedHome &&
      (normalized === "#" || normalized === "#home")
    ) {
      window.location.assign(buildPublishedHomeHashUrl());
      return true;
    }
    if (scrollToSectionHref(trimmed)) {
      // Keep hash on published URLs (Vercel keeps /day-care#activities).
      if (!onPublished) stripUrlHash();
      return true;
    }
    if (onPublished && !atPublishedHome) {
      window.location.assign(buildPublishedHomeHashUrl(trimmed));
      return true;
    }
    // Dead hash with no section — stay put on published single-page
    if (onPublished) return true;
  }

  // Published public URLs / #page-* / master links → keep real path in the bar
  if (normalized === "#page-blogs" && navigatePublishedBlogs()) {
    return true;
  }
  if (navigatePublishedPageHref(trimmed)) {
    return true;
  }

  // On blog/detail routes, SPA setCurrentPage would leave the URL stuck —
  // build a published path from the label when possible.
  if (onPublished && isPublishedSpecialContentRoute()) {
    const siteId = publishedBase
      ? decodeURIComponent(publishedBase.replace(/^\/published\//i, ""))
      : "";
    if (siteId) {
      const target = buildPublishedPageHref(siteId, trimmed, label);
      if (target && target !== publishedBase) {
        window.location.assign(target);
        return true;
      }
    } else if (looksLikePublishedCtaLabel(label)) {
      window.location.assign(joinPublishedSitePath(publishedBase, "contact"));
      return true;
    }
  }

  // CTA labels (Enquire Now) must hard-nav to contact — never SPA → /enquire-now.
  if (onPublished && looksLikePublishedCtaLabel(label)) {
    const fromHref = getRoutedPageSlugFromHref(trimmed);
    const slug =
      fromHref &&
      !/^(enquire-now|enquiry-now|inquire-now|enquiry|enquire)$/i.test(fromHref)
        ? fromHref
        : "contact";
    window.location.assign(joinPublishedSitePath(publishedBase, slug));
    return true;
  }

  if (setPage) {
    setPage((label || "").trim() || "Home");
    scrollTemplateToTop();
    return true;
  }

  return false;
};

export const handleHashlessSectionAnchorClick = (
  event: MouseEvent,
): boolean => {
  const rawTarget = event.target;
  if (!(rawTarget instanceof Element)) return false;

  const anchor = rawTarget.closest("a[href]");
  if (!(anchor instanceof HTMLAnchorElement)) return false;

  const href = anchor.getAttribute("href")?.trim() ?? "";
  if (!href.startsWith("#")) return false;

  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }

  // Published: #page-blogs → /published/{site}/blogs
  if (href.trim().toLowerCase() === "#page-blogs") {
    if (navigatePublishedBlogs()) {
      event.preventDefault();
      return true;
    }
  }

  // Published: #page-privacy-policy → /published/{site}/privacy-policy
  if (navigatePublishedPageHref(href)) {
    event.preventDefault();
    return true;
  }

  // From a nested published page, section anchors go to the site home URL.
  const publishedBase = getPublishedSiteBasePath();
  const publishedHome = publishedBase || "/";
  const pathNow = window.location.pathname.replace(/\/+$/, "") || "/";
  const atHome =
    pathNow === publishedHome.replace(/\/+$/, "") ||
    pathNow === "/" ||
    (publishedBase !== "" && pathNow === publishedBase);
  if (
    isOnPublishedSite() &&
    !atHome &&
    href.startsWith("#") &&
    !href.toLowerCase().startsWith("#page-")
  ) {
    const normalizedHref = href.toLowerCase();
    // Home links must hard-nav to site root (custom domain: `/`, not `#home`).
    if (normalizedHref === "#" || normalizedHref === "#home") {
      event.preventDefault();
      window.location.assign(buildPublishedHomeHashUrl());
      return true;
    }
    // Same-page anchors on /day-care, /journal, etc. (match Vercel behaviour)
    if (scrollToSectionHref(href)) {
      event.preventDefault();
      // Keep #activities in the URL so repeat clicks / refresh still work.
      return true;
    }
    event.preventDefault();
    window.location.assign(buildPublishedHomeHashUrl(href));
    return true;
  }

  if (!scrollToSectionHref(href)) return false;

  event.preventDefault();
  if (!isOnPublishedSite()) stripUrlHash();
  return true;
};
