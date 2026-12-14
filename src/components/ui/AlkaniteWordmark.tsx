export function AlkaniteLogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Left main angular shard */}
      <path d="M59 5L40 94L6 75L59 5Z" fill="currentColor" />
      {/* Right wing shard */}
      <path d="M58 21L94 71L71 80L58 21Z" fill="currentColor" />
      {/* Inner core facet */}
      <path d="M61 51L65 64L45 81L52 62L61 51Z" fill="currentColor" />
    </svg>
  );
}

export function AlkaniteWordmark({ className = 'h-3.5 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 880 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="ALKANITE"
      className={className}
    >
      {/* A (Lambda) */}
      <path d="M0 100L44 0H62L106 100H85L53 24L21 100H0Z" fill="currentColor" />
      {/* L */}
      <path d="M132 0H151V82H220V100H132V0Z" fill="currentColor" />
      {/* K */}
      <path d="M246 0H265V42L318 0H344L284 48L348 100H320L265 55V100H246V0Z" fill="currentColor" />
      {/* A (Lambda) */}
      <path d="M368 100L412 0H430L474 100H453L421 24L389 100H368Z" fill="currentColor" />
      {/* N */}
      <path d="M500 0H520L578 72V0H597V100H577L519 28V100H500V0Z" fill="currentColor" />
      {/* I */}
      <path d="M625 0H645V100H625V0Z" fill="currentColor" />
      {/* T */}
      <path d="M671 0H767V18H729V100H709V18H671V0Z" fill="currentColor" />
      {/* E */}
      <path d="M792 0H880V18H811V41H872V59H811V82H880V100H792V0Z" fill="currentColor" />
    </svg>
  );
}
