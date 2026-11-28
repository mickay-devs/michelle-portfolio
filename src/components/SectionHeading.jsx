export default function SectionHeading({ eyebrow, title, index }) {
  return <div className="section-heading">
    <div><p className="kicker">{eyebrow}</p><h2>{title}<span className="accent">.</span></h2></div>
    <span className="section-index">{index}</span>
  </div>
}
