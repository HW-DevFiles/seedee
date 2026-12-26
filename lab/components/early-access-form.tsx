"use client";

import { useId, useState, type FormEvent } from "react";
import styles from "./lab-ui.module.css";

export function EarlyAccessForm({
  heading = "Be among the first to meet MiniMii.",
}: {
  heading?: string;
}) {
  const emailId = useId();
  const statusId = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "error" | "invalid"
  >("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus("invalid");
      setMessage("Enter a valid email address.");
      return;
    }
    setStatus("loading");
    setMessage("Checking whether signup is available…");
    await new Promise((resolve) => setTimeout(resolve, 400));
    setStatus("error");
    setMessage(
      "Early access signup is not open yet. Your email was not saved.",
    );
  }

  return (
    <div className={styles.early} id="early-access">
      <h2>{heading}</h2>
      <p className={styles.sample}>
        Leave an email if you want MiniMii news later. Signup is not connected
        yet, so this form cannot store an address.
      </p>
      <form onSubmit={onSubmit} noValidate>
        <label htmlFor={emailId}>Email</label>
        <input
          id={emailId}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== "idle") {
              setStatus("idle");
              setMessage("");
            }
          }}
          aria-invalid={status === "invalid" ? true : undefined}
          aria-describedby={message ? statusId : undefined}
          required
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Checking…" : "Notify me"}
        </button>
      </form>
      <p className={styles.sample}>
        Privacy: this page does not save emails. A public privacy policy has not
        been published yet.
      </p>
      <p id={statusId} role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
