import TransitionRegion from "@/components/ui/TransitionRegion";
import Navbar from "@/components/Navbar";
import PageBackground from "./PageBackground";
import SiteFooter from "./SiteFooter";

export default function PageShell({
  children,
  user,
  profile,
  currentPath,
  wide = false,
  className = "",
}) {
  return (
    <PageBackground showReplay={currentPath === "/"}>
      <Navbar user={user} profile={profile} currentPath={currentPath} />
      <TransitionRegion name="page-content">
        <main
          id="main-content"
          className={`lab-container ${wide ? "lab-container--wide" : ""} ${className}`}
        >
          {children}
        </main>
      </TransitionRegion>
      <SiteFooter />
    </PageBackground>
  );
}
