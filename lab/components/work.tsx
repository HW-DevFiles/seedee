import Image from "next/image";
import Link from "next/link";
import icon from "@/assets/minimii-icon.png";
import { Arrow, LogoMark } from "./icons";
import { HoverLift, RevealGroup, RevealItem } from "./motion";
import styles from "./work.module.css";

const comparison = [
  [
    "Best for",
    "A little company while you work",
    "Running a personal creative agency",
  ],
  [
    "What it is",
    "An illustrated desktop companion",
    "A place to manage your creative work",
  ],
  ["Where it runs", "macOS and iPhone", "Not announced"],
  ["Availability", "Coming soon", "In the lab"],
];

function ProjectArt({ product }: { product: "MiniMii" | "Seedee" }) {
  return (
    <div
      className={`${styles.art} ${product === "MiniMii" ? styles.apricot : styles.sage}`}
      aria-hidden="true"
    >
      <div className={styles.orbits}>
        <svg viewBox="0 0 240 160" fill="currentColor">
          <path d="M27 48c0-8 4-12 11-13-7 0-10-5-11-13-1 8-5 12-12 13 7 1 11 5 12 13Zm181 87c0-11 4-17 14-19-10-2-14-8-14-19-1 11-6 17-15 19 9 2 14 8 15 19Z" />
          <circle cx="53" cy="127" r="3.25" />
          <circle cx="190" cy="29" r="3" />
        </svg>
      </div>
      {product === "MiniMii" ? (
        <Image src={icon} alt="" className={styles.appIcon} />
      ) : (
        <div className={styles.appIcon}>
          <LogoMark />
        </div>
      )}
    </div>
  );
}

export function Work() {
  return (
    <section
      id="work"
      className="container section"
      aria-labelledby="work-title"
    >
      <div className="section-head">
        <p className="eyebrow">Our work</p>
        <h2 className="heading" id="work-title">
          From the lab.
        </h2>
      </div>
      <RevealGroup className={styles.projects}>
        <RevealItem as="div">
          <HoverLift className={styles.featured}>
            <article className={styles.card}>
              <ProjectArt product="MiniMii" />
              <div className={styles.copy}>
                <div className={styles.row}>
                  <h3>MiniMii</h3>
                  <span className="status">Coming soon</span>
                </div>
                <p className="body">
                  A little character. A companion for your desktop.
                </p>
                <Link href="/minimii/" className="text-link">
                  Meet MiniMii <Arrow />
                </Link>
              </div>
            </article>
          </HoverLift>
        </RevealItem>
        <RevealItem as="div">
          <article id="seedee-app" className={styles.card}>
            <ProjectArt product="Seedee" />
            <div className={styles.copy}>
              <div className={styles.row}>
                <h3>Seedee app</h3>
                <span className="status">In the lab</span>
              </div>
              <p className="body">
                Build, nurture and manage your personal creative agency.
              </p>
              <a href="#use-cases" className="text-link">
                See where it fits <Arrow direction="down" />
              </a>
            </div>
          </article>
        </RevealItem>
      </RevealGroup>
      <details className={styles.comparison} id="compare">
        <summary>
          Compare projects{" "}
          <span aria-hidden="true">
            <Arrow direction="down" />
          </span>
        </summary>
        <table>
          <caption>MiniMii and the Seedee app at a glance</caption>
          <thead>
            <tr>
              <td />
              <th scope="col">MiniMii</th>
              <th scope="col">Seedee app</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map(([label, mini, seedee]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>{mini}</td>
                <td>{seedee}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
