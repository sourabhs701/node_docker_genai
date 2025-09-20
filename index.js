import openai from "openai";
import express from "express";
import path from "path";
const app = express();
const client = new openai({
  apiKey: "1",
  baseURL: "http://localhost:12434/engines/llama.cpp/v1/",
});
const __dirname = path.resolve();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }
  try {
    const response = await client.chat.completions.create({
      model: "ai/gemma3:latest",
      messages: [{ role: "user", content: message }],
    });
    res.json({ response: response.choices[0].message.content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
