export async function analyzeTextWithAzureLanguage(text) {
  const endpoint = process.env.AZURE_LANGUAGE_ENDPOINT;
  const key = process.env.AZURE_LANGUAGE_KEY;

  if (!endpoint || !key) {
    return mockLanguageAnalysis(text);
  }

  const documents = [{ id: "1", language: "en", text }];

  const [sentimentData, keyPhraseData, entityData] = await Promise.all([
    callLanguageApi(endpoint, key, "SentimentAnalysis", documents),
    callLanguageApi(endpoint, key, "KeyPhraseExtraction", documents),
    callLanguageApi(endpoint, key, "EntityRecognition", documents),
  ]);

  const sentimentDoc = sentimentData.results?.documents?.[0];
  const keyPhraseDoc = keyPhraseData.results?.documents?.[0];
  const entityDoc = entityData.results?.documents?.[0];

  return {
    sentiment: capitalize(sentimentDoc?.sentiment || "neutral"),
    confidenceScores: sentimentDoc?.confidenceScores || {},
    keyPhrases: keyPhraseDoc?.keyPhrases || [],
    entities: (entityDoc?.entities || []).map((entity) => entity.text),
  };
}

async function callLanguageApi(endpoint, key, task, documents) {
  const cleanEndpoint = endpoint.replace(/\/$/, "");
  const url = `${cleanEndpoint}/language/:analyze-text?api-version=2023-04-01`;

  const body = {
    kind: task,
    parameters: {
      modelVersion: "latest",
    },
    analysisInput: {
      documents,
    },
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Azure AI Language error: ${message}`);
  }

  return response.json();
}

function mockLanguageAnalysis(text) {
  const lower = text.toLowerCase();

  const negativeWords = [
    "late",
    "angry",
    "bad",
    "broken",
    "refund",
    "complaint",
    "upset",
    "cancel",
    "not working",
    "urgent",
    "urgently",
  ];

  const positiveWords = [
    "thank",
    "great",
    "good",
    "happy",
    "excellent",
    "helpful",
  ];

  let sentiment = "Neutral";

  if (negativeWords.some((word) => lower.includes(word))) {
    sentiment = "Negative";
  } else if (positiveWords.some((word) => lower.includes(word))) {
    sentiment = "Positive";
  }

  const keyPhrases = text
    .split(/[,.!?]/)
    .map((part) => part.trim())
    .filter((part) => part.length > 4)
    .slice(0, 3);

  return {
    sentiment,
    confidenceScores: {},
    keyPhrases,
    entities: [],
  };
}

function capitalize(value) {
  if (!value) return "Neutral";
  return value.charAt(0).toUpperCase() + value.slice(1);
}