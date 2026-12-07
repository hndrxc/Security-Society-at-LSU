"use client";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { NavIcon } from "@/components/nav/icons";
import { isCurrent } from "@/components/nav/links";

export default function MobileNavigationDialog({
  links,
  currentPath,
  open,
  onOpenChange,
  triggerRef,
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="lab-menu-backdrop" />
        <Dialog.Popup className="lab-menu" finalFocus={triggerRef}>
          <div className="lab-menu-top">
            <Dialog.Title className="lab-eyebrow">
              Security Society / LSU
            </Dialog.Title>
            <Dialog.Close
              className="lab-toplink"
              aria-label="Close navigation"
            >
              Close ×
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Explore the society.
          </Dialog.Description>
          <nav aria-label="Mobile navigation" className="lab-menu-grid">
            {links.map(({ href, label, icon }, index) => (
              <Link
                key={href}
                href={href}
                prefetch={false}
                className="lab-menu-tile"
                aria-current={isCurrent(href, currentPath) ? "page" : undefined}
                onClick={() => onOpenChange(false)}
              >
                <NavIcon name={icon} />
                <span className="lab-menu-label">{label}</span>
                <span className="lab-rail-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            ))}
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
