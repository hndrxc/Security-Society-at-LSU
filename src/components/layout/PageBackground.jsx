import MoonReplay from "@/components/intro/MoonReplay";

export default function PageBackground({ children, className = "" }) {
  return (
    <div className={`lab-page ${className}`} data-intro-surface>
      <div className="lab-stars" aria-hidden="true" data-intro-layer="ground" />
      <div
        className="lab-stars lab-stars--far"
        aria-hidden="true"
        data-intro-layer="ground"
      />
      {/* The moon: a dithered horizon circle rising from the bottom-right,
          with the intro replay control inside it. */}
      <div className="lab-horizon" aria-hidden="true" data-intro-layer="moon" />
      <MoonReplay />
      <div className="lab-scan" aria-hidden="true" data-intro-layer="ground" />
      {children}
    </div>
  );
}
