import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { analyzeTextWithAzureLanguage } from "../../../lib/azureLanguage";
import { calculateUrgency, createSuggestedResponse } from "../../../lib/ticketRules";
import { saveTicket } from "../../../lib/ticketStore";

export async function POST(request) {
  try {
    const body = await request.json();

    const name = body.name?.trim();
    const email = body.email?.trim();
    const category = body.category?.trim() || "General Question";
    const message = body.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const aiResult = await analyzeTextWithAzureLanguage(message);

    const urgency = calculateUrgency({
      sentiment: aiResult.sentiment,
      message,
      category,
    });

    const suggestedResponse = createSuggestedResponse({
      name,
      sentiment: aiResult.sentiment,
      urgency,
      category,
    });

    const ticket = {
      id: uuidv4(),
      name,
      email,
      category,
      message,
      sentiment: aiResult.sentiment,
      confidenceScores: aiResult.confidenceScores,
      keyPhrases: aiResult.keyPhrases,
      entities: aiResult.entities,
      urgency,
      suggestedResponse,
      createdAt: new Date().toISOString(),
    };

    await saveTicket(ticket);

    return NextResponse.json({ ticket });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: error.message || "Failed to analyze ticket." },
      { status: 500 }
    );
  }
}
