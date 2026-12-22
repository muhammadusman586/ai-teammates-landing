"use client"

import * as React from "react"

const STEP_MS = 1600
const HOLD_STEPS = 3 // how long the finished conversation stays up before replaying

// Plays chat messages in one by one, then loops. Hidden messages keep their
// space (invisible, not removed) so the card never changes height.
export function ChatSequence({ children }: { children: React.ReactNode[] }) {
  const [shown, setShown] = React.useState(1)
  const total = children.length

  React.useEffect(() => {
    const id = setInterval(
      () => setShown((n) => (n >= total + HOLD_STEPS ? 1 : n + 1)),
      STEP_MS
    )
    return () => clearInterval(id)
  }, [total])

  return children.map((child, i) => {
    const visible = i < shown
    const next = i === shown
    return (
      <div key={i} className="relative flex flex-col">
        <div
          className={
            visible
              ? "flex animate-in flex-col duration-500 fade-in slide-in-from-bottom-2 motion-reduce:animate-none"
              : "invisible flex flex-col motion-reduce:visible"
          }
        >
          {child}
        </div>
        {next && <TypingDots />}
      </div>
    )
  })
}

function TypingDots() {
  return (
    <span className="absolute top-0 left-0 flex gap-1 rounded-full border bg-background px-3 py-2.5 motion-reduce:hidden">
      {[0, 150, 300].map((delay) => (
        <span
          key={delay}
          className="size-1.5 animate-bounce rounded-full bg-muted-foreground/60"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </span>
  )
}
