"use client";

import Link from "next/link";
import { HogbackFooter, HogbackHeader } from "@/components/HogbackLandingPage";
import { TacticalFrame } from "@/components/TacticalFrame";
import { developerMailto } from "@/lib/content";
import {
  additionalConsulting,
  consultingPractice,
  consultingReasons,
  featuredConsulting,
  type ConsultingService,
} from "@/lib/consulting";
import { fieldPageStyle } from "@/lib/field-theme";
import { useSiteContent } from "@/lib/use-site-content";

const primaryButton =
  "inline-flex items-center gap-2 rounded-md bg-khaki px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-bone";

function ServiceBlock({ service }: { service: ConsultingService }) {
  return (
    <section id={service.id} className="scroll-mt-24">
      <TacticalFrame>
        <article className="grid gap-6 p-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(14rem,0.85fr)]">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold uppercase leading-none tracking-wide text-bone">
              {service.title}
            </h2>
            <p className="text-base leading-relaxed text-bone/80">{service.summary}</p>
            <ul className="space-y-1.5 text-sm text-bone/75">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-khaki" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-2 border-t border-khaki/20 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p className="kicker">Deliverables</p>
            <ul className="space-y-1.5 text-sm text-bone/75">
              {service.delivers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </article>
      </TacticalFrame>
    </section>
  );
}

export function ConsultingPage() {
  const { content } = useSiteContent();

  return (
    <div
      className="field-surface min-h-screen text-bone/80"
      style={fieldPageStyle(content.design)}
    >
      <HogbackHeader content={content} />
      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-sage transition hover:text-khaki"
        >
          <span aria-hidden="true">←</span>
          Home
        </Link>

        <header className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)]">
          <div className="space-y-4">
            <p className="kicker">{consultingPractice.eyebrow}</p>
            <h1 className="font-display text-5xl font-semibold uppercase leading-[0.92] tracking-wide text-bone">
              Community risk
              <br />
              <span className="text-khaki">and deployment</span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-bone/80">
              {consultingPractice.lead}
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-bone/75">
              {consultingPractice.leadership}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={developerMailto} className={primaryButton}>
                Discuss a study
              </a>
              <Link
                href="/#software"
                className="inline-flex items-center gap-2 rounded-md border border-khaki/45 px-5 py-2.5 text-sm font-semibold text-bone transition hover:border-khaki hover:bg-khaki/10"
              >
                Software that stays with the plan
              </Link>
            </div>
          </div>
          <TacticalFrame>
            <div className="space-y-3 p-5">
              <p className="kicker">Why Hogback</p>
              <ul className="space-y-2 text-sm text-bone/80">
                {consultingReasons.map((reason) => (
                  <li key={reason} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-khaki" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm leading-relaxed text-bone/70">{consultingPractice.tie}</p>
            </div>
          </TacticalFrame>
        </header>

        <div className="space-y-4">
          {featuredConsulting.map((service) => (
            <ServiceBlock key={service.id} service={service} />
          ))}
          {additionalConsulting.map((service) => (
            <ServiceBlock key={service.id} service={service} />
          ))}
        </div>
      </main>
      <HogbackFooter content={content} />
    </div>
  );
}
