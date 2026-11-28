export const GA_MEASUREMENT_ID = "G-JL7N7BJT5T";

const ROUTE_TITLES = {
  "/": "Tom Gijsbers — Full-Stack Software Engineer",
  "/about": "Over Mij | Tom Gijsbers",
  "/stage": "Stage — FourIQ | Tom Gijsbers",
  "/projects": "Projecten | Tom Gijsbers",
  "/game": "Quote Challenge | Tom Gijsbers",
  "/art": "Art | Tom Gijsbers",
};

const isLocalhost = () => {
  if (typeof window === "undefined") return false;
  return ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
};

export const isDebugMode = () => {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get("ga_debug") === "true") {
    try {
      sessionStorage.setItem("ga_debug", "true");
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    return true;
  }
  try {
    return sessionStorage.getItem("ga_debug") === "true";
  } catch {
    return false;
  }
};

export const isAnalyticsEnabled = () => {
  if (typeof window === "undefined") return false;
  return !isLocalhost() || isDebugMode();
};

let lastTrackedUrl = null;
let lastTrackedTime = 0;

export const getTitleForPath = (pathname) => {
  return ROUTE_TITLES[pathname] || "Tom Gijsbers Portfolio";
};

export const trackPageView = (pathname, search = "") => {
  if (typeof window === "undefined") return;

  const pageTitle = getTitleForPath(pathname);
  document.title = pageTitle;

  const pagePath = `${pathname}${search}`;
  const now = Date.now();

  // Prevent duplicate page_view hits from React StrictMode double-mounts
  if (lastTrackedUrl === pagePath && now - lastTrackedTime < 500) {
    return;
  }
  lastTrackedUrl = pagePath;
  lastTrackedTime = now;

  const payload = {
    page_title: pageTitle,
    page_path: pagePath,
    page_location: window.location.href,
  };

  if (isDebugMode()) {
    payload.debug_mode = true;
  }

  if (!isAnalyticsEnabled()) {
    if (import.meta.env.DEV) {
      console.debug("[GA4 dev - skipped]", "page_view", payload);
    }
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", "page_view", payload);
  }
};

export const trackEvent = (eventName, params = {}) => {
  if (typeof window === "undefined") return;

  const payload = isDebugMode() ? { ...params, debug_mode: true } : params;

  if (!isAnalyticsEnabled()) {
    if (import.meta.env.DEV) {
      console.debug("[GA4 dev - skipped]", eventName, payload);
    }
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
};
