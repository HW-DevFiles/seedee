"use client";
// Seedee wordmark (sprout + text) replacing the captured Arcade logo art.
export default function Logo() {
  return (
    <span className="logo-art seedee-mark">
      <svg
        viewBox="0 0 38 36"
        width="34"
        height="32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M18.9 22C7.5 24.5 1 17.6 1.7 7.1 12 5.8 19.5 11.9 18.9 22Z" />
        <path d="M20.4 18.9C18.1 8.6 24.9 1.4 36.3 1.5 37.4 12.3 31.2 19.3 20.4 18.9Z" />
        <path
          d="M9 14q11 6 11.3 18.2M28 10q-9 7.9-8 20.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      <span>seedee</span>
    </span>
  );
}
