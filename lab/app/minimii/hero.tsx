"use client";

import Image from "next/image";
import { MeshDrift } from "@/components/mesh-drift";
import { RevealGroup, RevealItem } from "@/components/motion";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";
import icon from "@/assets/minimii-icon.png";
import { EarlyAccessForm } from "@/components/early-access-form";
import styles from "./minimii.module.css";

export function MinimiiHero() {
  return (
    <section className={styles.hero} aria-labelledby="product-title">
      <div className={styles.meadow}>
        <MeshDrift className={styles.sky} />
        <div className={styles.hills} aria-hidden="true" />
        <figure className={`${styles.mii} ${styles.miiLeft}`}>
          <Image
            src={cyrus}
            alt="MiniMii Cyrus with short curls in an espresso striped knit sweater"
            sizes="(max-width: 600px) 104px, (max-width: 991px) 132px, (max-width: 1180px) 150px, 220px"
            priority
          />
          <figcaption>Cyrus</figcaption>
        </figure>
        <figure className={`${styles.mii} ${styles.miiRight}`}>
          <Image
            src={mags}
            alt="MiniMii Mags waving, with glasses, long dark hair and a varsity knit cardigan"
            sizes="(max-width: 600px) 104px, (max-width: 991px) 132px, (max-width: 1180px) 150px, 220px"
            priority
          />
          <figcaption>Mags</figcaption>
        </figure>
      </div>
      <RevealGroup trigger="mount" className={styles.intro}>
        <RevealItem as="div" className={styles.product}>
          <Image src={icon} alt="" width={56} height={56} priority />
          <div>
            <p className={styles.name}>MiniMii</p>
            <p className={styles.byline}>A Seedee product</p>
          </div>
        </RevealItem>
        <RevealItem as="h1" id="product-title" className={styles.headline}>
          A familiar face <span>for your desktop.</span>
        </RevealItem>
        <RevealItem as="p" className={styles.lead}>
          A small illustrated companion that lives alongside your work. Add
          plugins and connect the tools you choose.
        </RevealItem>
        <RevealItem as="p" className={styles.availability}>
          <span className={styles.status}>Coming soon</span>
          <span>macOS + iPhone</span>
        </RevealItem>
        <RevealItem as="div" className={styles.waitlistWrap}>
          <EarlyAccessForm heading="Join the waitlist" />
        </RevealItem>
        <RevealItem as="a" href="#how-it-works" className={styles.cta}>
          See how it will work
        </RevealItem>
        <RevealItem as="p" className={styles.made}>
          Made in the Seedee lab.
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
