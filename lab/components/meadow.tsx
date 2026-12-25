import Image from "next/image";
import meadow from "@/assets/meadow.webp";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";
import styles from "./meadow.module.css";

function Butterfly() {
  return (
    <svg
      aria-hidden="true"
      className={styles.butterfly}
      viewBox="0 0 120 78"
      fill="none"
    >
      <path
        d="M1 71c27 4 59-13 52-29C45 24 22 52 46 57c18 4 39-11 45-28"
        stroke="#728667"
        strokeWidth="1.5"
        strokeDasharray="3 6"
        strokeLinecap="round"
      />
      <g transform="rotate(26 98 17)">
        <path
          d="M99 21C88 3 75 3 80 16q2 5 10 6c-9 5 0 16 9 1"
          fill="#e5a437"
        />
        <path
          d="M99 22C102-2 117-5 114 10q-1 7-8 10c12-1 6 17-7 2"
          fill="#f2bd48"
        />
        <path
          d="M98 25l2-9m0 1c1-4 2-7 6-9m-6 9q-1-7-5-8"
          stroke="#765226"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
}

function CharacterNames() {
  return (
    <>
      <svg className={styles.cyrus} viewBox="0 0 113 72" aria-hidden="true">
        <g transform="rotate(-9 32 15)">
          <path d="M20 9C20 0 8 6 4 16S8 32 19 22M25 14c-4 15 3 13 9-1-2 11-9 32-16 26-3-4 7-8 15-12M40 14l-3 12c3-8 7-14 11-12M52 15c-7 15 1 14 8-1-3 10-3 13 1 11M74 14c-4-4-12 2-6 5 9 5 1 10-6 7" />
        </g>
        <path d="M51 39q13 24 55 19m-12-8 13 8-11 10" />
      </svg>
      <svg className={styles.mags} viewBox="0 0 113 72" aria-hidden="true">
        <g transform="rotate(8 68 15)">
          <path d="M39 27l8-22 2 17L61 5l-2 21M76 15c-6-6-16 11-10 11 4 0 9-10 10-13l-2 12h3M92 16c-4-7-16 8-11 10 5 1 10-9 12-13-1 8-6 31-15 26-4-3 5-8 16-12M107 15c-3-5-13 1-6 5 9 5 1 10-6 7" />
        </g>
        <path d="M65 40Q43 65 6 56m12-8L5 56l10 11" />
      </svg>
    </>
  );
}

export function Meadow() {
  return (
    <div className={styles.meadow}>
      <div className={styles.hills}>
        <Image src={meadow} fill sizes="100vw" alt="" priority />
      </div>
      <Butterfly />
      <div className={styles.pair}>
        <CharacterNames />
        <div className={styles.figure}>
          <Image
            src={cyrus}
            alt="Cyrus, a curly-haired MiniMii character in an espresso striped knit sweater"
            priority
          />
        </div>
        <div className={styles.figure}>
          <Image
            src={mags}
            alt="Mags, a waving MiniMii character with glasses and a varsity knit cardigan"
            priority
          />
        </div>
      </div>
    </div>
  );
}
