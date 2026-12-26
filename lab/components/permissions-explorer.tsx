"use client";

import { useState } from "react";
import { minimiiPermissions } from "@/content/trust";
import styles from "./lab-ui.module.css";

export function PermissionsExplorer() {
  const [active, setActive] = useState(minimiiPermissions[0].id);
  const item =
    minimiiPermissions.find((entry) => entry.id === active) ??
    minimiiPermissions[0];

  return (
    <div className={styles.explorer}>
      <p className="lab-kicker">Planned MiniMii connections</p>
      <h2>Permissions explorer</h2>
      <p className="lead" style={{ marginTop: 12, maxWidth: 640 }}>
        These integrations are planned. None of them are available in a shipped
        MiniMii product.
      </p>
      <div
        className={styles.explorerTabs}
        role="tablist"
        aria-label="Planned integrations"
        style={{ marginTop: 16 }}
      >
        {minimiiPermissions.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="tab"
            aria-selected={entry.id === active}
            onClick={() => setActive(entry.id)}
          >
            {entry.name}
          </button>
        ))}
      </div>
      <div className={styles.explorerPanel} role="tabpanel">
        <p className="lab-note">{item.state}</p>
        <h3 style={{ marginTop: 12 }}>{item.name}</h3>
        <dl className="lab-prose" style={{ marginTop: 12 }}>
          <p>
            <strong>Purpose. </strong>
            {item.purpose}
          </p>
          <p>
            <strong>Permissions. </strong>
            {item.permissions}
          </p>
          <p>
            <strong>Processing. </strong>
            {item.processing}
          </p>
          <p>
            <strong>Storage. </strong>
            {item.storage}
          </p>
          <p>
            <strong>Controls. </strong>
            {item.controls}
          </p>
          <p>
            <strong>Training. </strong>
            {item.training}
          </p>
          <p>
            <strong>Providers. </strong>
            {item.providers}
          </p>
        </dl>
      </div>
    </div>
  );
}
