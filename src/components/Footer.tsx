import { ArrowUp } from "lucide-react"
import { useData } from "../context/useData"
export default function Footer() {
  const { profile } = useData()
  return (
    <footer className="wrap foot">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#top" className="out">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  )
}
