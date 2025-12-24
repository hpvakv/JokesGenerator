import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/jokes/generate", async (req, res) => {
  console.log("➡️  /api/jokes/generate called");

  try {
    const response = await fetch(
      "https://sv443.net/jokeapi/v2/joke/Any?type=single&safe-mode"
    );

    if (!response.ok) {
      throw new Error("JokeAPI request failed");
    }

    const data = await response.json();
    console.log("🟢 JokeAPI response:", data);

    res.json({
      joke: data.joke
    });

  } catch (error) {
    console.error("🔥 Backend error:", error.message);
    res.status(500).json({ error: "Backend failed" });
  }
});

app.listen(5000, () => {
  console.log("🟢 Server running on port 5000");
});
