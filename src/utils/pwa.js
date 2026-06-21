export const isStandaloneApp = () =>
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;

export const isIos = () => {
  const { userAgent, platform, maxTouchPoints } = window.navigator;

  return (
    /iPad|iPhone|iPod/.test(userAgent) ||
    (platform === "MacIntel" && maxTouchPoints > 1)
  );
};

export const isAndroid = () => /Android/i.test(window.navigator.userAgent);

export const getInstallPlatform = () => {
  if (isIos()) return "ios";
  if (isAndroid()) return "android";
  return "other";
};

export const registerServiceWorker = () => {
  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
};
