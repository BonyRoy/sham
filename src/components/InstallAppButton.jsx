import { useEffect, useState } from "react";
import { CloseCircle, Import } from "iconsax-reactjs";
import { usePwaInstall } from "../hooks/usePwaInstall";

const InstallAppButton = () => {
  const { platform, showInstallButton, installAndroid } = usePwaInstall();
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [showAndroidGuide, setShowAndroidGuide] = useState(false);

  useEffect(() => {
    if (!showIosGuide && !showAndroidGuide) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowIosGuide(false);
        setShowAndroidGuide(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [showIosGuide, showAndroidGuide]);

  if (!showInstallButton) return null;

  const closeGuides = () => {
    setShowIosGuide(false);
    setShowAndroidGuide(false);
  };

  const handleClick = async () => {
    if (platform === "ios") {
      setShowIosGuide(true);
      return;
    }

    const outcome = await installAndroid();
    if (outcome === "unavailable") {
      setShowAndroidGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        className="navbar-install-app-btn"
        onClick={handleClick}
      >
        <Import size={18} color="currentColor" variant="Linear" />
        Download App
      </button>

      {showIosGuide && (
        <div
          className="install-guide-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Add Soham app to home screen"
          onClick={closeGuides}
        >
          <div
            className="install-guide-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="install-guide-close"
              onClick={closeGuides}
              aria-label="Close instructions"
            >
              <CloseCircle size={24} color="currentColor" variant="Bold" />
            </button>

            <h2 className="install-guide-title">Add to Home Screen</h2>
            <p className="install-guide-text">
              Install Soham Analytical on your iPhone or iPad:
            </p>
            <ol className="install-guide-steps">
              <li>
                Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
              </li>
              <li>
                Scroll down and tap <strong>Add to Home Screen</strong>.
              </li>
              <li>
                Tap <strong>Add</strong> in the top-right corner.
              </li>
            </ol>
            <p className="install-guide-note">
              Use Safari for the install option. Other browsers on iOS may not
              support adding apps to the home screen.
            </p>
          </div>
        </div>
      )}

      {showAndroidGuide && (
        <div
          className="install-guide-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Install Soham app"
          onClick={closeGuides}
        >
          <div
            className="install-guide-card"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="install-guide-close"
              onClick={closeGuides}
              aria-label="Close instructions"
            >
              <CloseCircle size={24} color="currentColor" variant="Bold" />
            </button>

            <h2 className="install-guide-title">Install App</h2>
            <p className="install-guide-text">
              To install Soham Analytical in Chrome:
            </p>
            <ol className="install-guide-steps">
              <li>
                Open the browser menu <strong>(⋮)</strong> in the top-right
                corner.
              </li>
              <li>
                Tap <strong>Install app</strong> or{" "}
                <strong>Add to Home screen</strong>.
              </li>
              <li>Confirm the install when prompted.</li>
            </ol>
          </div>
        </div>
      )}
    </>
  );
};

export default InstallAppButton;
