import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion";
import { SiteFooter, SiteHeader } from "@/components/site";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";
import icon from "@/assets/minimii-icon.png";

export const metadata: Metadata = {
  title: "MiniMii — A Seedee product",
  description:
    "A small illustrated companion that lives alongside your work. Add plugins and connect the tools you choose.",
};

const steps = [
  {
    number: "01",
    title: "Download",
    body: "Download MiniMii for your Mac when it launches.",
  },
  {
    number: "02",
    title: "Add plugins",
    body: "Choose the plugins that fit the way you work.",
  },
  {
    number: "03",
    title: "Connect",
    body: "Connect your tools to bring your MiniMii into your day.",
  },
];

export default function MiniMii() {
  return (
    <>
      <SiteHeader>
        <Link href="/">← All work</Link>
      </SiteHeader>

      <main id="main">
        <section className="product-hero" aria-labelledby="product-title">
          <div className="container product-hero-grid">
            <RevealGroup trigger="mount">
              <RevealItem as="p" className="caption">
                A Seedee product
              </RevealItem>
              <RevealItem as="div" className="product-id">
                <Image src={icon} alt="" width={64} height={64} priority />
                <p className="product">MiniMii</p>
              </RevealItem>
              <RevealItem as="h1" id="product-title" className="display">
                A familiar face for your desktop.
              </RevealItem>
              <RevealItem as="p" className="lead">
                A small illustrated companion that lives alongside your work.
                Add plugins and connect the tools you choose.
              </RevealItem>
              <RevealItem as="p" className="card-meta ui">
                <span>macOS + iPhone</span>
                <span className="status">Coming soon</span>
              </RevealItem>
              <RevealItem as="a" href="#how-it-works" className="text-link ui">
                See how it will work ↓
              </RevealItem>
            </RevealGroup>

            <div className="character-stage">
              <Image
                src={cyrus}
                alt="Cyrus, an illustrated MiniMii character"
                sizes="(min-width: 900px) 220px, 40vw"
                priority
              />
              <Image
                src={mags}
                alt="Mags, an illustrated MiniMii character"
                sizes="(min-width: 900px) 220px, 40vw"
                priority
              />
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="section"
          aria-labelledby="how-title"
        >
          <div className="container">
            <div className="section-head">
              <p className="caption">01 / How it works</p>
              <h2 id="how-title" className="heading">
                Make room for your MiniMii.
              </h2>
              <p className="lead">
                The planned setup. MiniMii is still in development.
              </p>
            </div>

            <RevealGroup as="ol" className="steps">
              {steps.map((step) => (
                <RevealItem as="li" key={step.number} className="step">
                  <p className="caption">{step.number}</p>
                  <h3 className="title">{step.title}</h3>
                  <p className="body">{step.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="closing">
              <h2 className="heading">Still growing in the lab.</h2>
              <p className="body">
                MiniMii is coming soon. A little company for the work ahead.
              </p>
              <p className="status ui">Coming soon</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter heading="Made in the Seedee lab.">
        <Link href="/" className="text-link ui">
          ← Back to all work
        </Link>
      </SiteFooter>
    </>
  );
}
