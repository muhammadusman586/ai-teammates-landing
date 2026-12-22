import { ArrowDown, Check, Lock, Monitor, Terminal } from "lucide-react"

import { ChatAvatar } from "@/components/chat-avatar"
import { ChatSequence } from "@/components/chat-sequence"
import { RotatingWords } from "@/components/rotating-words"
import { TeamGallery } from "@/components/team-gallery"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

// The ai-teammates app (Clerk sign-in/up live there); set this in production
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"

const pill = "h-11 rounded-full px-6 text-[0.95rem]"

export default function Page() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <ChatAvatar seed="ai-teammates" className="size-7" />
          ai-teammates
        </a>
        <a
          href={`${APP_URL}/sign-in`}
          className={cn(
            buttonVariants({ variant: "secondary" }),
            "h-9 rounded-full px-4"
          )}
        >
          Sign in
        </a>
      </header>

      <main>
        <Hero />

        <div id="features">
          <Feature
            band
            title="Hire a teammate in seconds"
            body="Give them a name, a job and a few instructions. Each teammate gets its own face and remembers how you want the work done."
          >
            <HireCard />
          </Feature>

          <Feature
            flip
            title="Every teammate gets its own computer in the cloud"
            body="A private Linux desktop with a terminal, files and a browser. Your teammate runs commands, reads and writes files, clicks and types, and shows you screenshots of what it did."
          >
            <ComputerCard />
          </Feature>

          <Feature
            band
            title="Put the whole team in one group chat"
            body="Ask a question and the right teammate answers. If someone else fits the job better, they hand it off, just like a real team."
          >
            <GroupChatCard />
          </Feature>

          <Feature
            flip
            title="Your team, your workspace"
            body="Sign in and your teammates are yours alone. Every computer is isolated, belongs to one teammate, and is deleted when you let them go."
          >
            <PrivacyCard />
          </Feature>
        </div>

        <section className="bg-muted px-4 py-20 sm:px-6 md:py-28">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Meet the team you could hire
            </h2>
            <p className="mt-4 text-muted-foreground">
              A teammate is a name, a job and a few instructions. Pick one to
              see how you might brief them.
            </p>
          </div>
          <TeamGallery signUpUrl={`${APP_URL}/sign-up`} />
        </section>

        <section className="px-4 py-28 text-center sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to meet your team?
          </h2>
          <div className="mx-auto mt-8 flex max-w-xs flex-col gap-3">
            <a
              href={`${APP_URL}/sign-up`}
              className={cn(buttonVariants(), pill)}
            >
              Hire your first teammate
            </a>
            <a
              href={`${APP_URL}/sign-in`}
              className={cn(buttonVariants({ variant: "secondary" }), pill)}
            >
              Sign in
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-xs text-muted-foreground sm:flex-row sm:px-6">
        <span>© {new Date().getFullYear()} ai-teammates</span>
        <span>AI teammates with their own computers</span>
      </footer>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-3.75rem)] flex-col items-center justify-center px-4 pb-24 text-center sm:px-6">
      <ChatAvatar seed="Ada" animated className="size-20" />
      <h1 className="mt-8 text-[2.2rem] leading-[1.08] font-semibold tracking-tight sm:text-6xl md:text-7xl">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3">
          Teammates
          {/* Faces, comma and "AI that" wrap as one unit so the comma never starts a line */}
          <span className="inline-flex items-center whitespace-nowrap">
            <span className="mr-1 inline-flex -space-x-3" aria-hidden>
              {["Rex", "Mia", "Juno"].map((seed) => (
                <ChatAvatar
                  key={seed}
                  seed={seed}
                  className="size-10 ring-4 ring-background sm:size-14"
                />
              ))}
            </span>
            , AI that
          </span>
        </span>
        <span className="block min-h-[1.15em] sm:h-[1.15em] sm:overflow-hidden">
          <RotatingWords
            words={[
              "writes your code",
              "researches for you",
              "browses the web",
              "runs your scripts",
              "works as a team",
            ]}
          />
        </span>
      </h1>
      <p className="mt-6 max-w-md text-balance text-muted-foreground">
        Hire AI teammates that each have their own computer. Chat one-on-one, or
        put them in a group and let them hand work to each other.
      </p>
      <div className="mt-8 flex w-full max-w-sm flex-col gap-3">
        <a href={`${APP_URL}/sign-up`} className={cn(buttonVariants(), pill)}>
          Hire your first teammate
        </a>
      </div>
      <a
        href="#features"
        className={cn(
          buttonVariants({ variant: "outline" }),
          "absolute bottom-8 h-10 gap-2 rounded-full bg-card px-4 shadow-sm"
        )}
      >
        Learn more <ArrowDown />
      </a>
    </section>
  )
}

