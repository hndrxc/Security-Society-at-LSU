export default function PageBackground({ children, className = "" }) {
  return (
    <div className={`lab-page ${className}`}>
      <div className="lab-stars" aria-hidden="true" />
      <div className="lab-stars lab-stars--far" aria-hidden="true" />
      <div className="lab-horizon" aria-hidden="true" />
      <div className="lab-scan" aria-hidden="true" />
      {children}
    </div>
  );
}
