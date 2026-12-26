import { useData } from "../context/useData"
export default function Experience() {
  const { experience } = useData()
  return (
    <section id="experience" className="wrap split block-section">
      <h2>Experience &amp; education</h2>
      <div className="timeline">
        {experience.map((e) => (
          <article key={e.company + e.role}>
            <div className="category">{e.period}</div>
            <h3>{e.role}</h3>
            <strong>{e.company}</strong>
            <ul>
              {e.points.map((point: string) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
