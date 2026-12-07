// SSL brand marks, traced from Carter's clean logo image (1329x490 px source;
// coordinates are kept in that image's pixel space).
// Use the wordmark at 180px wide and up, with one L-stem of clear space.
// Below 180px, use the key-S avatar.

export const S_PATH = "M362 105H570L627 162V176H395V210H566L627 271V338L567 398H362L303 339V319H535V285H363L303 225V164Z";
export const KEY_S_PATH = "M362 105H570L627 162V176H395V210H566L627 271V338L567 398H538V377H509V398H479V371H451V398H421V383H392V398H362L303 339V319H535V285H363L303 225V164ZM317 341H498V348H324Z";
export const CHEVRON_PATH = "M79 119L272 252L79 385V313L166 252L79 190Z";
export const L_PATH = "M1015 105H1102V319H1257V398H1015Z";

export function Wordmark({ className = "", title = "Security Society at LSU" }) {
  return (
    <svg
      className={className}
      viewBox="79 105 1178 293"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path fill="#FFFFFF" d={CHEVRON_PATH} />
      <g fill="#64FF8F">
        <path d={S_PATH} />
        <path transform="translate(356 0)" fillRule="evenodd" d={KEY_S_PATH} />
        <path d={L_PATH} />
      </g>
    </svg>
  );
}

export function Avatar({ className = "", title = "Security Society at LSU" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 420 420"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="420" height="420" fill="#00121B" />
      <path
        transform="translate(-255 -42)"
        fill="#64FF8F"
        fillRule="evenodd"
        d={KEY_S_PATH}
      />
    </svg>
  );
}
