import Wave from "./Wave"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { useEffect, useState } from "react"
import { useData } from "../context/useData"
export default function Contact() {
  const { profile } = useData()
  const [message, setMessage] = useState("")
  useEffect(() => {
    if (!message) return
    const id = setTimeout(() => setMessage(""), 3000)
    return () => clearTimeout(id)
  }, [message])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setMessage("Email copied")
    } catch {
      setMessage("Select the email address to copy it manually.")
    }
  }
  return (
    <section id="contact" className="wrap block-section contact">
      <p className="availability">
        <i />
        Open to SDE &amp; AI internships
      </p>
      <h2>
        Get in touch<span>.</span>
      </h2>
      <div>
        <a href={"mailto:" + profile.email}>
          {profile.email} <ArrowUpRight />
        </a>
        <button aria-label="Copy email address" onClick={copy}>
          <Wave>{message === "Email copied" ? <Check size={20} /> : <Copy size={20} />}</Wave>
        </button>
      </div>
      <p role="status">{message}</p>
    </section>
  )
}
