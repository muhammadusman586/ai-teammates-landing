"use client"

import * as React from "react"

export function RotatingWords({ words }: { words: string[] }) {
  const [index, setIndex] = React.useState(0)

  React.useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2400)
    return () => clearInterval(id)
  }, [words.length])

  return (
    <>
      {/* Screen readers get the whole list once instead of a word changing every 2s */}
      <span className="sr-only">{words.join(", ")}</span>
      <span
        key={index}
        aria-hidden
        className="inline-block animate-in duration-500 fade-in slide-in-from-bottom-6 motion-reduce:animate-none"
      >
        {words[index]}
      </span>
    </>
  )
}
