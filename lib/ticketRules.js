export function calculateUrgency({ sentiment, message, category }) {
  const lower = message.toLowerCase();

  const urgentWords = [
    "urgent",
    "immediately",
    "as soon as possible",
    "not working",
    "broken",
    "late",
    "refund",
    "cancel",
    "angry",
    "upset",
    "complaint",
    "failed",
    "error"
  ];

  const hasUrgentWord = urgentWords.some((word) => lower.includes(word));

  if (sentiment === "Negative" && hasUrgentWord) {
    return "High";
  }

  if (sentiment === "Negative" || hasUrgentWord || category === "Technical Problem") {
    return "Medium";
  }

  return "Low";
}

export function createSuggestedResponse({ name, sentiment, urgency, category }) {
  const greetingName = name?.trim() || "Customer";

  if (urgency === "High") {
    return `Hello ${greetingName}, we are sorry for the issue you are facing. Your ${category.toLowerCase()} ticket has been marked as high priority. A support staff member should review this as soon as possible.`;
  }

  if (sentiment === "Negative") {
    return `Hello ${greetingName}, we are sorry that your experience was not satisfactory. Our support team will review your ${category.toLowerCase()} request and follow up with the next steps.`;
  }

  return `Hello ${greetingName}, thank you for contacting support. We have received your ${category.toLowerCase()} request and our team will review it shortly.`;
}
