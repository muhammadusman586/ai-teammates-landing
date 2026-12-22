"use client"

import * as React from "react"

import { ChatAvatar } from "@/components/chat-avatar"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const TEAM = [
  {
    id: "ada",
    name: "Ada",
    job: "Project planner",
    instructions:
      "Turn every goal into short steps. Put the riskiest one first and ask before you assume.",
  },
  {
    id: "rex",
    name: "Rex",
    job: "Software engineer",
    instructions:
      "Write small scripts and test them before you reply. Explain each one in two sentences.",
  },
  {
    id: "mia",
    name: "Mia",
    job: "Data analyst",
    instructions:
      "Work in Python. Show the main number first, then how you got it, and flag anything that looks off.",
  },
  {
    id: "juno",
    name: "Juno",
    job: "Writing editor",
    instructions:
      "Tighten wording and fix grammar while keeping my voice. Explain big changes in one line each.",
  },
  {
    id: "otto",
    name: "Otto",
    job: "Code reviewer",
    instructions:
      "Point out bugs, security issues, and unclear code first. Suggest concrete fixes and skip style nitpicks.",
  },
  {
    id: "lena",
    name: "Lena",
    job: "Tutor",
    instructions:
      "Explain step by step with simple examples. Ask a quick question to check I understood before moving on.",
  },
]

export function TeamGallery({ signUpUrl }: { signUpUrl: string }) {
  const [selected, setSelected] = React.useState(0)
  const mate = TEAM[selected]

  return (
    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-[1fr_18rem] md:items-center md:gap-12">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TEAM.map((m, i) => (
          <button
            key={m.name}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className={cn(
              "flex flex-col items-center gap-2 rounded-3xl border bg-card p-4 text-center transition-all outline-none hover:-translate-y-0.5 hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:hover:translate-y-0",
              i === selected && "border-primary ring-1 ring-primary"
            )}
          >
            <ChatAvatar seed={m.name} className="size-12" />
            <span className="text-sm font-medium">{m.name}</span>
            <span className="text-xs text-muted-foreground">{m.job}</span>
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="flex flex-col gap-3 rounded-[2rem] border bg-card p-5 text-sm shadow-xl shadow-black/5"
      >
        <div
          key={mate.name}
          className="flex animate-in flex-col gap-3 duration-300 fade-in motion-reduce:animate-none"
        >
          <div className="flex items-center gap-3">
            <ChatAvatar seed={mate.name} animated className="size-11" />
            <div>
              <div className="font-medium">{mate.name}</div>
              <div className="text-xs text-muted-foreground">{mate.job}</div>
            </div>
          </div>
          <div className="rounded-xl bg-muted px-3 py-2">
            <div className="text-[0.7rem] text-muted-foreground">
              Instructions
            </div>
            <p className="leading-relaxed">{mate.instructions}</p>
          </div>
        </div>
        <a
          href={`${signUpUrl}?hire=${mate.id}`}
          className={cn(buttonVariants(), "h-10 rounded-full")}
        >
          Hire {mate.name}
        </a>
      </div>
    </div>
  )
}
