export const COOKIE_SETTINGS_EVENT = "portfolio:open-cookie-settings";

export const openCookieSettings = () => {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
};
