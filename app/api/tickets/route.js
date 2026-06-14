import { NextResponse } from "next/server";
import { getTickets } from "../../../lib/ticketStore";

export async function GET() {
  try {
    const tickets = await getTickets();
    return NextResponse.json({ tickets });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: error.message || "Failed to load tickets." },
      { status: 500 }
    );
  }
}
