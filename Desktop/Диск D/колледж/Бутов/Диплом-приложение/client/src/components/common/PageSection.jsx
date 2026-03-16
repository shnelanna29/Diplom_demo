export default function PageSection({ children, className = "" }) {
  return <section className={`py-12 ${className}`}>{children}</section>;
}