function Feature({
  title,
  body,
  children,
  flip = false,
  band = false,
}: {
  title: string
  body: string
  children: React.ReactNode
  flip?: boolean
  band?: boolean
}) {
  return (
    <section className={cn("px-4 py-20 sm:px-6 md:py-28", band && "bg-muted")}>
      <div
        className={cn(
          "mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-20",
          flip && "md:[&>*:first-child]:order-2"
        )}
      >
        <div className="flex justify-center">{children}</div>
        <div>
          <h2 className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
            {body}
          </p>
        </div>
      </div>
    </section>
  )
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="flex w-full max-w-72 flex-col gap-3 rounded-[2rem] border bg-card p-4 text-left text-xs shadow-xl shadow-black/5"
    >
      {children}
    </div>
  )
}

function ChatHeader({
  seed,
  name,
  status,
}: {
  seed: string
  name: string
  status: string
}) {
  return (
    <div className="flex flex-col items-center gap-1 pb-1">
      <ChatAvatar seed={seed} className="size-9" />
      <span className="font-medium">{name}</span>
      <span className="rounded-full bg-muted px-2 py-0.5 text-[0.65rem] text-muted-foreground">
        {status}
      </span>
    </div>
  )
}

function BotSays({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-[85%] rounded-2xl border bg-background px-3 py-2">
      {children}
    </p>
  )
}

function YouSay({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-[80%] self-end rounded-2xl bg-primary/10 px-3 py-2 text-foreground">
      {children}
    </p>
  )
}

function HireCard() {
  return (
    <Phone>
      <ChatHeader seed="Ada" name="New teammate" status="Hiring…" />
      {[
        ["Name", "Ada"],
        ["Job", "Market research analyst"],
        [
          "Instructions",
          "Cite every source. Summaries under 200 words, tables when comparing.",
        ],
      ].map(([label, value]) => (
        <div key={label} className="rounded-xl bg-muted px-3 py-2">
          <div className="text-[0.65rem] text-muted-foreground">{label}</div>
          <div>{value}</div>
        </div>
      ))}
      <div className="rounded-full bg-primary py-2 text-center font-medium text-primary-foreground">
        Hire Ada
      </div>
    </Phone>
  )
}

function ComputerCard() {
  return (
    <Phone>
      <ChatHeader seed="Rex" name="Rex" status="Using the computer…" />
      <ChatSequence>
        <YouSay>Can you check why the tests fail?</YouSay>
        <div className="rounded-2xl border bg-background p-3">
          <div className="mb-2 flex items-center gap-2 text-muted-foreground">
            <Terminal className="size-3.5" /> Terminal
          </div>
          <pre className="overflow-hidden rounded-lg bg-neutral-900 p-2 font-mono text-[0.65rem] leading-relaxed text-neutral-100">
            {"$ npm test\n✗ 1 failed, 41 passed\n$ npm test\n✓ 42 passed"}
          </pre>
          <div className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-muted py-1.5">
            <Monitor className="size-3.5" /> View screen
          </div>
        </div>
        <BotSays>
          Fixed it. A date in the test was hard-coded to last year. All 42 tests
          pass now.
        </BotSays>
      </ChatSequence>
    </Phone>
  )
}

function GroupChatCard() {
  return (
    <Phone>
      <ChatHeader seed="team" name="Launch crew" status="Ada, Rex, Mia" />
      <ChatSequence>
        <YouSay>The signup page is throwing a 500. Can someone look?</YouSay>
        <div className="flex items-start gap-2">
          <ChatAvatar seed="Ada" className="size-6" />
          <span className="rounded-full bg-primary/10 px-3 py-1.5 text-[0.7rem]">
            Handed off to <b>Rex</b>: he owns the codebase
          </span>
        </div>
        <div className="flex items-start gap-2">
          <ChatAvatar seed="Rex" className="size-6" />
          <BotSays>
            On it. The env var for the database was missing on the server. Added
            it and redeployed.
          </BotSays>
        </div>
      </ChatSequence>
    </Phone>
  )
}

function PrivacyCard() {
  return (
    <Phone>
      <div className="flex flex-col items-center gap-2 py-2">
        <span className="grid size-11 place-items-center rounded-2xl border bg-background">
          <Lock className="size-5" />
        </span>
        <span className="font-medium">Your workspace</span>
      </div>
      {[
        "One isolated computer per teammate",
        "Only you can see your team and chats",
        "Let a teammate go and its computer goes too",
      ].map((item) => (
        <div
          key={item}
          className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2.5"
        >
          <Check className="size-3.5 text-primary" /> {item}
        </div>
      ))}
    </Phone>
  )
}
