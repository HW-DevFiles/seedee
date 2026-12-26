import { products } from "@/content/products";
import { ProductCard } from "./product-card";
import styles from "./lab-ui.module.css";

export function ProductShowcase() {
  return (
    <section id="built" className="lab-section" aria-labelledby="built-title">
      <div className="lab-wrap">
        <p className="lab-kicker">Products</p>
        <h2 id="built-title">Built at Seedee.</h2>
        <p className="lead" style={{ marginTop: 16, maxWidth: 560 }}>
          Each product keeps its own character. New products can join this list
          without changing the homepage layout.
        </p>
        <div className={styles.showcase}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
