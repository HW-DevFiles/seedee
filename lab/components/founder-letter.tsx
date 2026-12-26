import { about } from "@/content/about";
import styles from "./lab-ui.module.css";

export function FounderLetter() {
  return (
    <div className={styles.letter}>
      {about.letter.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
