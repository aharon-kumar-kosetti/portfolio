import type { ReactNode } from "react"

// A second face lets the text and icon change ink exactly at the moving edge.
// Only the original label is announced and the link keeps its native hit area.
export default function Wave({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <span className="wave" aria-hidden="true">
        <span>{children}</span>
      </span>
    </>
  )
}
