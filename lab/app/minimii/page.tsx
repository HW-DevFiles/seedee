import type { Metadata } from "next";
import Link from "next/link";
import { InteractiveDemo } from "@/components/interactive-demo";
import { PermissionsExplorer } from "@/components/permissions-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { RevealGroup, RevealItem } from "@/components/motion";
import "../globals.css";
import "../lab.css";
import "./minimii-arcade.css";
import { MinimiiHero } from "./hero";
import { HowItWorksBeam } from "./how-it-works-beam";
import styles from "./minimii.module.css";

export const metadata: Metadata = {
  title: "MiniMii — A Seedee product",
  description:
    "A small illustrated companion that lives alongside your work. Add plugins and connect the tools you choose.",
};

const steps = [
  {
    title: "Download",
    body: "Download MiniMii for your Mac when it launches.",
    icon: (
      <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    ),
  },
  {
    title: "Add plugins",
    body: "Choose the plugins that fit the way you work.",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <path d="M14 17.5h7m-3.5-3.5v7" />
      </>
    ),
  },
  {
    title: "Connect",
    body: "Connect your tools to bring your MiniMii into your day.",
    icon: (
      <path d="m9 15 6-6m-8 1L5 12a5 5 0 0 0 7 7l2-2m3-3 2-2a5 5 0 0 0-7-7l-2 2" />
    ),
  },
];

export default function MiniMii() {
  return (
    <div className={styles.page}>
      <SiteHeader />
      <main id="main">
        <MinimiiHero />
        <InteractiveDemo />

        <section
          id="how-it-works"
          className={styles.setup}
          aria-labelledby="how-title"
        >
          <div className={styles.wrap}>
            <div className={styles.heading}>
              <p className={styles.kicker}>How it works</p>
              <h2 id="how-title">Make room for your MiniMii.</h2>
              <p className={styles.lead}>
                The planned setup. MiniMii is still in development.
              </p>
            </div>
            <div className={styles.howRow}>
              <HowItWorksBeam />
              <RevealGroup as="ol" className={styles.steps}>
                {steps.map((step, index) => (
                  <RevealItem as="li" key={step.title} className={styles.step}>
                    <div className={styles.stepTop} aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {step.icon}
                      </svg>
                      <span>0{index + 1}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </section>

        <section className="lab-section" aria-labelledby="permissions-title">
          <div className="lab-wrap">
            <h2 id="permissions-title" className="visually-hidden">
              Planned permissions
            </h2>
            <PermissionsExplorer />
          </div>
        </section>

        <section className={styles.closing} aria-labelledby="closing-title">
          <div className={`${styles.wrap} ${styles.closingRow}`}>
            <div>
              <h2 id="closing-title">Still growing in the lab.</h2>
              <p className={styles.lead}>
                MiniMii is coming soon. A little company for the work ahead.
              </p>
            </div>
            <Link href="/#built" className={styles.cta}>
              Back to all work
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
