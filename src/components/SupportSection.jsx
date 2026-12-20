import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TagRow from "./TagRow";
import { useAccessibleMotion } from "../motionPresets";

const MotionLink = motion(Link);

const supportTags = [
  "24/7 SUPPORT",
  "IN-APP HELP",
  "TRIP OVERSIGHT",
  "ISSUE TRACKING",
];

function IconHeadset({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function IconDashboard({ className }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 5h16v14H4V5zm0 4h16M8 13h3m-3 3h8"
      />
    </svg>
  );
}

export default function SupportSection() {
  const m = useAccessibleMotion();

  return (
    <section id="support" className="py-16 md:py-24">
      <div className="mx-auto grid min-w-0 max-w-7xl items-stretch gap-0 px-6 md:px-8 lg:grid-cols-2">
        <motion.div
          className="order-2 flex min-h-[240px] items-center justify-center overflow-hidden bg-brand-bg px-4 py-8 lg:order-1 lg:min-h-[420px] lg:px-8"
          {...m.splitImageLeft}
        >
          <div className="grid w-full max-w-[520px] gap-4">
            <article className="border border-white/10 bg-black p-6">
              <IconHeadset className="h-8 w-8 text-brand-orange" />
              <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-white">
                Customer support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                Real people help riders and drivers with trips, payments, and
                account issues.
              </p>
            </article>
            <article className="border border-white/10 bg-black p-6">
              <IconDashboard className="h-8 w-8 text-brand-orange" />
              <h3 className="mt-4 text-sm font-bold uppercase tracking-[0.16em] text-white">
                Admin system
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-gray">
                Our team can see trips, accounts, and open issues in one place,
                so problems get handled quickly.
              </p>
            </article>
          </div>
        </motion.div>

        <motion.div
          className="order-1 flex flex-col justify-center space-y-6 bg-black px-6 py-10 md:px-8 md:py-14 lg:order-2 lg:px-12 lg:py-16 xl:px-16"
          {...m.splitText}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-orange">
            03 · SUPPORT & ADMIN
          </p>
          <h2 className="font-extrabold uppercase leading-[0.95] tracking-tighter text-[clamp(1.75rem,4vw,2.75rem)] text-white">
            <span className="block">REAL SUPPORT.</span>
            <span className="block">CLEAR CONTROL.</span>
            <span className="block text-brand-orange">FAST HELP.</span>
          </h2>
          <p className="w-full max-w-xl text-base leading-relaxed text-brand-gray">
            Customer support is available when a trip, payment, or account needs
            attention. Behind the app, our admin system keeps operations
            organized so issues are tracked and resolved.
          </p>
          <TagRow tags={supportTags} />
          <MotionLink
            to="/about#contact"
            className="mt-2 inline-flex w-full max-w-md items-center justify-center rounded-none bg-brand-orange px-6 py-3.5 text-center text-sm font-bold uppercase tracking-[0.2em] text-white"
            {...m.buttonHoverProps}
          >
            CONTACT SUPPORT
          </MotionLink>
        </motion.div>
      </div>
    </section>
  );
}
