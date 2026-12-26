import "../../globals.css";
import "../../lab.css";
import Image from "next/image";
import { SiteFooter, SiteHeader } from "@/components/site";
import styles from "./gallery.module.css";

type Section = { file: string; label: string; height: number };

const sections: Section[] = [
  { file: "02-navigation.webp", label: "Navigation", height: 1325 },
  { file: "01-features-a.webp", label: "Features — A", height: 1400 },
  { file: "04-features-b.webp", label: "Features — B", height: 1325 },
  { file: "06-features-c.webp", label: "Features — C", height: 1124 },
  { file: "14-features-d.webp", label: "Features — D", height: 923 },
  { file: "18-features-e.webp", label: "Features — E", height: 918 },
  { file: "21-features-f.webp", label: "Features — F", height: 2278 },
  { file: "08-comparison-a.webp", label: "Comparison — A", height: 1325 },
  { file: "11-comparison-b.webp", label: "Comparison — B", height: 1690 },
  { file: "15-comparison-c.webp", label: "Comparison — C", height: 1157 },
  { file: "17-comparison-d.webp", label: "Comparison — D", height: 939 },
  { file: "22-comparison-e.webp", label: "Comparison — E", height: 1320 },
  { file: "09-use-cases-a.webp", label: "Use cases — A", height: 1325 },
  { file: "19-use-cases-b.webp", label: "Use cases — B", height: 1325 },
  { file: "12-how-it-works.webp", label: "How it works", height: 3205 },
  { file: "16-stats-cta.webp", label: "Stats + CTA", height: 1149 },
  { file: "05-cta.webp", label: "CTA", height: 823 },
  { file: "03-faq.webp", label: "FAQ", height: 740 },
  { file: "13-contact-a.webp", label: "Contact — A", height: 1051 },
  { file: "20-contact-b.webp", label: "Contact — B", height: 1068 },
  { file: "10-blog.webp", label: "Blog", height: 963 },
  { file: "07-footer.webp", label: "Footer", height: 930 },
];

export const metadata = {
  title: "Zaro reference — Seedee redesign",
  description:
    "Reference sections collected from Zaro on Mobbin for the seedee.ai redesign.",
};

export default function ZaroReference() {
  return (
    <>
      <SiteHeader />

      <main id="main">
        <section className="section" aria-labelledby="zaro-title">
          <div className="container">
            <p className="eyebrow">Redesign reference</p>
            <h1 id="zaro-title" className="heading">
              Zaro, section by section.
            </h1>
            <p className={`lead ${styles.description}`}>
              Collected from Mobbin for the seedee.ai redesign. Twenty-two
              sections, in page order, for visual reference.
            </p>
            <a href="#sections" className="text-link">
              Jump to the sections ↓
            </a>
          </div>
        </section>

        <section
          id="sections"
          className={styles.index}
          aria-labelledby="zaro-sections-title"
        >
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">01 / Reference</p>
              <h2 id="zaro-sections-title" className="heading">
                The source material.
              </h2>
            </div>

            <div className={styles.grid}>
              {sections.map((section, index) => (
                <figure key={section.file}>
                  <a
                    href={`/zaro/${section.file}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${section.label} reference full size`}
                  >
                    <Image
                      src={`/zaro/${section.file}`}
                      alt={`Zaro reference — ${section.label}`}
                      width={1920}
                      height={section.height}
                      sizes="(min-width: 900px) 560px, 100vw"
                      loading={index < 2 ? "eager" : "lazy"}
                    />
                  </a>
                  <figcaption>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>{section.label}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
