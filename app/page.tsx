import Link from "next/link";

const features = [
  {
    icon: "🗂️",
    title: "Organized Workspace",
    description: "Keep your projects, tasks and work files organized in one place.",
  },
  {
    icon: "🔐",
    title: "Secure File Access",
    description: "Use protected file access and verification features for added security.",
  },
  {
    icon: "📊",
    title: "Data Entry Workspace",
    description: "Work with structured data, grids, documents and spreadsheets.",
  },
  {
    icon: "📁",
    title: "Multiple Projects",
    description: "Keep different projects and their files separated and easy to manage.",
  },
  {
    icon: "📝",
    title: "Work History",
    description: "Keep track of your saved work and project progress.",
  },
  {
    icon: "🛡️",
    title: "Privacy Focused",
    description: "Built with account security and controlled access in mind.",
  },
];

const steps = [
  {
    number: "01",
    title: "Create your workspace",
    description: "Sign up and access your personal Ultima Lite workspace.",
  },
  {
    number: "02",
    title: "Organize your files",
    description: "Create projects and keep your work files organized.",
  },
  {
    number: "03",
    title: "Start working",
    description: "Use your workspace to manage data entry and document tasks.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080d19] text-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400 text-lg font-black text-slate-950">
            U
          </div>
          <div>
            <div className="text-lg font-bold tracking-wide">ULTIMA</div>
            <div className="text-[10px] tracking-[0.25em] text-cyan-300">LITE WORKSPACE</div>
          </div>
        </Link>

        <nav className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-xl px-3 py-2 text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="rounded-xl bg-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Get Started
          </Link>
        </nav>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-medium text-cyan-200">
            <span className="h-2 w-2 rounded-full bg-cyan-300" />
            YOUR PERSONAL DIGITAL WORKSPACE
          </div>

          <h1 className="text-4xl font-black leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Your work.
            <br />
            <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
              Better organized.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            A smarter workspace to organize projects, manage files and handle
            data-entry and document tasks — all in one secure place.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-xl bg-cyan-400 px-7 py-4 text-center font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-300"
            >
              Create Your Workspace <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-white/15 bg-white/5 px-7 py-4 text-center font-semibold text-white transition hover:bg-white/10"
            >
              Login to Your Account
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500">
            <span>✓ Personal workspace</span>
            <span>✓ Organized projects</span>
            <span>✓ Security-focused access</span>
          </div>
        </div>

        <div className="relative mt-16 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800/80 to-slate-950 p-4 shadow-2xl shadow-black/30 sm:mt-20 sm:p-7">
          <div className="rounded-2xl border border-white/10 bg-[#0b1323] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <div className="text-sm font-semibold">Workspace Overview</div>
                <div className="mt-1 text-xs text-slate-500">Your work, in one place</div>
              </div>
              <div className="rounded-lg border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-200">
                Workspace
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["📁", "Projects"],
                ["📄", "Work Files"],
                ["📊", "Data Entry"],
              ].map(([icon, label]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
                  <div className="text-2xl">{icon}</div>
                  <div className="mt-3 text-sm font-semibold">{label}</div>
                  <div className="mt-1 text-xs text-slate-500">Manage your work</div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-300">Your workspace</span>
                <span className="text-cyan-300">Organized</span>
              </div>
              <div className="mt-2 text-[11px] text-slate-500">A simple place to manage your daily work</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[0.02] px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-bold tracking-[0.25em] text-cyan-300">WHAT YOU GET</div>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Everything in its place</h2>
            <p className="mt-4 leading-7 text-slate-400">
              Useful tools to help you manage your own projects and everyday work.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-[#0d1525] p-6 transition hover:-translate-y-1 hover:border-cyan-300/30"
              >
                <div className="text-3xl">{feature.icon}</div>
                <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="text-center">
          <div className="text-xs font-bold tracking-[0.25em] text-cyan-300">HOW IT WORKS</div>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">Get started in three steps</h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="relative border-l border-cyan-300/30 pl-6">
              <div className="text-sm font-black tracking-widest text-cyan-300">{step.number}</div>
              <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/10 to-blue-500/5 px-6 py-12 text-center sm:px-12">
          <h2 className="text-3xl font-black sm:text-4xl">Make your work more organized.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Create your Ultima Lite account and bring your projects, files and work together.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-xl bg-cyan-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Get Started Now <span className="ml-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-7 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Ultima Lite. A workspace built to organize your work.
      </footer>
    </main>
  );
}
