import type { Metadata } from "next";
import "../globals.css";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { RevealGroup, RevealItem } from "@/components/motion";
import { SiteFooter, SiteHeader } from "@/components/site";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";
import icon from "@/assets/minimii-icon.png";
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

function CharacterWindow() {
  return (
    <div className={styles.window}>
      <div className={styles.toolbar}>
        <span />
        Made in the Seedee lab.
      </div>
      <div className={styles.stage}>
        {[
          {
            name: "Cyrus",
            image: cyrus,
            alt: "MiniMii Cyrus with short curls in an espresso striped knit sweater",
          },
          {
            name: "Mags",
            image: mags,
            alt: "MiniMii Mags waving, with glasses, long dark hair and a varsity knit cardigan",
          },
        ].map(({ name, image, alt }) => (
          <figure className={styles.character} key={name}>
            <Image
              src={image}
              alt={alt}
              sizes="(min-width: 900px) 220px, (min-width: 640px) 210px, 36vw"
              priority
            />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
        <svg
          className={styles.wave}
          viewBox="0 0 36 42"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 14 9 2m4 19 16-13m-9 24 13-2"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function MiniMii() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className={styles.hero} aria-labelledby="product-title">
          <div className={`container ${styles.grid}`}>
            <RevealGroup trigger="mount" className={styles.intro}>
              <RevealItem as="div" className={styles.product}>
                <Image src={icon} alt="" width={56} height={56} priority />
                <div>
                  <p className={styles.name}>MiniMii</p>
                  <p className={styles.byline}>A Seedee product</p>
                </div>
              </RevealItem>
              <RevealItem
                as="h1"
                id="product-title"
                className={`display ${styles.headline}`}
              >
                A familiar face <span>for your desktop.</span>
              </RevealItem>
              <RevealItem as="p" className="lead">
                A small illustrated companion that lives alongside your work.
                Add plugins and connect the tools you choose.
              </RevealItem>
              <RevealItem as="p" className={styles.availability}>
                <span className="status">Coming soon</span>
                <span>macOS + iPhone</span>
              </RevealItem>
              <RevealItem as="a" href="#how-it-works" className="button">
                See how it will work <Arrow direction="down" />
              </RevealItem>
            </RevealGroup>
            <CharacterWindow />
          </div>
        </section>

        <section
          id="how-it-works"
          className={`section ${styles.setup}`}
          aria-labelledby="how-title"
        >
          <div className="container">
            <div className={styles.heading}>
              <p className="eyebrow">How it works</p>
              <h2 id="how-title" className="heading">
                Make room for your MiniMii.
              </h2>
              <p className="lead">
                The planned setup. MiniMii is still in development.
              </p>
            </div>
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
                    <span className="eyebrow">0{index + 1}</span>
                  </div>
                  <h3 className="title">{step.title}</h3>
                  <p className="body">{step.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>

        <section className="section" aria-labelledby="closing-title">
          <div className={`container ${styles.closing}`}>
            <div>
              <h2 id="closing-title" className="heading">
                Still growing in the lab.
              </h2>
              <p className="lead">
                MiniMii is coming soon. A little company for the work ahead.
              </p>
            </div>
            <Link href="/#work" className="button">
              <Arrow direction="left" /> Back to all work
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
