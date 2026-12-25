import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site";
import { RevealGroup, RevealItem } from "@/components/motion";

type Section = { file: string; label: string };

const sections: Section[] = [
  { file: "02-navigation.webp", label: "Navigation" },
  { file: "01-features-a.webp", label: "Features — A" },
  { file: "04-features-b.webp", label: "Features — B" },
  { file: "06-features-c.webp", label: "Features — C" },
  { file: "14-features-d.webp", label: "Features — D" },
  { file: "18-features-e.webp", label: "Features — E" },
  { file: "21-features-f.webp", label: "Features — F" },
  { file: "08-comparison-a.webp", label: "Comparison — A" },
  { file: "11-comparison-b.webp", label: "Comparison — B" },
  { file: "15-comparison-c.webp", label: "Comparison — C" },
  { file: "17-comparison-d.webp", label: "Comparison — D" },
  { file: "22-comparison-e.webp", label: "Comparison — E" },
  { file: "09-use-cases-a.webp", label: "Use cases — A" },
  { file: "19-use-cases-b.webp", label: "Use cases — B" },
  { file: "12-how-it-works.webp", label: "How it works" },
  { file: "16-stats-cta.webp", label: "Stats + CTA" },
  { file: "05-cta.webp", label: "CTA" },
  { file: "03-faq.webp", label: "FAQ" },
  { file: "13-contact-a.webp", label: "Contact — A" },
  { file: "20-contact-b.webp", label: "Contact — B" },
  { file: "10-blog.webp", label: "Blog" },
  { file: "07-footer.webp", label: "Footer" },
];

export const metadata = {
  title: "Zaro reference — Seedee redesign",
  description:
    "Reference sections collected from Zaro on Mobbin for the seedee.ai redesign.",
};

export default function ZaroReference() {
  return (
    <>
      <SiteHeader>
        <Link href="/">Home</Link>
        <Link href="/redesign/zaro/">Reference</Link>
      </SiteHeader>

      <main id="main">
        <section className="hero" aria-labelledby="zaro-title">
          <div className="container">
            <p className="caption">Redesign reference</p>
            <h1 id="zaro-title" className="display">
              Zaro, section by section.
            </h1>
            <p className="lead">
              Collected from Mobbin for the seedee.ai redesign. Twenty-two
              sections, in page order, as visual reference — not yet applied to
              this site.
            </p>
            <a href="#sections" className="text-link ui">
              Jump to the sections ↓
            </a>
          </div>
        </section>

        <section
          id="sections"
          className="section zaro-index"
          aria-labelledby="zaro-sections-title"
        >
          <div className="container">
            <div className="section-head">
              <p className="caption">01 / Reference</p>
              <h2 id="zaro-sections-title" className="heading">
                The source material.
              </h2>
            </div>

            <RevealGroup className="zaro-grid">
              {sections.map((section, index) => (
                <RevealItem key={section.file} as="div">
                  <figure className="zaro-item">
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
                        height={1080}
                        sizes="(min-width: 900px) 560px, 100vw"
                        loading={index < 2 ? "eager" : "lazy"}
                      />
                    </a>
                    <figcaption className="ui">
                      <span className="status">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.label}</span>
                    </figcaption>
                  </figure>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      </main>

      <SiteFooter heading="Good ideas start small." />
    </>
  );
}
