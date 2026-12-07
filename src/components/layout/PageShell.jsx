import TransitionRegion from "@/components/ui/TransitionRegion";
import Navbar from "@/components/Navbar";
import PageBackground from "./PageBackground";
import { Wordmark } from "@/components/brand/Logo";

export default function PageShell({
  children,
  user,
  profile,
  currentPath,
  wide = false,
  className = "",
}) {
  return (
    <PageBackground>
      <Navbar
        user={user}
        profile={profile}
        currentPath={currentPath}
        maxWidth={wide ? "6xl" : "5xl"}
      />
      <TransitionRegion name="page-content">
        <main
          id="main-content"
          className={`lab-container ${wide ? "lab-container--wide" : ""} ${className}`}
        >
          {children}
        </main>
      </TransitionRegion>
      <footer className="lab-footer">
        <Wordmark className="lab-footer-mark" />
        <span className="font-terminal">Learn. Build. Defend.</span>
      </footer>
    </PageBackground>
  );
}
