import Link from "next/link";
import MobileNavigation from "./MobileNavigation";
import { Avatar } from "@/components/brand/Logo";
import { NavIcon } from "@/components/nav/icons";
import { NAV_LINKS, isCurrent } from "@/components/nav/links";

const discordInvite = process.env.NEXT_PUBLIC_DISCORD_INVITE;

export default function Navbar({ user, profile, currentPath = "/" }) {
  const links = [
    ...NAV_LINKS,
    ...(profile?.is_admin
      ? [{ href: "/admin", label: "Admin", icon: "admin" }]
      : []),
  ];
  const account = {
    href: user ? "/account" : "/login",
    label: user ? profile?.username || "Account" : "Log in",
    icon: "account",
  };
  return (
    <>
      <header className="lab-header" data-intro-layer="chrome">
        <div className="lab-header-inner">
          <Link
            href="/"
            className="lab-brand"
            aria-label="Security Society at LSU home"
          >
            <Avatar className="lab-nav-logo" title="" />
            <span className="lab-brand-text">
              <strong>SSL</strong>
              <small>Security Society at LSU</small>
            </span>
          </Link>
          <div className="lab-header-actions">
            {discordInvite && (
              <a
                className="lab-toplink lab-toplink--wide"
                href={discordInvite}
                target="_blank"
                rel="noreferrer"
              >
                Discord <span aria-hidden="true">↗</span>
              </a>
            )}
            <Link
              className="lab-toplink lab-nav-account"
              href={account.href}
              prefetch={false}
              aria-current={currentPath === account.href ? "page" : undefined}
            >
              <span className="lab-nav-account-label">{account.label}</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <MobileNavigation
              links={[...links, account]}
              currentPath={currentPath}
            />
          </div>
        </div>
      </header>
      <nav
        className="lab-rail"
        aria-label="Main navigation"
        data-intro-layer="chrome"
      >
        <ol>
          {links.map(({ href, label, icon }, index) => (
            <li key={href}>
              <Link
                href={href}
                className="lab-rail-tile"
                aria-current={isCurrent(href, currentPath) ? "page" : undefined}
              >
                <NavIcon name={icon} />
                <span className="lab-rail-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="lab-rail-label">{label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
