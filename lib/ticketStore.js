import fs from "fs/promises";
import path from "path";
import { TableClient, AzureNamedKeyCredential } from "@azure/data-tables";

const LOCAL_FILE = path.join(process.cwd(), "data", "tickets.json");

export async function saveTicket(ticket) {
  if (process.env.AZURE_STORAGE_CONNECTION_STRING) {
    return saveTicketToAzureTable(ticket);
  }

  return saveTicketLocally(ticket);
}

export async function getTickets() {
  if (process.env.AZURE_STORAGE_CONNECTION_STRING) {
    return getTicketsFromAzureTable();
  }

  return getTicketsLocally();
}

async function saveTicketLocally(ticket) {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });

  let tickets = [];
  try {
    const file = await fs.readFile(LOCAL_FILE, "utf8");
    tickets = JSON.parse(file);
  } catch {
    tickets = [];
  }

  tickets.unshift(ticket);
  await fs.writeFile(LOCAL_FILE, JSON.stringify(tickets, null, 2));

  return ticket;
}

async function getTicketsLocally() {
  try {
    const file = await fs.readFile(LOCAL_FILE, "utf8");
    return JSON.parse(file);
  } catch {
    return [];
  }
}

async function getTableClient() {
  const tableName = process.env.AZURE_TABLE_NAME || "SupportTickets";
  const client = TableClient.fromConnectionString(
    process.env.AZURE_STORAGE_CONNECTION_STRING,
    tableName
  );

  await client.createTable().catch(() => {});
  return client;
}

async function saveTicketToAzureTable(ticket) {
  const client = await getTableClient();

  const entity = {
    partitionKey: "tickets",
    rowKey: ticket.id,
    id: ticket.id,
    name: ticket.name,
    email: ticket.email,
    category: ticket.category,
    message: ticket.message,
    sentiment: ticket.sentiment,
    urgency: ticket.urgency,
    keyPhrases: JSON.stringify(ticket.keyPhrases || []),
    entities: JSON.stringify(ticket.entities || []),
    suggestedResponse: ticket.suggestedResponse,
    createdAt: ticket.createdAt,
  };

  await client.createEntity(entity);
  return ticket;
}

async function getTicketsFromAzureTable() {
  const client = await getTableClient();
  const tickets = [];

  for await (const entity of client.listEntities({
    queryOptions: { filter: "PartitionKey eq 'tickets'" }
  })) {
    tickets.push({
      id: entity.id,
      name: entity.name,
      email: entity.email,
      category: entity.category,
      message: entity.message,
      sentiment: entity.sentiment,
      urgency: entity.urgency,
      keyPhrases: safeJson(entity.keyPhrases),
      entities: safeJson(entity.entities),
      suggestedResponse: entity.suggestedResponse,
      createdAt: entity.createdAt,
    });
  }

  return tickets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function safeJson(value) {
  try {
    return JSON.parse(value || "[]");
  } catch {
    return [];
  }
}
