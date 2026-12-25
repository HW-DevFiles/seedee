import Image from "next/image";
import Link from "next/link";
import mags from "@/assets/mags.png";
import icon from "@/assets/minimii-icon.png";
import { Arrow } from "./icons";
import { RevealGroup, RevealItem } from "./motion";
import styles from "./features.module.css";

function Desktop() {
  return (
    <div className={styles.window}>
      <div className={styles.toolbar}>
        <i />
        <i />
        <i />
      </div>
      <div className={styles.document}>
        <span />
        <span />
        <span />
        <span />
      </div>
      <Image src={mags} alt="" />
    </div>
  );
}

function Plugins() {
  return (
    <svg
      viewBox="0 0 280 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    >
      <g transform="rotate(-10 104 74)">
        <path
          d="M37 50q0-9 9-9h20a14 14 0 1 1 24 0h22q8 0 8 8v22a14 14 0 1 0 0 24v19q0 9-9 9H46q-9 0-9-9z"
          fill="#bfd7aa"
          stroke="#83a37b"
        />
      </g>
      <g transform="rotate(10 188 78)">
        <path
          d="M155 46q0-9 9-9h64q9 0 9 9v20a14 14 0 1 1 0 24v20q0 9-9 9h-64q-9 0-9-9V90a14 14 0 1 1 0-24z"
          fill="#ffda96"
          stroke="#d7a55f"
        />
        <path d="M185 78h22m-11-11v22" stroke="#88622d" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Connections() {
  return (
    <div className={styles.network}>
      <svg
        viewBox="0 0 300 150"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M53 44Q98 38 122 70M64 113Q93 119 118 86M185 77Q215 53 243 64"
          stroke="#8ca082"
          strokeDasharray="3 7"
          strokeWidth="2"
        />
        <g fill="#fff" stroke="#dce3d9" strokeWidth="1.5">
          <rect x="14" y="15" width="54" height="54" rx="15" />
          <rect x="41" y="88" width="48" height="48" rx="14" />
          <rect x="228" y="32" width="58" height="58" rx="16" />
        </g>
        <g stroke="#52774b">
          <path d="m28 47 13-21 13 21z" fill="#d4e5bf" />
          <rect
            x="54"
            y="101"
            width="22"
            height="22"
            rx="5"
            fill="#d8e8e5"
            stroke="#5c887f"
          />
          <circle cx="257" cy="61" r="13" fill="#fce0a4" stroke="#c18b43" />
        </g>
      </svg>
      <Image src={icon} alt="" />
    </div>
  );
}

const features = [
  {
    title: "A familiar face",
    body: "Cyrus and Mags are two illustrated companions for your desktop.",
    graphic: <Desktop />,
  },
  {
    title: "Room for plugins",
    body: "Start with a companion. Add a plugin when you want your MiniMii to do a little more.",
    graphic: <Plugins />,
  },
  {
    title: "Your choice of tools",
    body: "You’ll choose which tools to connect to MiniMii and which to keep separate.",
    graphic: <Connections />,
  },
];

export function Features() {
  return (
    <section
      className={`section ${styles.features}`}
      aria-labelledby="features-title"
      id="features"
    >
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">MiniMii features</p>
          <h2 className="heading" id="features-title">
            A little company for your Mac.
          </h2>
          <p className="lead">Here’s what we’re building into MiniMii.</p>
        </div>
        <RevealGroup className={styles.frame}>
          {features.map(({ title, body, graphic }) => (
            <RevealItem key={title} as="div" className={styles.feature}>
              <h3 className="title">{title}</h3>
              <p className="body">{body}</p>
              <div aria-hidden="true" className={styles.art}>
                {graphic}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
        <Link
          href="/minimii/#how-it-works"
          className={`text-link ${styles.link}`}
        >
          See how it will work <Arrow />
        </Link>
      </div>
    </section>
  );
}
