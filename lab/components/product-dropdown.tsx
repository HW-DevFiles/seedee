"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import icon from "@/assets/minimii-icon.png";
import { products } from "@/content/products";
import { LogoMark } from "./icons";
import { ProductStatus } from "./product-status";
import styles from "./lab-ui.module.css";

export function ProductDropdown() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const buttonId = useId();
  const menuId = useId();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onPointer(event: MouseEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, []);

  return (
    <div
      className={styles.dropdown}
      ref={root}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        id={buttonId}
        type="button"
        className={styles.dropdownButton}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={(event) => {
          if (event.detail === 0) {
            setOpen((value) => !value);
            return;
          }
          setOpen(true);
        }}
      >
        Products
        <span aria-hidden="true">▾</span>
      </button>
      <div
        id={menuId}
        className={styles.dropdownPanel}
        hidden={!open}
        role="menu"
        aria-labelledby={buttonId}
      >
        {products.map((product) => (
          <Link
            key={product.id}
            href={product.href}
            className={styles.dropdownItem}
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            <span className={styles.dropdownIcon} aria-hidden="true">
              {product.icon === "minimii" ? (
                <Image src={icon} alt="" width={36} height={36} />
              ) : (
                <LogoMark />
              )}
            </span>
            <span>
              <strong>{product.name}</strong>
              <small>{product.description}</small>
              <small>
                {product.platforms.length
                  ? product.platforms.join(" + ")
                  : product.platformNote}
              </small>
              <ProductStatus
                status={product.status}
                note={product.statusNote}
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
