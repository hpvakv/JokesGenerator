import axios from "axios";

export const generateJoke = async () => {
  const response = await axios.get(
    "http://localhost:5000/api/jokes/generate"
  );
  return response.data;
};
