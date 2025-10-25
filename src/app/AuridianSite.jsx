import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, ArrowRight, Code2, Rocket, Compass, Menu } from "lucide-react";

/**
 * AURIDIAN ADVISORS — FINAL DRAFT (Debugged for Canvas)
 *
 * What changed (to fix the build error):
 * 1) Removed the `useInView` hook import/usage (which may require an external lib in some setups).
 *    Replaced it with Framer Motion's `whileInView` + `viewport` on <motion.div> for reveal-on-scroll.
 * 2) Removed TypeScript-specific annotations so this compiles cleanly in plain React/JSX.
 * 3) Included the *full* file (no placeholders) so Canvas can render it directly.
 * 4) Kept and expanded lightweight self-tests (console.assert) without altering any existing ones.
 */

// —— Brand palette —— //
const NAVY = "#0A1327";
const NAVY_ALT = "#0E1B3D";
const GOLD = "#C7A66B";
const TEXT_HI = "#F3F5FA";
const TEXT_MED = "rgba(235,240,255,0.88)";

// ——— Routing keys (JS, no TS) ——— //
const ROUTES = { home: "home", about: "about", services: "services", contact: "contact" };

// —— Helpers to avoid multiline template literals —— //
const heroBackground = (navy, navyAlt) =>
  `linear-gradient(135deg, ${navy} 0%, ${navyAlt} 60%, ${navy} 100%), radial-gradient(900px 520px at 18% 22%, rgba(199,166,107,0.12), transparent 70%), radial-gradient(980px 520px at 82% 12%, rgba(120,160,255,0.12), transparent 70%)`;

const mainBackground = (navy, navyAlt) =>
  `linear-gradient(180deg, ${navy} 0%, ${navyAlt} 55%, ${navy} 100%)`;

const goldCurtain = (gold) => `linear-gradient(180deg, ${gold}, ${gold})`;

const goldGlow = (gold, alphaHex) => `0 0 10px ${gold}${alphaHex}`;

// —— Motion helpers (honor reduced motion) —— //
const prefersReducedMotion =
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fadeUp = (d = 0) => ({
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: prefersReducedMotion ? 0 : 0.5, delay: d, ease: "easeOut" },
  },
});

