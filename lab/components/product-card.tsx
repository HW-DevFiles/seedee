import Image from "next/image";
import Link from "next/link";
import icon from "@/assets/minimii-icon.png";
import type { Product } from "@/content/products";
import { LogoMark } from "./icons";
import { ProductStatus } from "./product-status";
import styles from "./lab-ui.module.css";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article
      className={styles.card}
      id={product.id === "seedee-app" ? "seedee-app" : undefined}
    >
      <div className={styles.cardArt}>
        {product.icon === "minimii" ? (
          <Image src={icon} alt="" width={88} height={88} />
        ) : (
          <LogoMark />
        )}
      </div>
      <div className={styles.cardBody}>
        <ProductStatus status={product.status} note={product.statusNote} />
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className={styles.cardMeta}>
          {product.platforms.length
            ? product.platforms.join(" + ")
            : product.platformNote}
        </p>
        <Link className="text-link" href={product.cta.href}>
          {product.cta.label}
        </Link>
      </div>
    </article>
  );
}
