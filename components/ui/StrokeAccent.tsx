/** Hand-drawn three-stroke accent from the Stitch contact page. */
export default function StrokeAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      width="36"
      height="32"
      viewBox="0 0 36 32"
      fill="none"
      className={`text-light-on-surface ${className}`}
      aria-hidden="true"
    >
      <path d="M5 17L14 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <path d="M12 22L27 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
      <path d="M18 28L33 21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}
