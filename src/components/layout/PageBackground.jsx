export default function PageBackground({ children, className = "" }) {
  return (
    <div className={`lab-page ${className}`}>
      <div className="lab-horizon" aria-hidden="true" />
      {children}
    </div>
  );
}
