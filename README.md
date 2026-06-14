# Smart Support Ticket Triage and Response Assistant

## Project Overview

This is a Cloud + AI prototype for INTP302 Emerging Trends in Software Development.

The app allows a user to submit a support ticket. The backend sends the support message to Azure AI Language, analyzes the text, calculates a simple urgency level, saves the ticket, and displays the result in the dashboard.

## Features

- Submit a support ticket
- Analyze sentiment using Azure AI Language
- Extract key phrases using Azure AI Language
- Extract entities using Azure AI Language
- Calculate urgency: Low, Medium, or High
- Generate a simple support response draft for human review
- Save tickets in Azure Table Storage
- Local JSON fallback for testing without Azure Storage
- Dashboard showing ticket history

## Azure Services Used

- Azure App Service: hosting the web application
- Azure AI Language: sentiment, key phrase, and entity analysis
- Azure Storage Account / Table Storage: saving support tickets
- Azure App Settings: storing API keys and connection strings securely

## Environment Variables

Create a `.env.local` file using `.env.example` as a guide:

```env
AZURE_LANGUAGE_ENDPOINT=https://YOUR-LANGUAGE-RESOURCE.cognitiveservices.azure.com
AZURE_LANGUAGE_KEY=YOUR_AZURE_LANGUAGE_KEY
AZURE_STORAGE_CONNECTION_STRING=YOUR_AZURE_STORAGE_CONNECTION_STRING
AZURE_TABLE_NAME=SupportTickets
```

Do not commit `.env.local` to GitHub.

## How to Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## How the App Works

1. User enters customer name, email, category, and message.
2. The frontend sends the ticket to `/api/analyze`.
3. The backend calls Azure AI Language.
4. Azure AI Language returns sentiment, key phrases, and entities.
5. The backend calculates urgency.
6. The ticket and AI results are saved.
7. The result is displayed to the user.
8. Previous tickets are shown in the dashboard.

## Responsible AI Review

### Fairness
The AI may work differently for users with different writing styles, grammar, languages, or short messages. The app should not treat the AI result as final.

### Reliability and Safety
Sentiment and urgency may be wrong. A message may sound neutral but still be important. Human support staff should review the result before making decisions.

### Privacy and Security
This prototype should use sample data only. API keys and storage connection strings must be stored in environment variables and Azure App Settings, not in frontend code or GitHub.

### Inclusiveness
The interface uses simple language and clear labels. Future improvements could include translation support and accessibility improvements.

### Transparency
The user should know that AI is being used to analyze the support message.

### Accountability
A human support staff member is responsible for the final decision. AI only assists with analysis and drafting.

## Known Limitations

- No login system in the midterm version
- Urgency is calculated using simple rules
- Suggested response draft is a simple template
- Uses sample data only
