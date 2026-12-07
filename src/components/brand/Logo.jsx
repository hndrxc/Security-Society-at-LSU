// SSL brand marks, drawn on a 16-unit stem grid with square corners.
// Use the wordmark at 180px wide and up, with one L-stem of clear space.
// Below 180px, use the key-S avatar.

const S_PATH = "M0 0H60V24H44V16H16V32H60V80H0V56H16V64H44V48H0Z";
const KEY_TEETH = "M28 80H36V90H28ZM40 80H48V94H40ZM52 80H60V88H52Z";

export function Wordmark({ className = "", title = "Security Society at LSU" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 250 94"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="#FFFFFF" d="M0 12H18L42 40L18 68H0L24 40Z" />
      <g fill="#64FF8F">
        <path transform="translate(54 0)" d={S_PATH} />
        <g transform="translate(126 0)">
          <path d={S_PATH} />
          <path d={KEY_TEETH} />
        </g>
        <path d="M198 0H214V64H250V80H198Z" />
      </g>
    </svg>
  );
}

export function Avatar({ className = "", title = "Security Society at LSU" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 112 112"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="112" height="112" fill="#00121B" />
      <g fill="#64FF8F" transform="translate(26 9)">
        <path d={S_PATH} />
        <path d={KEY_TEETH} />
      </g>
    </svg>
  );
}
