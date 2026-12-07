import MoonReplay from "@/components/intro/MoonReplay";

export default function PageBackground({
  children,
  className = "",
  showReplay = false,
}) {
  return (
    <div className={`lab-page ${className}`} data-intro-surface>
      <div className="lab-stars" aria-hidden="true" data-intro-layer="ground" />
      <div
        className="lab-stars lab-stars--far"
        aria-hidden="true"
        data-intro-layer="ground"
      />
      {/* The moon: a dithered horizon circle rising from the bottom-right.
          On the home page it also holds the intro replay control. */}
      <div className="lab-horizon" aria-hidden="true" data-intro-layer="moon" />
      {showReplay && <MoonReplay />}
      <div className="lab-scan" aria-hidden="true" data-intro-layer="ground" />
      {children}
    </div>
  );
}
