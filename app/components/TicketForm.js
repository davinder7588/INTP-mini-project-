"use client";

import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  category: "Order Issue",
  message: "",
};

export default function TicketForm() {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitTicket = async (event) => {
    event.preventDefault();
    setError("");
    setResult(null);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in name, email, and message.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setResult(data.ticket);
      setForm(initialForm);

      // Refresh page section after saving ticket
      window.dispatchEvent(new Event("ticket-created"));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-teal-600 focus:ring-4 focus:ring-teal-100";

  return (
    <section className="rounded-3xl border border-white/80 bg-white p-6 shadow-sm shadow-teal-950/5">
      <div className="flex items-start gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-50 text-xl text-teal-800">
          +
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-950">Submit Support Ticket</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Use sample data only. Do not enter real private customer information.
          </p>
        </div>
      </div>

      <form onSubmit={submitTicket} className="mt-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700">Customer Name</label>
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            className={fieldClass}
            placeholder="Example: John Smith"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700">Customer Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            className={fieldClass}
            placeholder="example@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={updateField}
            className={fieldClass}
          >
            <option>Order Issue</option>
            <option>Account Help</option>
            <option>Billing</option>
            <option>Technical Problem</option>
            <option>General Question</option>
          </select>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <label className="block text-sm font-semibold text-slate-700">Support Message</label>
            <span className="text-xs font-medium text-slate-400">{form.message.length} characters</span>
          </div>
          <textarea
            name="message"
            value={form.message}
            onChange={updateField}
            rows="5"
            className={fieldClass}
            placeholder="Example: My order is very late and nobody has replied to my email."
          />
        </div>

        {error && (
          <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-teal-700 px-4 py-3 font-semibold text-white shadow-sm shadow-teal-900/20 transition hover:bg-teal-800 focus:outline-none focus:ring-4 focus:ring-teal-200 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Analyzing..." : "Analyze and Save Ticket"}
        </button>

        <p className="rounded-xl bg-slate-50 px-3 py-2 text-xs leading-5 text-slate-500">
          SupportFlow AI stores the ticket result for staff review. Keep this demo data sample-only.
        </p>
      </form>

      {result && (
        <div className="mt-6 rounded-2xl border border-teal-100 bg-teal-50 p-4">
          <h3 className="font-bold text-slate-950">AI Analysis Result</h3>
          <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-white px-3 py-1 text-teal-800">Sentiment: {result.sentiment}</span>
            <span className="rounded-full bg-white px-3 py-1 text-amber-800">Urgency: {result.urgency}</span>
          </div>
          <div className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
            <p><strong>Key Phrases:</strong> {result.keyPhrases?.join(", ") || "None"}</p>
            <p><strong>Entities:</strong> {result.entities?.join(", ") || "None"}</p>
            <p><strong>Suggested Response:</strong> {result.suggestedResponse}</p>
          </div>
        </div>
      )}
    </section>
  );
}
