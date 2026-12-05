import Link from 'next/link'
import { ArrowRight, Check, ClipboardList, FileText, Hammer, Package, Sparkles } from 'lucide-react'

const features = [
  {
    icon: FileText,
    title: 'AI work reports',
    text: 'Turn a few notes or a voice recording into a clear, professional report.',
  },
  {
    icon: Package,
    title: 'Materials list',
    text: 'Extract quantities and units automatically, then review before saving.',
  },
  {
    icon: ClipboardList,
    title: 'Quotes that look right',
    text: 'Build structured quotes with labor, materials and VAT included.',
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-700 text-white"><Hammer size={18} /></span>
          WorkPilot AI
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden text-sm font-semibold text-slate-600 sm:block">Log in</Link>
          <Link href="/signup" className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-700/20">
            Start for free
          </Link>
        </div>
      </nav>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.05fr_.95fr] md:pb-28 md:pt-24">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
            <Sparkles size={15} /> Built for contractors
          </div>
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 md:text-6xl">
            Finish the work.<br /><span className="text-blue-700">Skip the paperwork.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            WorkPilot turns your notes and voice recordings into polished work reports, material lists and quotes in minutes.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 font-semibold text-white shadow-xl shadow-blue-700/20">
              Create your first report <ArrowRight size={18} />
            </Link>
            <Link href="#features" className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700">See features</Link>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            {['No credit card', 'English & Swedish', 'PDF-ready reports'].map((item) => (
              <span key={item} className="flex items-center gap-2"><Check size={15} className="text-green-600" />{item}</span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 -z-10 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="rounded-[28px] border border-slate-200 bg-white p-3 shadow-2xl shadow-slate-300/50">
            <div className="rounded-[20px] bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div><p className="text-xs text-slate-400">Today · 18 June</p><p className="mt-1 font-semibold">Kitchen renovation</p></div>
                <span className="rounded-full bg-green-400/15 px-3 py-1 text-xs text-green-300">Finalized</span>
              </div>
              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-white/7 p-4"><p className="text-xs text-slate-400">Completed work</p><p className="mt-2 text-sm leading-6">Installed base cabinets and connected the kitchen sink. Adjusted door alignment.</p></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-white/7 p-4"><p className="text-xs text-slate-400">Materials</p><p className="mt-2 text-xl font-bold">12 items</p></div>
                  <div className="rounded-xl bg-white/7 p-4"><p className="text-xs text-slate-400">Hours</p><p className="mt-2 text-xl font-bold">6.5 h</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">Everything you need</p>
          <h2 class="mt-3 text-3xl font-bold text-slate-950">Less admin. More time on-site.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-slate-200 p-6">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={21} /></div>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-6 py-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between text-sm text-slate-500">
          <span>© {new Date().getFullYear()} WorkPilot AI</span>
          <Link href="/login">Log in</Link>
        </div>
      </footer>
    </main>
  )
}
