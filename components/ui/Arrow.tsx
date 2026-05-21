export default function Arrow({ size = 14 }: { size?: number }) {
  return (
    <svg
      className="arrow"
      viewBox="0 0 14 14"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path
        d="M2 7h10M8 3l4 4-4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
