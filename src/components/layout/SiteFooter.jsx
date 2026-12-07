import { Wordmark } from "@/components/brand/Logo";

export default function SiteFooter() {
  return (
    <footer className="lab-footer" id="site-footer" data-intro-layer="footer">
      <Wordmark className="lab-footer-mark" />
      <div className="lab-footer-links">
        <span className="lab-footer-meet">
          <span className="lab-footer-label">Weekly meetings</span> Fridays
          6:00–7:30 PM
        </span>
        <span className="lab-footer-meet">
          <span className="lab-footer-label">Find us</span> PFT 1225
        </span>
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
