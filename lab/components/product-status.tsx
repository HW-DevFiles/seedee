import type { ProductStatus as Status } from "@/content/products";
import styles from "./lab-ui.module.css";

export function ProductStatus({
  status,
  note,
}: {
  status: Status;
  note?: string;
}) {
  return (
    <span className={styles.status}>
      <span className={styles.statusDot} aria-hidden="true" />
      {status}
      {note ? <span className={styles.statusNote}>{note}</span> : null}
    </span>
  );
}
