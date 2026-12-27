import Wave from "./Wave"
import { useState } from "react"
import {
  ArrowUpRight,
  FileText,
  Languages,
  Mic,
  ScanLine,
  ShieldCheck,
  Volume2,
  Plus,
} from "lucide-react"
import { useData } from "../context/useData"
import { GitHubIcon } from "./social-icons"

function SaaradhiArt() {
  return (
    <div className="visual saaradhi" aria-hidden="true">
      <div className="phone">
        <div className="phone-head">
          <Languages size="1.2em" /> Saaradhi
        </div>
        <div lang="te">నమస్తే!</div>
        <b>How can I help?</b>
        <div className="scan">
          <ScanLine size="1.65em" /> Scan a document
        </div>
        <div className="tools">
          <FileText size="1.5em" />
          <Mic size="1.5em" />
          <ShieldCheck size="1.5em" />
        </div>
      </div>
      <span className="audio-chip">
        <Volume2 size="1.2em" /> <i />
      </span>
      <span className="lang-chip">
        <span lang="te">అ</span> / A
      </span>
    </div>
  )
}

function Tokens() {
  const [weighted, setWeighted] = useState(false)
  return (
    <div className="visual bpe">
      <div className="lab">
        <div role="group" aria-label="Compare BPE merge strategies">
          {["Raw counts", "Equal weighting"].map((label, i) => (
            <button
              key={label}
              aria-pressed={weighted === Boolean(i)}
              onClick={() => setWeighted(Boolean(i))}
            >
              <Wave>{label}</Wave>
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          {["government", "ప్రభుత్వం"].map((word, i) => {
            const count = weighted ? (i ? 5 : 3) : 4
            return (
              <div key={word} className="token-row">
                <span lang={i ? "te" : "en"}>{word}</span>
                <span>{count} tokens</span>
                <div aria-hidden="true">
                  {Array.from({ length: count }, (_, n) => (
                    <i key={n} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function External({ href, label, subject }: { href: string; label: string; subject?: string }) {
  return (
    <a
      className="out"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={subject ? label + " for " + subject : undefined}
    >
      {label}
      <ArrowUpRight size={17} />
    </a>
  )
}

type Project = {
  id: string
  name: string
  repo: string
  demo?: string
  results?: string
  badge?: string
  description: string
  stack: string[]
  points?: string[]
}

function Details({ project }: { project: Project }) {
  return (
    <div className="project-body">
      <p>{project.description}</p>
      {!!project.points?.length && (
        <ul>
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      <div className="tags">
        {project.stack.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="links">
        <External href={project.repo} label="Source code" subject={project.name} />
        {project.results && <External href={project.results} label="Validation results" />}
        {project.demo && <External href={project.demo} label="Live demo" subject={project.name} />}
      </div>
    </div>
  )
}

// These two editorial features also work with the original Supabase seed.
// A matching CMS record overrides the copy without duplicating the project.
const features: Project[] = [
  {
    id: "saaradhi",
    name: "Saaradhi",
    repo: "https://github.com/aharon-kumar-kosetti/saaradhi",
    description:
      "An Android app that explains forms and notices in Telugu, Hindi and English. It helps older adults spot possible scams and prepare documents before an office visit.",
    stack: ["React Native", "Expo", "NestJS"],
  },
  {
    id: "bilingual-bpe-tokenizer",
    name: "Telugu–English BPE tokenizer",
    repo: "https://github.com/aharon-kumar-kosetti/bilingual-bpe-tokenizer",
    results:
      "https://github.com/aharon-kumar-kosetti/bilingual-bpe-tokenizer/blob/main/experiments/1024.md",
    description:
      "I trained two tokenizers on 35,398 sentence pairs. Giving both languages equal weight used 2.77% fewer English tokens and 3.44% more Telugu tokens on validation data.",
    stack: ["Python", "NLP", "Byte-pair encoding"],
  },
]

function matches(a: Project, b: Project) {
  return a.id === b.id || a.repo?.toLowerCase().replace(/\/$/, "") === b.repo
}

export default function Work() {
  const { projects, profile } = useData()
  // Older CMS snapshots can still return this retired project. Leave the editor's data intact.
  const retired = /(?:^|\/)dsa[-_ ]?365(?:[-_ ]?days)?(?:\/|$)/i
  const archive = projects.filter(
    (p) =>
      ![p.id, p.name, p.repo].some((value) => retired.test(value?.trim())) &&
      !features.some((feature) => matches(p, feature)),
  )
  return (
    <section id="work" className="wrap block-section">
      <div className="work-head">
        <h2>Selected work</h2>
        <a className="out" href={profile.github + "?tab=repositories"} target="_blank" rel="noreferrer">
          <GitHubIcon size={18} />
          All repositories <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="features">
        {features.map((feature, i) => {
          const project = { ...feature, ...projects.find((p) => matches(p, feature)) }
          return (
            <article key={feature.id}>
              {i ? <Tokens /> : <SaaradhiArt />}
              <div className="category">{i ? "AI research" : "Mobile app"}</div>
              <h3>{project.name}</h3>
              <Details project={project} />
            </article>
          )
        })}
      </div>
      {archive.length > 0 && (
        <div className="archive">
          <h3>More projects</h3>
          {archive.map((p) => (
            <details key={p.id}>
              <summary>
                <strong>{p.name}</strong>
                <span>{p.badge || p.stack.slice(0, 2).join(" · ")}</span>
                <Plus size={22} />
              </summary>
              <Details project={p} />
            </details>
          ))}
        </div>
      )}
    </section>
  )
}
