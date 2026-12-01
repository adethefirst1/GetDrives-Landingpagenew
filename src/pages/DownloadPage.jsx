import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { trackEvent } from "../lib/analytics";
import { DOCUMENT_TITLES, useDocumentTitle } from "../useDocumentTitle";

/**
 * ============================================================
 *  CHANGE THESE WHEN YOUR REAL QR CODES ARE READY
 * ============================================================
 * `qrImage`  -> the picture shown on screen. Right now it is a DUMMY
 *               generated on the fly. Replace it with your own image,
 *               e.g. "/qr-passenger.png" (put the file in /public).
 * `link`     -> the redirect page the QR code should open when scanned.
 *               This is what your real QR code must point to.
 */
const SITE_URL = "https://getdrives.com";

const ROLES = {
  passenger: {
    label: "Passenger",
    link: `${SITE_URL}/get-passenger`,
    qrImage: "/passenger-code.png",
    qrImage: `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
      `${SITE_URL}/get-passenger`
    )}`,
  },
  driver: {
    label: "Driver",
    link: `${SITE_URL}/get-driver`,
    qrImage: "/driver-code.png",
  },
};

export default function DownloadPage() {
  useDocumentTitle(DOCUMENT_TITLES.download);

  // "passenger" | "driver" | null
  const [selected, setSelected] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // On a phone you can't scan your own screen, so we send people
  // straight to the redirect page instead of showing a QR code.
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  function handleSelect(role) {
    trackEvent("cta_download_click", { role });
    if (isMobile) {
      window.location.href = `/get-${role}`;
      return;
    }
    setSelected(role);
  }

  const active = selected ? ROLES[selected] : null;

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />
      <main id="main-content">
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-orange">
              GET THE APP
            </p>
            <h1 className="mt-4 max-w-4xl font-extrabold uppercase leading-[0.95] tracking-tighter text-white text-[clamp(2rem,6vw,3.5rem)]">
              DOWNLOAD GETDRIVES
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-gray">
              Install on iOS or Android. Set your fare, compare driver offers, and
              book rides or delivery in one place.
            </p>

            <div className="mt-10 flex w-full max-w-md flex-col gap-4 sm:max-w-none sm:flex-row sm:items-center">
              <button
                type="button"
                aria-pressed={selected === "passenger"}
                onClick={() => handleSelect("passenger")}
                className={`inline-flex w-full items-center justify-center rounded-md px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white sm:w-auto ${
                  selected === "passenger"
                    ? "bg-brand-orange ring-2 ring-white"
                    : "bg-brand-orange hover:opacity-95"
                }`}
              >
                DOWNLOAD AS A PASSENGER
              </button>
              <button
                type="button"
                aria-pressed={selected === "driver"}
                onClick={() => handleSelect("driver")}
                className={`inline-flex w-full items-center justify-center rounded-md border bg-transparent px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white hover:bg-white/5 sm:w-auto ${
                  selected === "driver"
                    ? "border-brand-orange ring-2 ring-brand-orange"
                    : "border-white"
                }`}
              >
                DOWNLOAD AS A DRIVER
              </button>
            </div>

            {/* QR panel: only appears after a button is clicked (desktop) */}
            {active && (
              <div
                className="mt-10 flex max-w-md flex-col items-center gap-4 rounded-lg border border-white/10 bg-white/5 p-6 text-center sm:flex-row sm:text-left"
                role="region"
                aria-live="polite"
                aria-label={`QR code to download the ${active.label} app`}
              >
                {/* QR IMAGE: swap `active.qrImage` (see ROLES above) for your real QR */}
                <img
                  src={active.qrImage}
                  alt={`QR code to download the ${active.label} app`}
                  width={160}
                  height={160}
                  className="h-40 w-40 shrink-0 rounded-md bg-white p-2"
                />
                <div>
                  <p className="text-lg font-bold text-white">
                    Scan to get the {active.label} app
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                    Open your phone camera and point it at the code. We will take
                    you to the App Store or Google Play automatically.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer variant="home" />
    </div>
  );
}

