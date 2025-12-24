import { useState } from "react";
import "./JokeGenerator.css";
import { generateJoke } from "../services/api";

const JokeGenerator = () => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerateJoke = async () => {
    setLoading(true);
    try {
      const response = await generateJoke();
      setJoke(response.joke);
    } catch (error) {
      setJoke("Failed to generate joke. Try again.");
    }
    setLoading(false);
  };

  return (
    <div className="joke-container">
      <h1 className="title">AI Joke Generator 🤖</h1>

      <button 
        className="generate-btn"
        onClick={handleGenerateJoke}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Joke"}
      </button>

      {joke && <p className="joke-text">{joke}</p>}
    </div>
  );
};

export default JokeGenerator;
