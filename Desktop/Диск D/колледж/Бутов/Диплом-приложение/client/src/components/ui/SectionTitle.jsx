export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
    </div>
  );
}
