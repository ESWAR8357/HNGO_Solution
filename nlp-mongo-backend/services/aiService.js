const axios = require("axios");

async function generateMongoQuery(question) {
  const prompt = `You are a MongoDB query generator. Convert the natural language question into a valid MongoDB query JSON.

Question: "${question}"

You must respond with ONLY a valid JSON object with this structure:
{"collection": "users", "filter": {"city": "Mumbai"}, "limit": 10}

Rules:
1. collection must be either "users" or "orders"
2. filter is a MongoDB query object - extract actual values from the question
3. limit is a number (default 10)
4. For age comparisons use: {"age": {"$gt": 25}} for "older than 25"
5. For city queries use: {"city": "Mumbai"} (capitalize city names)
6. For status use: {"status": "delivered"}
7. Cities: Mumbai, Bangalore, Delhi, Pune, Hyderabad

Respond with ONLY the JSON, no explanation.

JSON:`;

  console.log("=== Calling Ollama AI ===");
  console.log("Question:", question);
  
  const response = await axios.post(
    "http://localhost:11434/api/generate",
    {
      model: "llama3.2",
      prompt: prompt,
      stream: false,
      options: {
        temperature: 0.1,
        num_predict: 150,
        top_p: 0.9,
        repeat_penalty: 1.1
      }
    },
    { timeout: 30000 }
  );

  let text = response.data.response.trim();
  console.log("=== AI Raw Response ===");
  console.log(text);

  // Remove markdown code blocks and extra text
  text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
  
  // Find JSON object
  const firstBrace = text.indexOf("{");
  const lastBrace = text.lastIndexOf("}");
  
  if (firstBrace === -1 || lastBrace === -1) {
    throw new Error("AI did not return valid JSON. Please try rephrasing your question.");
  }

  const jsonString = text.substring(firstBrace, lastBrace + 1);
  console.log("=== Extracted JSON ===");
  console.log(jsonString);
  
  let parsed;
  try {
    parsed = JSON.parse(jsonString);
  } catch (e) {
    console.error("=== JSON Parse Error ===");
    console.error(e.message);
    throw new Error("AI returned invalid JSON. Please try a simpler question.");
  }
  
  // Validate structure
  if (!parsed || typeof parsed !== 'object') {
    throw new Error("AI returned invalid query structure.");
  }
  
  if (!parsed.collection) {
    throw new Error("AI did not specify a collection. Please mention 'users' or 'orders' in your question.");
  }
  
  // Normalize
  parsed.collection = parsed.collection.toLowerCase().trim();
  parsed.filter = parsed.filter || {};
  parsed.limit = parsed.limit || 10;
  
  console.log("=== Final Query ===");
  console.log(JSON.stringify(parsed, null, 2));
  
  return parsed;
}

module.exports = generateMongoQuery;
