import { Wordmark } from "@/components/brand/Logo";

export default function SiteFooter() {
  return (
    <footer className="lab-footer" data-intro-layer="footer">
      <Wordmark className="lab-footer-mark" />
      <div className="lab-footer-links">
        <a href="mailto:securitysocietylsu@protonmail.com">Email</a>
        <a
          href="https://github.com/hndrxc/Security-Society-at-LSU"
          target="_blank"
          rel="noreferrer"
        >
          Source <span aria-hidden="true">↗</span>
        </a>
        <span className="lab-footer-tag">
          Learn · Build · Defend · Est. 2017
        </span>
      </div>
    </footer>
  );
}
