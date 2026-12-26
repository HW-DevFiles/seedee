import { faqGroups } from "@/content/faq";
import styles from "./lab-ui.module.css";

export function Faq({ compact = false }: { compact?: boolean }) {
  const groups = compact ? faqGroups.slice(0, 4) : faqGroups;
  return (
    <div className={styles.faq}>
      {groups.map((group) => (
        <section
          key={group.id}
          className={styles.faqGroup}
          aria-labelledby={`faq-${group.id}`}
        >
          <h3 id={`faq-${group.id}`}>{group.title}</h3>
          {group.items.map((item) => (
            <details key={item.question}>
              <summary>
                {item.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
      ))}
    </div>
  );
}
