import TicketForm from "./components/TicketForm";
import TicketHistory from "./components/TicketHistory";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eef6f4] text-slate-950">
      <section className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
        <nav className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/80 bg-white/85 px-5 py-3 shadow-sm shadow-teal-950/5 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-700 text-lg font-black text-white shadow-sm">
              S
            </div>
            <div>
              <p className="text-sm font-bold text-slate-950">SupportFlow AI</p>
              <p className="text-xs font-medium text-slate-500">Ticket intelligence workspace</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <span className="rounded-full bg-teal-50 px-3 py-1.5 text-teal-800">Dashboard</span>
            <span className="hidden rounded-full px-3 py-1.5 hover:bg-slate-100 sm:inline">Tickets</span>
            <span className="hidden rounded-full px-3 py-1.5 hover:bg-slate-100 sm:inline">Analytics</span>
          </div>
        </nav>

        <div className="mb-6 overflow-hidden rounded-3xl border border-white/80 bg-white shadow-sm shadow-teal-950/5">
          <div className="border-b border-teal-100 bg-gradient-to-r from-teal-800 via-teal-700 to-slate-900 px-7 py-7 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-100">
              SupportFlow AI
            </p>
            <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight sm:text-4xl">
              Smart Support Ticket Triage and Response Assistant
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-teal-50 sm:text-base">
              Submit a support ticket and let Azure AI Language analyze sentiment, key phrases,
              entities, and urgency. The result is saved for support staff review.
            </p>
          </div>

          <div className="grid gap-3 px-7 py-4 text-sm sm:grid-cols-3">
            <div className="rounded-2xl bg-teal-50 px-4 py-3 text-teal-950">
              <p className="font-semibold">AI triage</p>
              <p className="text-xs text-teal-700">Sentiment and urgency detection</p>
            </div>
            <div className="rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-950">
              <p className="font-semibold">Staff ready</p>
              <p className="text-xs text-emerald-700">Saved history for review</p>
            </div>
            <div className="rounded-2xl bg-amber-50 px-4 py-3 text-amber-950">
              <p className="font-semibold">Privacy aware</p>
              <p className="text-xs text-amber-700">Use sample customer data only</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <TicketForm />
          <TicketHistory />
        </div>
      </section>
    </main>
  );
}
