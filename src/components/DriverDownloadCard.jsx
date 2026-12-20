import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PATH_GET_DRIVER } from "../ctaCopy";
import { trackEvent } from "../lib/analytics";
import { useAccessibleMotion } from "../motionPresets";

const MotionLink = motion(Link);

export default function DriverDownloadCard() {
  const m = useAccessibleMotion();

  return (
    <div className="border border-white/10 border-t-2 border-t-brand-orange bg-[#121212] p-6 md:p-8 lg:p-10">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-brand-orange">
        Now live
      </p>
      <h2 className="mt-3 font-extrabold uppercase leading-[0.95] tracking-tight text-white text-[clamp(1.35rem,3vw,1.75rem)]">
        Download the Driver app
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#888888]">
        Available on iOS and Android. Create your account in the app and start
        driving when you are ready.
      </p>

      <MotionLink
        to={PATH_GET_DRIVER}
        className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-brand-orange px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-white hover:opacity-95"
        {...m.buttonHoverProps}
        onClick={() => trackEvent("cta_download_click", { role: "driver" })}
      >
        <img
          src="/driver-app-icon.png"
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 shrink-0 rounded-md object-cover"
          aria-hidden
        />
        Download as a Driver
      </MotionLink>

      <p className="mt-4 text-sm leading-relaxed text-[#888888]">
        On a phone, we send you to the App Store or Google Play automatically.
      </p>
    </div>
  );
}
