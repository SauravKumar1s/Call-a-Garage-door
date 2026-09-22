import { Wrench, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBanner from "../components/CtaBanner";

// 👇 Your service-issue list (copy from previous component)
const serviceIssues = [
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

export default function ServiceAreas() {
  return (
    <>
      <PageHero
        crumb="Common Issues"
        eyebrow="What we fix"
        title="Ten problems, one call"
        subtitle="Our techs have seen it all. Pick your issue – we’ll send the right person with the right parts."
      />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceIssues.map((issue, i) => (
            <Reveal
              key={i} // or use issue if it's unique
              delay={i * 0.04}
              className="group flex items-center justify-between rounded-2xl border border-black/5 bg-white p-6 shadow-panel transition-all duration-300 hover:-translate-y-1 hover:shadow-panel-lg"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red/10 text-red">
                  <Wrench size={18} />
                </span>
                <div>
                  <p className="font-display text-base font-bold uppercase tracking-tight text-ink">
                    {issue}
                  </p>
                  <p className="text-xs text-ink-soft/50">we fix this</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-center justify-between gap-6 rounded-2xl bg-ink p-10 text-center text-paper sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-xl font-bold uppercase tracking-tight">
              Don’t see your issue?
            </h3>
            <p className="mt-1 text-sm text-paper/60">
              Call us anyway — we handle rare problems too. We’ll talk you through it.
            </p>
          </div>
          <a
            href="tel:+16476195445"
            className="flex shrink-0 items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-bold text-white transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Phone size={16} /> +1 647 619 5445
          </a>
        </Reveal>
      </section>

      <CtaBanner />
    </>
  );
}