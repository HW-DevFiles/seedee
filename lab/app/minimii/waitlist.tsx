"use client";

import { useId, useState, type FormEvent } from "react";
import styles from "./minimii.module.css";

export function WaitlistForm() {
  const emailId = useId();
  const statusId = useId();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setMessage("Enter a valid email address.");
      return;
    }
    setMessage(
      "Thanks. This page cannot save waitlist emails yet, so the address was not sent.",
    );
  }

  return (
    <div className={styles.waitlist}>
      <h2 id="waitlist-title" className={styles.waitlistTitle}>
        Join the waitlist
      </h2>
      <p className={styles.waitlistLead}>Leave an email for MiniMii updates.</p>
      <form
        className={styles.waitlistForm}
        onSubmit={onSubmit}
        noValidate
        aria-labelledby="waitlist-title"
      >
        <label className={styles.waitlistLabel} htmlFor={emailId}>
          Email
        </label>
        <input
          id={emailId}
          className={styles.waitlistInput}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (message) setMessage("");
          }}
          aria-describedby={message ? statusId : undefined}
          aria-invalid={message.startsWith("Enter") ? true : undefined}
          required
        />
        <button className={styles.waitlistButton} type="submit">
          Join the waitlist
        </button>
      </form>
      <p
        id={statusId}
        className={styles.waitlistStatus}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </div>
  );
}
