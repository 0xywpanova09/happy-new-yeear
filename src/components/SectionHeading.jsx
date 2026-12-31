export default function SectionHeading({ eyebrow, children }) {
  return (
    <header className="section-heading">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{children}</h2>
    </header>
  );
}
