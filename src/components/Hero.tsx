import Wave from "./Wave"
import { ArrowDown, Mail, MapPin } from "lucide-react"
import { useData } from "../context/useData"
import { GitHubIcon, LinkedInIcon } from "./social-icons"

function Sticker() {
  const edge = Array.from({ length: 48 }, (_, i) => {
    const r = i % 2 ? 52 : 59
    const angle = (i * Math.PI) / 24
    return [60 + r * Math.cos(angle), 60 + r * Math.sin(angle)].join(",")
  }).join(" ")
  return (
    <svg viewBox="0 0 120 120" className="sticker" aria-hidden="true">
      <polygon
        points={edge}
        fill="var(--orange)"
        stroke="var(--orange)"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path id="ring" fill="none" d="M 20,60 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
      <text fontSize="10.4" fontWeight="850" letterSpacing="1.2" fill="#161510">
        <textPath href="#ring" textLength="250">
          {" "}
          FULL STACK • AI • CONTENT CREATOR •{" "}
        </textPath>
      </text>
      <path
        d="m43 50 -12 10 12 10 m34 -20 12 10 -12 10 m-10 -30 -14 40"
        fill="none"
        stroke="#171611"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Hero() {
  const { profile } = useData()
  const parts = profile.name.trim().split(/\s+/)
  const location = profile.location.split(",").map((s: string) => s.trim())
  const letters = (word: string) => Array.from(word).map((letter, i) => <i key={i}>{letter}</i>)
  return (
    <section className="wrap hero" aria-labelledby="name">
      <div className="intro">
        <p className="availability">
          <i />
          Open to SDE &amp; AI internships
        </p>
        <h1 id="name" aria-label={profile.name}>
          <b>{letters(parts[0])}</b>
          <br />
          <b>{parts.length > 1 && letters(parts.at(-1)!)}</b>
          <span>.</span>
        </h1>
        <p className="lede">
          I build <strong>full-stack apps</strong>, experiment with <strong>AI agents</strong>, and make
          videos about what I learn.
        </p>
        <div className="actions">
          <a href="#work" className="primary">
            <Wave>
              View my work <ArrowDown size={18} />
            </Wave>
          </a>
          <div className="socials">
            <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <Wave>
                <GitHubIcon size={22} />
              </Wave>
            </a>
            <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <Wave>
                <LinkedInIcon size={21} />
              </Wave>
            </a>
            <a href={"mailto:" + profile.email} aria-label="Email Aharon">
              <Wave>
                <Mail size={24} />
              </Wave>
            </a>
          </div>
        </div>
      </div>
      <figure className="print">
        <div className="photo">
          <img src="/portrait.webp" alt={profile.name} fetchPriority="high" width="1730" height="909" />
          <figcaption>
            <MapPin size={20} />
            {[...new Set([location[0], location.at(-1)])].join(", ")}
          </figcaption>
        </div>
        <svg
          aria-hidden="true"
          className="rays"
          viewBox="0 0 78 76"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        >
          <path d="M8 36Q15 9 19 5 M27 47Q43 24 58 16 M37 66Q54 58 73 57" />
        </svg>
        <svg
          aria-hidden="true"
          className="loop"
          viewBox="0 0 185 114"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 109C45 107 113 60 87 36C60 12 33 95 114 61Q143 49 170 14M140 20Q156 19 174 8L171 41" />
        </svg>
        <Sticker />
      </figure>
    </section>
  )
}
