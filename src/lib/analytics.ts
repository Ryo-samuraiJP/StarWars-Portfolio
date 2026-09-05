const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

const deniedConsent = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
} as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let tagInitialized = false;

const ensureDataLayer = () => {
  window.dataLayer ??= [];
  window.gtag ??= (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
};

export const enableAnalytics = () => {
  if (!measurementId) return false;

  (window as unknown as Record<string, boolean>)[
    `ga-disable-${measurementId}`
  ] = false;
  ensureDataLayer();
  window.gtag?.("consent", "default", deniedConsent);
  window.gtag?.("consent", "update", {
    ...deniedConsent,
    analytics_storage: "granted",
  });

  const existingTag = document.querySelector(
    `script[data-google-analytics="${measurementId}"]`
  );
  if (tagInitialized || existingTag) {
    tagInitialized = true;
    return true;
  }

  tagInitialized = true;
  window.gtag?.("js", new Date());
  window.gtag?.("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    anonymize_ip: true,
    cookie_expires: 60 * 60 * 24 * 180,
    cookie_update: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
    measurementId
  )}`;
  script.dataset.googleAnalytics = measurementId;
  document.head.appendChild(script);

  return true;
};

const removeAnalyticsCookies = () => {
  const domains = [undefined, window.location.hostname, `.${window.location.hostname}`];
  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0]?.trim())
    .filter((name): name is string => Boolean(name?.startsWith("_ga")));

  cookieNames.forEach((name) => {
    domains.forEach((domain) => {
      const domainAttribute = domain ? `; domain=${domain}` : "";
      document.cookie = `${name}=; Max-Age=0; path=/${domainAttribute}; SameSite=Lax`;
    });
  });
};

export const disableAnalytics = () => {
  if (measurementId) {
    (window as unknown as Record<string, boolean>)[
      `ga-disable-${measurementId}`
    ] = true;
  }
  window.gtag?.("consent", "update", deniedConsent);
  removeAnalyticsCookies();
};
