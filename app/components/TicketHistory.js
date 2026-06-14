"use client";

import { useEffect, useState } from "react";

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
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Saved Ticket History</h2>
          <p className="mt-1 text-sm text-slate-600">
            Shows stored tickets and AI results for support staff review.
          </p>
        </div>
        <button
          onClick={loadTickets}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Refresh
        </button>
      </div>

      <div className="mt-5 space-y-4">
        {loading && <p className="text-sm text-slate-600">Loading tickets...</p>}

        {!loading && tickets.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500">
            No tickets saved yet.
          </div>
        )}

        {tickets.map((ticket) => (
          <article key={ticket.id} className="rounded-xl border border-slate-200 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900">{ticket.category}</h3>
                <p className="text-sm text-slate-500">
                  {ticket.name} • {ticket.email}
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                {ticket.urgency}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-700">{ticket.message}</p>

            <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
              <p><strong>Sentiment:</strong> {ticket.sentiment}</p>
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
