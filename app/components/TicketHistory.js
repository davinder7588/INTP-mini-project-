"use client";

import { useEffect, useState } from "react";

const urgencyStyles = {
  High: "bg-red-50 text-red-700 ring-red-100",
  Medium: "bg-amber-50 text-amber-700 ring-amber-100",
  Low: "bg-emerald-50 text-emerald-700 ring-emerald-100",
};

const sentimentStyles = {
  positive: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  neutral: "bg-slate-100 text-slate-700 ring-slate-200",
  negative: "bg-red-50 text-red-700 ring-red-100",
  mixed: "bg-amber-50 text-amber-700 ring-amber-100",
};

export default function TicketHistory() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/tickets", { cache: "no-store" });
      const data = await response.json();
      setTickets(data.tickets || []);
    } catch {
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();

    const refresh = () => loadTickets();
    window.addEventListener("ticket-created", refresh);

    return () => window.removeEventListener("ticket-created", refresh);
  }, []);

  return (
    <section className="rounded-3xl border border-white/80 bg-white p-6 shadow-sm shadow-teal-950/5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-100 text-xl font-black text-slate-700">
            #
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-950">Saved Ticket History</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Shows stored tickets and AI results for support staff review.
            </p>
          </div>
        </div>
        <button
          onClick={loadTickets}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-200 hover:bg-teal-50 hover:text-teal-800"
        >
          Refresh
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full bg-teal-50 px-3 py-1.5 text-teal-800">All tickets</span>
        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-600">Urgent</span>
        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-600">Negative sentiment</span>
      </div>

      <div className="mt-5 space-y-4">
        {loading && (
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5 text-sm text-slate-600">
            Loading tickets...
          </div>
        )}

        {!loading && tickets.length === 0 && (
          <div className="rounded-2xl border border-dashed border-teal-200 bg-teal-50/50 p-8 text-center">
            <p className="text-sm font-semibold text-slate-700">No tickets saved yet.</p>
            <p className="mt-1 text-xs text-slate-500">
              Submitted tickets will appear here with AI sentiment, urgency, and draft responses.
            </p>
          </div>
        )}

        {tickets.map((ticket) => (
          <article
            key={ticket.id}
            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm shadow-slate-900/5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-950">{ticket.category}</h3>
                <p className="text-sm text-slate-500">
                  {ticket.name} - {ticket.email}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ring-1 ${
                  urgencyStyles[ticket.urgency] || "bg-slate-100 text-slate-700 ring-slate-200"
                }`}
              >
                {ticket.urgency}
              </span>
            </div>

            <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-700">
              {ticket.message}
            </p>

            <div className="mt-3 rounded-2xl border border-teal-100 bg-teal-50/60 p-3 text-sm leading-6 text-slate-700">
              <div className="mb-3 flex flex-wrap gap-2 text-xs font-bold">
                <span
                  className={`rounded-full px-3 py-1 ring-1 ${
                    sentimentStyles[ticket.sentiment?.toLowerCase()] ||
                    "bg-slate-100 text-slate-700 ring-slate-200"
                  }`}
                >
                  Sentiment: {ticket.sentiment}
                </span>
                <span className="rounded-full bg-white px-3 py-1 text-teal-800 ring-1 ring-teal-100">
                  AI reviewed
                </span>
              </div>
              <p><strong>Key Phrases:</strong> {ticket.keyPhrases?.join(", ") || "None"}</p>
              <p><strong>Entities:</strong> {ticket.entities?.join(", ") || "None"}</p>
              <p className="mt-2"><strong>Draft Response:</strong> {ticket.suggestedResponse}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
