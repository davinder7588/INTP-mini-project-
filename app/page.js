import TicketForm from "./components/TicketForm";
import TicketHistory from "./components/TicketHistory";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 rounded-2xl bg-white p-8 shadow-sm border border-slate-200">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
            INTP302 Cloud + AI Prototype
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Smart Support Ticket Triage and Response Assistant
          </h1>
          <p className="mt-3 max-w-3xl text-slate-600">
            Submit a support ticket and let Azure AI Language analyze the message for sentiment,
            key phrases, entities, and urgency. The result is saved for review by support staff.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <TicketForm />
          <TicketHistory />
        </div>
      </section>
    </main>
  );
}
