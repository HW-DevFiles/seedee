import Image from "next/image";
import desk from "@/assets/desk.webp";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";
import styles from "./use-cases.module.css";

const cases = [
  {
    title: "Running a small studio",
    body: "If you run your own creative agency, the Seedee app is where we imagine you’ll plan projects and keep track of work in progress.",
  },
  {
    title: "Writing a first draft",
    body: "Starting with a blank page? Imagine a quiet afternoon with Cyrus in the corner of your screen, keeping you company while you write.",
  },
  {
    title: "Setting up a new Mac",
    body: "Start with Mags on your desktop. As you settle in, add the MiniMii plugins that fit the tools you use.",
  },
];

export function UseCases() {
  return (
    <section
      id="use-cases"
      aria-labelledby="cases-title"
      className={`container section ${styles.cases}`}
    >
      <div>
        <p className="eyebrow">Use cases</p>
        <h2 id="cases-title" className="heading">
          A day at your desk.
        </h2>
        <div className={styles.list}>
          {cases.map(({ title, body }, index) => (
            <details name="use-case" key={title} open={index === 0}>
              <summary>
                <span aria-hidden="true">0{index + 1}</span>
                {title}
              </summary>
              <p className="body">{body}</p>
            </details>
          ))}
        </div>
      </div>
      <div className={styles.scene}>
        <Image
          className={styles.desk}
          src={desk}
          alt="An illustrated studio desk with a Mac mini, a sketchbook and a view of a sunny meadow"
        />
        <Image className={styles.cyrus} src={cyrus} alt="" />
        <Image className={styles.mags} src={mags} alt="" />
      </div>
    </section>
  );
}
