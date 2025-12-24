import express from "express";
import { generateJoke } from "../controllers/jokeController.js";

const router = express.Router();

router.get("/generate", generateJoke);

export default router;
