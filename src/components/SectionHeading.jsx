export default function SectionHeading({ id, eyebrow, title, text, action }) {
  return <div className="section-heading">
    <div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2 id={id}>{title}</h2>{text && <p>{text}</p>}</div>
    {action}
  </div>
}
