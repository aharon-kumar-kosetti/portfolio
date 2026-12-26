import { useData } from "../context/useData"
import { ArrowUpRight } from "lucide-react"

export default function About() {
  const { profile } = useData()
  return (
    <section id="about" className="wrap split block-section">
      <h2>About me</h2>
      <div className="bio">
        <p>
          I’m {profile.name}, a Computer Science &amp; Design student at SRKR Engineering College in
          Bhimavaram.
        </p>
        <p>
          At Pynyx, I work on web apps from the interface down to the API and database. I also help build
          AI features and test how they behave.
        </p>
        <p>
          I like switching between two kinds of work. At a hackathon, I’m trying to get a prototype into
          someone’s hands by the deadline. In a research experiment, I slow down, change one thing and
          measure the difference.
        </p>
        <p>
          I share what I learn on{" "}
          <a className="story-link" href={profile.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>{" "}
          and{" "}
          <a className="story-link" href={profile.youtube} target="_blank" rel="noreferrer">
            YouTube
          </a>
          . My long-term goal is to work independently as an AI engineer, from the first experiment to
          the finished product.
        </p>
        <a href={profile.resume} className="out" target="_blank" rel="noreferrer">
          View résumé <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  )
}
