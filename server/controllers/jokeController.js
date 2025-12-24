import Joke from "../models/Joke.js";
import model from "../config/gemini.js";
import log from "../config/logger.js";

export const generateJoke = async (req, res) => {
  try {
    log("info", "Joke generation request received");

    let jokeText;
    let attempt = 0;

    while (true) {
      attempt++;
      log("info", `Attempt ${attempt}: Requesting joke from Gemini`);

      const result = await model.generateContent(
        "Generate a short, clean, unique joke"
      );

      jokeText = result.response.text().trim();
      log("info", `Gemini response: "${jokeText}"`);

      const existingJoke = await Joke.findOne({ text: jokeText });

      if (!existingJoke) {
        await Joke.create({ text: jokeText });
        log("success", "Unique joke saved to database");
        break;
      } else {
        log("warn", "Duplicate joke found, regenerating...");
      }
    }

    log("success", "Joke sent to frontend");
    res.status(200).json({ joke: jokeText });

  } catch (error) {
    log("error", `Joke generation failed: ${error.message}`);
    res.status(500).json({ error: "Failed to generate joke" });
  }
};
