"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import cyrus from "@/assets/cyrus.png";
import mags from "@/assets/mags.png";
import {
  findGuideAnswer,
  guideIntro,
  suggestedQuestions,
  type GuideAnswer,
} from "@/content/guide";
import styles from "./lab-ui.module.css";

export function AskSeedee() {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState<GuideAnswer | null>(null);
  const [fallback, setFallback] = useState("");

  function answer(question: string) {
    const match = findGuideAnswer(question);
    setQuery(question);
    if (match) {
      setReply(match);
      setFallback("");
      return;
    }
    setReply(null);
    setFallback(
      "I only have prepared answers for the suggested questions. Try one of those, or open the FAQ.",
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    answer(query);
  }

  return (
    <div className={styles.ask}>
      <p className={styles.askIntro}>{guideIntro}</p>
      <div className={styles.chips}>
        {suggestedQuestions.map((item) => (
          <button
            key={item.id}
            type="button"
            className={styles.chip}
            onClick={() => answer(item.question)}
          >
            {item.question}
          </button>
        ))}
      </div>
      <form className={styles.askForm} onSubmit={onSubmit}>
        <label className="visually-hidden" htmlFor="ask-seedee">
          Ask Seedee
        </label>
        <input
          id="ask-seedee"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ask about Seedee or MiniMii"
        />
        <button className="button" type="submit">
          Ask
        </button>
      </form>
      <div
        className={styles.characters}
        data-mood={reply || fallback ? "reply" : "idle"}
        aria-hidden="true"
      >
        <Image src={cyrus} alt="" width={56} height={84} />
        <Image src={mags} alt="" width={56} height={84} />
      </div>
      {reply ? (
        <div className={styles.askReply} role="status">
          <p>{reply.answer}</p>
          {reply.links ? (
            <div className={styles.askLinks}>
              {reply.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
      {fallback ? (
        <div className={styles.askReply} role="status">
          <p>{fallback}</p>
          <div className={styles.askLinks}>
            <Link href="/faq/">Read the FAQ</Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
