import { Phone, Ruler, Truck, HardHat, Sparkles, Check } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBanner from "../components/CtaBanner";
import BeforeAfterSlider from "../components/BeforeAfterSlider";
import { projects } from "../data/projects";

const steps = [
  { icon: Ruler, title: "Free measure & quote", body: "We measure your opening, confirm headroom and track clearance, and quote every door tier — no pressure to upgrade." },
  { icon: Truck, title: "Door ships & arrives", body: "Most in-stock doors arrive within 5–10 business days; we call to schedule the install as soon as it's in." },
  { icon: HardHat, title: "Old door removed", body: "We remove and responsibly dispose of your old door, track, and opener — nothing left in your driveway." },
  { icon: Sparkles, title: "New door installed & tested", body: "Full install, balance test, and a walkthrough of your new opener, remotes, and keypad before we leave." },
];

// Common repair issues (from the image)
const repairIssues = [
  "Door won’t open or door won’t close",
  "Door reverses unexpectedly",
  "Loud or unusual noises",
  "Door stuck in one position",
  "Broken or worn springs",
  "Off-track door panels",
  "Remote or wall control not responding",
  "Slow, jerky, or uneven door movement",
  "Loose, frayed, or damaged cables",
  "Door operates intermittently",
];

export default function Installation() {
  return (
    <>
      {/* ===== HERO ===== */}
      <PageHero
        crumb="Installation"
        eyebrow="New doors"
        title="A new door installed in a day, not a week"
        subtitle="From flush steel to carriage-style wood-look, we install every major brand with a same-week measure and a one-day install for in-stock doors."
      />

      {/* ===== BEFORE/AFTER + 4 STEPS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <Reveal>
            <BeforeAfterSlider before={projects[2].before} after={projects[2].after} />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red">How installs work</p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
              Four steps, one visit for the heavy lifting
            </h2>
            <div className="mt-5 space-y-4 sm:space-y-5">
              {steps.map((s, i) => (
                <div key={s.title} className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red/10 text-red sm:h-10 sm:w-10">
                    <s.icon size={18} />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold uppercase tracking-tight text-ink sm:text-base">
                      {String(i + 1).padStart(2, "0")} — {s.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-soft/60 sm:text-sm">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== REPAIR ISSUES CHECKLIST ===== */}
      <section className="bg-panel/40 px-4 py-10 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <Reveal className="text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red">We also repair</p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
              Common garage door issues
            </h2>
            <p className="mt-2 text-sm text-ink-soft/60">Our technicians fix all these problems — often same-day.</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-6 grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
              {repairIssues.map((issue, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 rounded-lg border border-black/5 bg-white px-3 py-2.5 shadow-sm transition hover:border-red/30 sm:px-4 sm:py-3"
                >
                  <Check size={14} className="mt-0.5 shrink-0 text-red sm:size-[15px]" />
                  <span className="text-xs leading-tight text-ink/80 sm:text-sm">{issue}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== DOOR TIERS (prices removed) ===== */}
      <section className="bg-panel px-4 py-10 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red">Door tiers</p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
              Three tiers, all professionally installed
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {[
              { tier: "Standard steel", desc: "Single-layer steel, 25-gauge, ideal for detached garages and outbuildings." },
              { tier: "Insulated steel", desc: "Two-layer construction with polystyrene or polyurethane core for year-round comfort.", highlight: true },
              { tier: "Carriage & wood-look", desc: "Flush or carriage-style faces in steel, composite, or real wood for a custom look." },
            ].map((t, i) => (
              <Reveal
                key={t.tier}
                delay={i * 0.08}
                className={`rounded-2xl border p-5 shadow-panel transition-all duration-300 hover:-translate-y-1 hover:shadow-panel-lg sm:p-6 ${
                  t.highlight ? "border-red bg-ink text-paper" : "border-black/5 bg-white"
                }`}
              >
                {t.highlight && (
                  <span className="inline-block rounded-full bg-red px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
                    Most popular
                  </span>
                )}
                <h3 className={`mt-3 font-display text-lg font-bold uppercase tracking-tight ${t.highlight ? "text-paper" : "text-ink"}`}>
                  {t.tier}
                </h3>
                <p className={`mt-1 text-sm leading-relaxed ${t.highlight ? "text-paper/60" : "text-ink-soft/60"}`}>{t.desc}</p>
                {/* Price removed — contact for quote */}
                <p className="mt-4 text-sm font-medium text-ink-soft/50">Call for a free quote</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 text-center">
            <a
              href="tel:18005551234"
              className="inline-flex items-center gap-2 rounded-full bg-red px-6 py-3 text-sm font-bold text-white shadow-panel transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-dark hover:shadow-panel-lg sm:px-7 sm:py-3.5"
            >
              <Phone size={16} /> Get a free measure &amp; quote
            </a>
          </Reveal>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <CtaBanner />
    </>
  );
}