"use client";

import Image from "next/image";
import { AskSeedee } from "@/components/ask-seedee";
import { MeshDrift } from "@/components/mesh-drift";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";

export function HomeHero() {
  return (
    <section className="lab-hero" aria-labelledby="home-title">
      <div className="lab-meadow" aria-hidden="true">
        <MeshDrift className="lab-sky" />
        <div className="lab-hills" />
        <Image
          className="lab-mii lab-mii-left"
          src={cyrus}
          alt=""
          sizes="180px"
          priority
        />
        <Image
          className="lab-mii lab-mii-right"
          src={mags}
          alt=""
          sizes="180px"
          priority
        />
      </div>
      <div className="lab-hero-copy">
        <h1 id="home-title">
          <span>Small software.</span>
          <span>Full of character.</span>
        </h1>
        <p className="lead">
          Seedee is an independent AI lab building thoughtful tools for everyday
          life.
        </p>
        <AskSeedee />
      </div>
    </section>
  );
}
