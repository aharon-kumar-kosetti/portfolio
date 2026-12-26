// Never hide a section while waiting for JS or an intersection callback.
export function startMotion() {
  const root = document.querySelector<HTMLElement>(".portfolio")
  if (!root || !("IntersectionObserver" in window) || !Element.prototype.animate) return
  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  const playing = new Set<Animation>()
  const ease = "cubic-bezier(.18,.8,.27,1)"
  function play(target: Element | null, frames: Keyframe[], duration: number, delay = 0) {
    if (!target || document.hidden) return
    const animation = target.animate(frames, { duration, delay, easing: ease, fill: "backwards" })
    playing.add(animation)
    animation.onfinish = animation.oncancel = () => playing.delete(animation)
  }

  // Stagger the two name lines and land the orange full stop last.
  root.querySelectorAll(".intro h1 b").forEach((line, i) => {
    play(
      line,
      [
        { translate: "-10px 20px", opacity: 0.55 },
        { translate: "0 0", opacity: 1 },
      ],
      620,
      i * 90,
    )
  })
  play(
    root.querySelector(".intro h1 span"),
    [
      { translate: "0 -42px", scale: ".45", opacity: 0 },
      { translate: "0 0", scale: "1.26 .76", opacity: 1, offset: 0.56 },
      { translate: "0 -9px", scale: ".95 1.06", offset: 0.76 },
      { translate: "0 0", scale: "1" },
    ],
    620,
    220,
  )
  play(
    root.querySelector(".intro .actions"),
    [
      { translate: "0 12px", opacity: 0.65 },
      { translate: "0 0", opacity: 1 },
    ],
    500,
    180,
  )

  const enter = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        enter.unobserve(target)
        if (target.matches(".print")) {
          play(
            target.querySelector(".photo"),
            [
              { translate: "0 22px", rotate: "-8deg", scale: ".93" },
              { translate: "0 -3px", rotate: "1deg", scale: "1.01", offset: 0.72 },
              { translate: "0 0", rotate: "0deg", scale: "1" },
            ],
            850,
          )
          const ink = target.querySelector<SVGPathElement>(".loop path")
          if (ink) {
            const length = ink.getTotalLength()
            play(
              ink,
              [
                { strokeDasharray: String(length), strokeDashoffset: String(length) },
                { strokeDasharray: String(length), strokeDashoffset: "0" },
              ],
              820,
            )
          }
          play(
            target.querySelector(".rays"),
            [{ scale: ".75", opacity: 0.3 }, { scale: "1.08" }, { scale: "1", opacity: 1 }],
            490,
            310,
          )
          play(
            target.querySelector(".sticker"),
            [
              { scale: "1.48", rotate: "-38deg", opacity: 0 },
              { scale: ".92", rotate: "4deg", opacity: 1 },
              { scale: "1", rotate: "0deg" },
            ],
            640,
            370,
          )
        } else if (target.matches(".saaradhi")) {
          play(
            target.querySelector(".phone"),
            [
              { translate: "0 23%", rotate: "9deg" },
              { translate: "0 -1%", rotate: "-1deg", offset: 0.75 },
              { translate: "0 0", rotate: "0deg" },
            ],
            870,
          )
          play(
            target.querySelector(".lang-chip"),
            [{ translate: "-35px 12px" }, { translate: "0 0" }],
            720,
          )
          play(
            target.querySelector(".audio-chip"),
            [{ translate: "35px -12px" }, { translate: "0 0" }],
            720,
          )
          pulse(target)
        } else if (target.matches(".bpe")) {
          play(
            target.querySelector(".lab"),
            [
              { translate: "0 16px", scale: ".92", rotate: "2deg" },
              { translate: "0 0", scale: "1", rotate: "0deg" },
            ],
            690,
          )
          sweep()
        } else {
          play(
            target,
            [
              { translate: "0 12px", opacity: 0.78 },
              { translate: "0 0", opacity: 1 },
            ],
            480,
          )
        }
      }
    },
    { threshold: 0.15 },
  )

  function pulse(card: Element) {
    play(
      card.querySelector(".audio-chip i"),
      [{ scale: "1 .6" }, { scale: "1 1.12" }, { scale: "1 .72" }, { scale: "1 1" }],
      700,
    )
  }
  function sweep() {
    root?.querySelectorAll(".token-row i").forEach((token, i) => {
      play(
        token,
        [
          { scale: ".62 1", opacity: 0.55 },
          { scale: "1 1", opacity: 1 },
        ],
        330,
        i * 34,
      )
    })
  }
  root
    .querySelectorAll(
      ".print,.visual,.work-head h2,.split h2,.contact h2,.timeline article,.archive summary",
    )
    .forEach((el) => enter.observe(el))
  const tokens = new MutationObserver(sweep)
  const example = root.querySelector(".lab [aria-live]")
  if (example) tokens.observe(example, { subtree: true, childList: true, characterData: true })
  const app = root.querySelector(".saaradhi")
  app?.addEventListener("pointerenter", () => pulse(app), options)
  root.addEventListener(
    "toggle",
    (event) => {
      if (event.target instanceof HTMLDetailsElement && event.target.open) {
        play(
          event.target.querySelector(".project-body"),
          [
            { translate: "0 -5px", opacity: 0.6 },
            { translate: "0 0", opacity: 1 },
          ],
          260,
        )
      }
    },
    { ...options, capture: true },
  )

  // Independent rotate preserves the original angle and hover transitions.
  // Only schedule a frame in response to mouse movement, never an idle loop.
  const print = root.querySelector<HTMLElement>(".print")
  const photo = print?.querySelector<HTMLElement>(".photo")
  let pending = 0
  let x = 0,
    y = 0
  function reset() {
    cancelAnimationFrame(pending)
    pending = 0
    photo?.style.removeProperty("rotate")
  }
  if (print && photo && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    photo.style.transition = "transform .46s " + ease + ", rotate .32s " + ease
    print.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType !== "mouse") return
        x = event.clientX
        y = event.clientY
        if (!pending)
          pending = requestAnimationFrame(() => {
            pending = 0
            const rect = print.getBoundingClientRect()
            const dx = (x - rect.left) / rect.width - 0.5
            const dy = (y - rect.top) / rect.height - 0.5
            photo.style.rotate = [-dy, dx, 0, Math.min(5, Math.hypot(dx, dy) * 9) + "deg"].join(" ")
          })
      },
      options,
    )
    print.addEventListener("pointerleave", reset, options)
    print.addEventListener("pointercancel", reset, options)
  }
  return () => {
    listeners.abort()
    reset()
    photo?.style.removeProperty("transition")
    enter.disconnect()
    tokens.disconnect()
    for (const animation of playing) animation.cancel()
  }
}
