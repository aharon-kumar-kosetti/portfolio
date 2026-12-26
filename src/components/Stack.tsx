import { useData } from "../context/useData"
export default function Stack() {
  const { skills } = useData()
  return (
    <section id="stack" className="wrap split block-section">
      <h2>Tech stack</h2>
      <dl className="stack">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>{(items as string[]).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