const pageVariants = {
  initial: { opacity: 0, y: prefersReducedMotion ? 0 : 12, filter: prefersReducedMotion ? "none" : "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: prefersReducedMotion ? 0 : 0.45, ease: "easeOut" } },
  exit: { opacity: 0, y: prefersReducedMotion ? 0 : -10, filter: prefersReducedMotion ? "none" : "blur(6px)", transition: { duration: prefersReducedMotion ? 0 : 0.35, ease: "easeIn" } },
};

function Reveal({ children, delay = 0 }) {
  // Replaces useInView/useAnimation with whileInView + viewport
  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

function BrandMark({ className = "" }) {
  return (
    <div className={`select-none ${className}`} aria-label="Auridian Advisors">
      <div className="text-center leading-none">
        <div className="tracking-[0.35em] text-[28px] md:text-4xl font-serif" style={{ color: GOLD }}>AURIDIAN</div>
        <div className="tracking-[0.6em] text-[10px] md:text-xs mt-1 font-serif" style={{ color: GOLD }}>ADVISORS</div>
      </div>
    </div>
  );
}

function TopNav({ route, setRoute }) {
  const items = [
    { key: ROUTES.home, label: "Home" },
    { key: ROUTES.about, label: "About" },
    { key: ROUTES.services, label: "Services" },
    { key: ROUTES.contact, label: "Contact" },
  ];

  <div className="p-6 bg-purple-200 text-purple-900 rounded-xl">Tailwind OK</div>
  
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-md transition-[padding,background,box-shadow,border-color] ${scrolled ? "border-b border-white/10 shadow-[0_6px_20px_rgba(0,0,0,0.25)]" : "border-b-0"}`}
      style={{
        background: scrolled
          ? "linear-gradient(180deg, rgba(8,14,30,0.72), rgba(8,14,30,0.55))"
          : "linear-gradient(180deg, rgba(8,14,30,0.32), rgba(8,14,30,0.10))",
        paddingTop: scrolled ? 6 : 10,
        paddingBottom: scrolled ? 6 : 10,
      }}
    >
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <BrandMark className="scale-[0.78] origin-left hidden sm:block" />
        {/* Desktop nav */}
        <nav className="relative hidden sm:flex items-center gap-1 md:gap-2 p-1 rounded-2xl border border-white/5 bg-transparent">
          {items.map((it) => (
            <button
              key={it.key}
              onClick={() => setRoute(it.key)}
              className={`relative px-3 md:px-4 py-2 rounded-xl text-sm md:text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/35 transition-colors ${route === it.key ? "text-[#0A1327]" : "text-white/85 hover:text-white"}`}
              aria-current={route === it.key ? "page" : undefined}
              style={{ zIndex: 1 }}
            >
              {route === it.key && (
                <motion.span
                  layoutId="navPill"
                  className="absolute inset-0 rounded-xl shadow-lg"
                  style={{ backgroundColor: GOLD, boxShadow: goldGlow(GOLD, "66") }}
                  transition={{ type: "spring", stiffness: 420, damping: 40, mass: 0.35 }}
                />
              )}
              <span className="relative z-10">{it.label}</span>
            </button>
          ))}
        </nav>
        {/* Mobile trigger */}
        <button
          className="sm:hidden p-2 rounded-xl border border-white/20 bg-white/5 text-white/85 focus-visible:ring-2 focus-visible:ring-white/35"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>
      {/* Mobile nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="sm:hidden max-w-6xl mx-auto px-4 pb-2"
          >
            <div className="mt-2 flex items-center gap-2 p-1 rounded-2xl border border-white/10 bg-white/5">
              {items.map((it) => (
                <button
                  key={it.key}
                  onClick={() => {
                    setRoute(it.key);
                    setOpen(false);
                  }}
                  className={`relative flex-1 px-3 py-2 rounded-xl text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-white/35 transition-colors ${route === it.key ? "text-[#0A1327]" : "text-white/85 hover:text-white"}`}
                >
                  {route === it.key && (
                    <motion.span layoutId="navPillMobile" className="absolute inset-0 rounded-xl" style={{ backgroundColor: GOLD }} />
                  )}
                  <span className="relative z-10">{it.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero({ setRoute }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          style={{
            width: "140%",
            height: "140%",
            left: "-20%",
            top: "-20%",
            position: "absolute",
            backgroundImage: heroBackground(NAVY, NAVY_ALT),
            backgroundBlendMode: "overlay, lighten, normal",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/25" />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-20 pb-28 md:pt-28 md:pb-40 text-center">
        <motion.div {...fadeUp(0)}><BrandMark /></motion.div>
        <motion.div {...fadeUp(0.05)} className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
          <span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: GOLD }} />
          Trusted advice from strategy to shipped software
        </motion.div>
        <motion.p {...fadeUp(0.1)} className="mt-6 max-w-2xl mx-auto text-[17px] md:text-lg leading-relaxed" style={{ color: TEXT_MED }}>
          Boutique technology consulting for leaders who want clarity, momentum, and results. We help you turn strategy into shipped software.
        </motion.p>
        <motion.div {...fadeUp(0.18)} className="mt-9 flex items-center justify-center gap-3">
          <button
            onClick={() => setRoute(ROUTES.contact)}
            className="group px-5 py-3 rounded-2xl font-semibold inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition focus-visible:ring-4 focus-visible:ring-white/35"
            style={{ backgroundColor: GOLD, color: NAVY, boxShadow: goldGlow(GOLD, "70") }}
          >
            Start a conversation <ArrowRight className="w-4 h-4 transition -translate-x-0 group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={() => setRoute(ROUTES.services)}
            className="px-5 py-3 rounded-2xl font-medium border border-white/25 text-white hover:bg-white/10 transition focus-visible:ring-4 focus-visible:ring-white/35"
            style={{ boxShadow: "0 0 8px rgba(255,255,255,0.25)" }}
          >
            View services
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function SectionShell({ id, heading, subheading, children }) {
  return (
    <section id={id} className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal>
          <h2 className="text-[22px] md:text-3xl font-serif tracking-wide" style={{ color: GOLD }}>{heading}</h2>
          {subheading && (
            <p className="mt-2 max-w-3xl text-[15px] md:text-base leading-relaxed" style={{ color: TEXT_MED }}>
              {subheading}
            </p>
          )}
        </Reveal>
        <div className="mt-8"><Reveal>{children}</Reveal></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <SectionShell id="about" heading="About" subheading="Auridian Advisors is led by Vernon Hui, a seasoned technology executive with experience at Microsoft, Oracle, and Qualtrics.">
      <p style={{ color: TEXT_MED }}>
        We partner with founders and product leaders to make smart technical bets, build effective teams, and ship the right things. Our engagements are lightweight, practical, and built for momentum.
      </p>
      <ul className="list-disc list-inside mt-4 space-y-1 text-white/85">
        <li>Engineering leadership and org design</li>
        <li>Developer platform & API strategy</li>
        <li>Product discovery and roadmapping</li>
      </ul>
    </SectionShell>
  );
}

function Services() {
  const cards = [
    { Icon: Code2, title: "Technical Advisory", desc: "Architecture reviews, platform choices, pragmatic paths to scale.", bullets: ["Architecture & platform", "Org design & hiring", "Build vs. buy"] },
    { Icon: Compass, title: "Application Strategy", desc: "From zero-to-one discovery to GTM alignment and roadmap clarity.", bullets: ["Discovery & definition", "KPIs & prioritization", "GTM enablement"] },
    { Icon: Rocket, title: "Example Engagement", desc: "Advising a Latin American software firm on tech trends and application strategy for North America.", bullets: ["Trend analysis", "North America playbook", "Execution cadence"] },
  ];
  return (
    <SectionShell id="services" heading="Services" subheading="Focused, high-leverage work to unblock teams and accelerate outcomes.">
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <motion.div key={c.title} whileHover={{ translateY: -4 }} className="rounded-2xl p-6 border border-white/20 bg-white/10 backdrop-blur transition shadow-sm hover:shadow">
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-white/20 bg-white/10 p-2"><c.Icon className="w-5 h-5 text-white/90" /></div>
              <h3 className="text-lg font-semibold" style={{ color: TEXT_HI }}>{c.title}</h3>
            </div>
            <p className="mt-2 text-white/85">{c.desc}</p>
            <ul className="mt-4 space-y-1 text-white/80 text-sm list-disc list-inside">{c.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}

function Contact() {
  return (
    <SectionShell id="contact" heading="Contact" subheading="Ready to chat? Send a note and we'll follow up.">
      <div className="grid md:grid-cols-5 gap-6">
        <form className="md:col-span-3 rounded-2xl p-6 space-y-4 border border-white/25 bg-white/10 backdrop-blur shadow-sm" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-white/85 text-sm mb-1">Name</label>
              <input className="w-full rounded-xl bg-white/10 border border-white/25 px-3 py-2 text-white placeholder-white/55 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-white/85 text-sm mb-1">Email</label>
              <input type="email" className="w-full rounded-xl bg-white/10 border border-white/25 px-3 py-2 text-white placeholder-white/55 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-white/85 text-sm mb-1">Message</label>
            <textarea rows={5} className="w-full rounded-xl bg-white/10 border border-white/25 px-3 py-2 text-white placeholder-white/55 focus:outline-none focus:ring-2 focus:ring-white/40" placeholder="Tell us briefly what you're looking for" />
          </div>
          <button type="submit" className="group px-5 py-3 rounded-2xl font-semibold inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition" style={{ backgroundColor: GOLD, color: NAVY, boxShadow: goldGlow(GOLD, "70") }}>Send message <ArrowRight className="w-4 h-4 transition -translate-x-0 group-hover:translate-x-0.5" /></button>
        </form>
        <div className="md:col-span-2 rounded-2xl p-6 space-y-3 text-white/90 border border-white/25 bg-white/10 backdrop-blur shadow-sm">
          <div className="flex items-start gap-3"><Phone className="w-5 h-5 text-white/80" /><span>+1 (XXX) XXX-XXXX</span></div>
          <div className="flex items-start gap-3"><Mail className="w-5 h-5 text-white/80" /><span>hello@auridian.io</span></div>
          <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-white/80" /><span>Seattle, WA</span></div>
        </div>
      </div>
    </SectionShell>
  );
}

function Footer() {
  return (
    <footer className="mt-6 border-t border-white/15 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <BrandMark className="scale-75" />
        <p className="text-white/80 text-sm">© {new Date().getFullYear()} Auridian Advisors. All rights reserved.</p>
      </div>
    </footer>
  );
}

function RouteBody({ route, setRoute }) {
  if (route === ROUTES.home) return <Hero setRoute={setRoute} />;
  if (route === ROUTES.about) return <About />;
  if (route === ROUTES.services) return <Services />;
  if (route === ROUTES.contact) return <Contact />;
  return null;
}

function RouteCurtain({ route }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={route}
        className="fixed inset-0 z-40 pointer-events-none"
        initial={{ scaleY: 1, originY: 0, opacity: 1 }}
        animate={{ scaleY: 0, opacity: 0, transition: { duration: prefersReducedMotion ? 0 : 0.6, ease: "easeOut" } }}
        exit={{ opacity: 0 }}
        style={{ backgroundImage: goldCurtain(GOLD) }}
      />
    </AnimatePresence>
  );
}

export default function AuridianSite() {
  const [route, setRoute] = useState(ROUTES.home);
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }, [route]);

  // —— Self-tests (lightweight) —— //
  try {
    console.assert(heroBackground(NAVY, NAVY_ALT).includes("linear-gradient"), "Hero background should be a gradient string");
    console.assert(mainBackground(NAVY, NAVY_ALT).includes(NAVY_ALT), "Main background should reference NAVY_ALT");
    const f = fadeUp(0.2);
    console.assert(f && f.initial && f.animate, "fadeUp should return initial/animate variants");
    console.assert(typeof goldGlow(GOLD, "70") === "string", "goldGlow should return a boxShadow string");
    // Extra tests added:
    console.assert(Object.keys(pageVariants).join(",").includes("initial") && Object.keys(pageVariants).includes("animate"), "pageVariants should define initial/animate");
    console.assert(goldCurtain(GOLD).includes("linear-gradient"), "goldCurtain should produce a gradient string");
  } catch {}

  return (
    <div className="min-h-screen font-sans antialiased text-white" style={{ backgroundImage: mainBackground(NAVY, NAVY_ALT) }}>
      <TopNav route={route} setRoute={setRoute} />
      <RouteCurtain route={route} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main key={route} variants={pageVariants} initial="initial" animate="animate" exit="exit">
          <RouteBody route={route} setRoute={setRoute} />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}
