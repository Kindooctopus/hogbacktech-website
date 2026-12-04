import Link from "next/link";
import { developerMailto } from "@/lib/content";
import {
  consultingPractice,
  consultingReasons,
  featuredConsulting,
} from "@/lib/consulting";
import { TacticalFrame } from "@/components/TacticalFrame";

const secondaryButton =
  "inline-flex items-center gap-2 rounded-md border border-khaki/45 px-5 py-2.5 text-sm font-semibold text-bone transition hover:border-khaki hover:bg-khaki/10";

/** Homepage lead for the consulting practice. The full catalog lives at /consulting. */
export function ConsultingPractice() {
  return (
    <section id="consulting" className="scroll-mt-24 space-y-5 border-t border-khaki/20 pt-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] lg:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="kicker">{consultingPractice.eyebrow}</p>
          <h2 className="font-display text-4xl font-semibold uppercase tracking-wide text-bone">
            {consultingPractice.title}
          </h2>
          <p className="text-base leading-relaxed text-bone/80">{consultingPractice.lead}</p>
          <p className="text-sm leading-relaxed text-bone/75">{consultingPractice.leadership}</p>
        </div>
        <TacticalFrame>
          <div className="space-y-3 p-5">
            <p className="kicker">Software with the plan</p>
            <p className="text-sm leading-relaxed text-bone/80">{consultingPractice.tie}</p>
            <a href="#software" className="inline-flex text-sm font-semibold text-khaki hover:text-bone">
              See the software
              <span aria-hidden="true" className="ml-2">↓</span>
            </a>
          </div>
        </TacticalFrame>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {featuredConsulting.map((service) => (
          <TacticalFrame key={service.id}>
            <article className="flex h-full flex-col gap-3 p-5">
              <h3 className="font-display text-2xl font-semibold uppercase leading-none tracking-wide text-bone">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-bone/75">{service.summary}</p>
              <ul className="space-y-1.5 text-sm text-bone/75">
                {service.includes.slice(0, 4).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-khaki" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/consulting#${service.id}`}
                className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-khaki hover:text-bone"
              >
                Full scope
                <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </TacticalFrame>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-khaki/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {consultingReasons.map((reason) => (
            <li
              key={reason}
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-sage"
            >
              {reason}
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Link href="/consulting" className={secondaryButton}>
            All consulting services
          </Link>
          <a href={developerMailto} className={secondaryButton}>
            Discuss a study
          </a>
        </div>
      </div>
    </section>
  );
}
