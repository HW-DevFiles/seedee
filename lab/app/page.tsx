import Link from "next/link";
import { Arrow } from "@/components/icons";
import { Meadow } from "@/components/meadow";
import { Work } from "@/components/work";
import { Features } from "@/components/features";
import { UseCases } from "@/components/use-cases";
import { Questions, Contact } from "@/components/questions";
import { RevealGroup, RevealItem } from "@/components/motion";
import { SiteFooter, SiteHeader } from "@/components/site";
import styles from "./home.module.css";

function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <RevealGroup className={styles.intro} trigger="mount">
        <RevealItem as="p" className={styles.kicker}>
          Independent software lab
        </RevealItem>
        <RevealItem as="h1" id="hero-title" className="display">
          Small software. <span>Full of character.</span>
        </RevealItem>
        <RevealItem as="p" className="lead">
          Seedee is a tiny lab making personal software for your Mac and iPhone.
        </RevealItem>
        <RevealItem as="div" className={styles.actions}>
          <a className="button" href="#work">
            Explore our work <Arrow direction="down" />
          </a>
          <Link className="button button-secondary" href="/minimii/">
            Meet MiniMii <Arrow />
          </Link>
        </RevealItem>
      </RevealGroup>
      <Meadow />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Work />
        <Features />
        <UseCases />
        <Lab />
        <Questions />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}

function Lab() {
  return (
    <section
      id="lab"
      className={`section ${styles.lab}`}
      aria-labelledby="lab-title"
    >
      <div className="container">
        <p className="eyebrow">The lab</p>
        <h2 className="heading" id="lab-title">
          Good ideas start small.
        </h2>
        <p className="lead">
          We build on a Mac mini. We like useful tools, familiar faces and room
          to make something your own.
        </p>
        <Link className="button" href="/minimii/">
          Explore our first product <Arrow />
        </Link>
        <dl className={styles.facts}>
          <div>
            <dt>Independent lab</dt>
            <dd>1</dd>
          </div>
          <div>
            <dt>Projects in the works</dt>
            <dd>2</dd>
          </div>
          <div>
            <dt>MiniMii characters</dt>
            <dd>2</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
