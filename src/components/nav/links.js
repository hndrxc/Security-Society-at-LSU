export const NAV_LINKS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/events", label: "Events", icon: "events" },
  { href: "/ctf", label: "CTF", icon: "ctf" },
  { href: "/kernels", label: "Kernels", icon: "kernels" },
  { href: "/about", label: "About", icon: "about" },
];

export function isCurrent(href, currentPath) {
  return href === "/"
    ? currentPath === "/"
    : currentPath === href || currentPath.startsWith(href + "/");
}
