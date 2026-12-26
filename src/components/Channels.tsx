import { ArrowUpRight } from "lucide-react"
import { useEffect, useState } from "react"
import { useData } from "../context/useData"
import { fetchSocialStats, type SocialStats } from "../lib/stats"
import { GitHubIcon, InstagramIcon, LinkedInIcon, YouTubeIcon, LeetCodeIcon } from "./social-icons"

// Instagram confirmed by the owner and total views verified on the YouTube About page.
// Always prefer a valid response from the platform over the dated snapshot.
const snapshot = {
  date: "2026-12-26",
  label: "26 Dec 2026",
  instagramFollowers: 665,
  youtubeViews: 2865,
}

function useLiveStats(): SocialStats {
  const [stats, setStats] = useState<SocialStats>({
    githubFollowers: null,
    instagramFollowers: null,
    youtubeViews: null,
  })

  useEffect(() => {
    let alive = true

    const load = async () => {
      const latest = await fetchSocialStats()
      if (!alive) return
      setStats(latest ?? { githubFollowers: null, instagramFollowers: null, youtubeViews: null })
    }

    load()
    const id = setInterval(load, 5 * 60 * 1000)
    return () => {
      alive = false
      clearInterval(id)
    }
  }, [])

  return stats
}

export default function Channels() {
  const { profile } = useData()
  const stats = useLiveStats()
  const channels = [
    {
      name: "GitHub",
      href: profile.github,
      Icon: GitHubIcon,
      count: stats.githubFollowers,
      unit: "followers",
    },
    { name: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
    { name: "LeetCode", href: profile.leetcode, Icon: LeetCodeIcon },
    {
      name: "Instagram",
      href: profile.instagram,
      Icon: InstagramIcon,
      count: stats.instagramFollowers,
      fallback: snapshot.instagramFollowers,
      unit: "followers",
    },
    {
      name: "YouTube",
      href: profile.youtube,
      Icon: YouTubeIcon,
      count: stats.youtubeViews,
      fallback: snapshot.youtubeViews,
      unit: "views",
    },
  ]
  return (
    <section id="channels" className="wrap channels" aria-label="Social channels">
      {channels.map(({ name, href, Icon, count, fallback, unit }) => (
        <a key={name} href={href} target="_blank" rel="noreferrer">
          <span>
            <Icon size={19} />
            {name} <ArrowUpRight size={15} />
          </span>
          {(count ?? fallback) != null && (
            <small title={count == null ? "Snapshot from " + snapshot.label : "From the platform API"}>
              {(count ?? fallback)?.toLocaleString()} {unit}
              {count == null && <time dateTime={snapshot.date}>{snapshot.label}</time>}
            </small>
          )}
        </a>
      ))}
    </section>
  )
}
