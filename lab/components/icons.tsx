export function Sprout() {
  return (
    <svg
      viewBox="0 0 38 36"
      width="38"
      height="36"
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
  );
}

const angles = { right: 0, up: -90, down: 90, left: 180 };

export function Arrow({
  direction = "right",
}: {
  direction?: keyof typeof angles;
}) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        transform={`rotate(${angles[direction]} 12 12)`}
        d="M4 12h16m-7-7 7 7-7 7"
      />
    </svg>
  );
}
