"use client";

import {
  Calendar,
  Database,
  FileText,
  Mail,
  MessageSquare,
  User,
} from "lucide-react";
import Image from "next/image";
import { forwardRef, useRef, type ReactNode } from "react";
import { AnimatedBeam } from "@/components/ui/honest-animated-beam";
import icon from "@/assets/minimii-icon.png";
import styles from "./minimii.module.css";

const Node = forwardRef<
  HTMLDivElement,
  { children: ReactNode; className?: string; label: string }
>(function Node({ children, className, label }, ref) {
  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={`${styles.beamNode} ${className ?? ""}`}
    >
      {children}
    </div>
  );
});

export function HowItWorksBeam() {
  const containerRef = useRef<HTMLDivElement>(null);
  const docsRef = useRef<HTMLDivElement>(null);
  const mailRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const calendarRef = useRef<HTMLDivElement>(null);
  const dataRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={styles.beamStage}
      role="img"
      aria-label="Docs, mail, chat, calendar, and database connect through MiniMii to you."
    >
      <div className={styles.beamSources}>
        <Node ref={docsRef} label="Docs">
          <FileText aria-hidden="true" />
        </Node>
        <Node ref={mailRef} label="Mail">
          <Mail aria-hidden="true" />
        </Node>
        <Node ref={chatRef} label="Chat">
          <MessageSquare aria-hidden="true" />
        </Node>
        <Node ref={calendarRef} label="Calendar">
          <Calendar aria-hidden="true" />
        </Node>
        <Node ref={dataRef} label="Database">
          <Database aria-hidden="true" />
        </Node>
      </div>
      <Node ref={hubRef} label="MiniMii" className={styles.beamHub}>
        <Image src={icon} alt="" width={56} height={56} />
      </Node>
      <Node ref={userRef} label="You">
        <User aria-hidden="true" />
      </Node>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={docsRef}
        toRef={hubRef}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={mailRef}
        toRef={hubRef}
        delay={0.6}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={chatRef}
        toRef={hubRef}
        delay={1.2}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={calendarRef}
        toRef={hubRef}
        delay={1.8}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={dataRef}
        toRef={hubRef}
        delay={2.4}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hubRef}
        toRef={userRef}
        duration={3}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
    </div>
  );
}
