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

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Submit Support Ticket</h2>
      <p className="mt-1 text-sm text-slate-600">
        Use sample data only. Do not enter real private customer information.
      </p>

      <form onSubmit={submitTicket} className="mt-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">Customer Name</label>
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="Example: John Smith"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Customer Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="example@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Category</label>
          <select
            name="category"
            value={form.category}
            onChange={updateField}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option>Order Issue</option>
            <option>Account Help</option>
            <option>Billing</option>
            <option>Technical Problem</option>
            <option>General Question</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Support Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={updateField}
            rows="5"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
            placeholder="Example: My order is very late and nobody has replied to my email."
          />
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {loading ? "Analyzing..." : "Analyze and Save Ticket"}
        </button>
      </form>

      {result && (
        <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50 p-4">
          <h3 className="font-semibold text-slate-900">AI Analysis Result</h3>
          <div className="mt-3 grid gap-2 text-sm text-slate-700">
            <p><strong>Sentiment:</strong> {result.sentiment}</p>
            <p><strong>Urgency:</strong> {result.urgency}</p>
            <p><strong>Key Phrases:</strong> {result.keyPhrases?.join(", ") || "None"}</p>
            <p><strong>Entities:</strong> {result.entities?.join(", ") || "None"}</p>
            <p><strong>Suggested Response:</strong> {result.suggestedResponse}</p>
          </div>
        </div>
      )}
    </section>
  );
}
