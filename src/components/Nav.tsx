import Wave from "./Wave"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useData } from "../context/useData"

export default function Nav() {
  const { nav, profile } = useData()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const sections = nav.map(({ href }) => document.querySelector(href))
    const track = () => {
      const index = sections.findLastIndex(
        (section) => section && section.getBoundingClientRect().top <= innerHeight * 0.35,
      )
      setActive(
        scrollY + innerHeight >= document.body.scrollHeight - 2 ? "#contact" : (nav[index]?.href ?? ""),
      )
    }
    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        track()
      })
    }
    track()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [nav])
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <nav aria-label="Main" className="wrap">
        <a
          href="#top"
          className="monogram"
          aria-label={"AK. " + profile.name + " home"}
          onClick={() => setOpen(false)}
        >
          AK<span>.</span>
        </a>
        <button
          ref={toggle}
          className="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <ul id="sections" className={open ? "opened" : ""}>
          {nav.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                aria-current={active === href ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={profile.resume}
          className="resume"
          target="_blank"
          rel="noreferrer"
          onClick={() => setOpen(false)}
        >
          <Wave>
            Résumé <ArrowUpRight size={17} />
          </Wave>
        </a>
      </nav>
    </header>
  )
}
