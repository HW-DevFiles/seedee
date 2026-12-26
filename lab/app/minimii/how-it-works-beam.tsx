"use client";

import Image from "next/image";
import { Download, Link2, Puzzle, User } from "lucide-react";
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
  const downloadRef = useRef<HTMLDivElement>(null);
  const pluginsRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const dayRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={containerRef}
      className={styles.beamStage}
      role="img"
      aria-label="Download, plugins, and tools connect through MiniMii into your day."
    >
      <div className={styles.beamSources}>
        <Node ref={downloadRef} label="Download">
          <Download aria-hidden="true" />
          <span>Download</span>
        </Node>
        <Node ref={pluginsRef} label="Plugins">
          <Puzzle aria-hidden="true" />
          <span>Plugins</span>
        </Node>
        <Node ref={toolsRef} label="Tools">
          <Link2 aria-hidden="true" />
          <span>Tools</span>
        </Node>
      </div>
      <Node ref={hubRef} label="MiniMii" className={styles.beamHub}>
        <Image src={icon} alt="" width={36} height={36} />
        <span>MiniMii</span>
      </Node>
      <Node ref={dayRef} label="Your day" className={styles.beamDay}>
        <User aria-hidden="true" />
        <span>Your day</span>
      </Node>

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={downloadRef}
        toRef={hubRef}
        curvature={0}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={pluginsRef}
        toRef={hubRef}
        delay={0.6}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={toolsRef}
        toRef={hubRef}
        delay={1.2}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={hubRef}
        toRef={dayRef}
        duration={3}
        delay={0.4}
        pathColor="var(--beam-path)"
        gradientStartColor="var(--beam-pulse)"
        gradientStopColor="var(--beam-fade)"
      />
    </div>
  );
}
