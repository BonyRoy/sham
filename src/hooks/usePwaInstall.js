import { useCallback, useEffect, useState } from "react";
import {
  getInstallPlatform,
  isStandaloneApp,
} from "../utils/pwa";

export const usePwaInstall = () => {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(isStandaloneApp);
  const platform = getInstallPlatform();

  useEffect(() => {
    if (isStandaloneApp()) {
      setIsInstalled(true);
      return undefined;
    }

    const onBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredPrompt(event);
    };

    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    const standaloneMedia = window.matchMedia("(display-mode: standalone)");
    const onDisplayModeChange = () => {
      setIsInstalled(isStandaloneApp());
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    standaloneMedia.addEventListener("change", onDisplayModeChange);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
      standaloneMedia.removeEventListener("change", onDisplayModeChange);
    };
  }, []);

  const showInstallButton =
    !isInstalled && (platform === "android" || platform === "ios");

  const installAndroid = useCallback(async () => {
    if (!deferredPrompt) return "unavailable";

    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);

    if (outcome === "accepted") {
      setIsInstalled(true);
    }

    return outcome;
  }, [deferredPrompt]);

  return {
    platform,
    showInstallButton,
    installAndroid,
    canPromptInstall: Boolean(deferredPrompt),
  };
};
