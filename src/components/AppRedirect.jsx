import { useEffect, useState } from "react";
import { trackEvent } from "../lib/analytics";

function detectPlatform() {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  // iPadOS 13+ reports itself as a Mac, so also check for touch support
  const isIpadOS = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  if (/iPad|iPhone|iPod/.test(ua) || isIpadOS) return "ios";
  return "other";
}

/**
 * Detects the device and sends it to the right store.
 * On desktop (or if the redirect fails) it shows both store buttons.
 */
export default function AppRedirect({ role, title, iosUrl, androidUrl }) {
  const [platform, setPlatform] = useState(null);

  useEffect(() => {
    const detected = detectPlatform();
    setPlatform(detected);
    trackEvent("app_redirect", { role, platform: detected });

    if (detected === "ios") window.location.replace(iosUrl);
    if (detected === "android") window.location.replace(androidUrl);
  }, [role, iosUrl, androidUrl]);

  const redirecting = platform === "ios" || platform === "android";

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-bg px-6 text-center">
      <div className="max-w-md">
        <h1 className="text-2xl font-extrabold text-white">{title}</h1>

        {redirecting ? (
          <p className="mt-4 text-brand-gray">
            Taking you to the {platform === "ios" ? "App Store" : "Google Play"}...
          </p>
        ) : (
          <>
            <p className="mt-4 text-brand-gray">
              {platform === null
                ? "One moment..."
                : "Choose your store to download the app."}
            </p>
            {platform === "other" && (
              <div className="mt-8 flex flex-col gap-4">
                <a
                  href={iosUrl}
                  className="rounded-md bg-brand-orange px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:opacity-95"
                >
                  App Store
                </a>
                <a
                  href={androidUrl}
                  className="rounded-md border border-white px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-white/5"
                >
                  Google Play
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
