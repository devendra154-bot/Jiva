// Groq: very fast inference with a free tier whose limits refill daily.
const { WhisperGateway } = require("./vercel");

const base = "https://api.groq.com/openai/v1";
async function groqModels(key, request = fetch) {
  if (!key) return [];
  const response = await request(base + "/models", {
    headers: { Authorization: "Bearer " + key },
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw Error("Groq model list unavailable.");
  const { data } = await response.json();
  return data
    .filter((m) => typeof m?.id === "string" && m.active !== false)
    .map(({ id }) => ({ id }))
    .sort((a, b) => a.id.localeCompare(b.id));
}

class Groq extends WhisperGateway {
  static stream = true;
  static label = "Groq";
  static endpoint = base + "/chat/completions";
}
module.exports = { Groq, groqModels };
