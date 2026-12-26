"use client";
import { LogoMark } from "@/components/icons";

// Seedee logo and name, replacing the captured Arcade logo art.
export default function Logo() {
  return (
    <span className="logo-art seedee-mark">
      <LogoMark />
      <span>seedee</span>
    </span>
  );
}
