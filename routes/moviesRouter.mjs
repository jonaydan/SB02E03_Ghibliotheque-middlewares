import express from "express";
// import du contrôleur associé
import { moviesList, movieShow } from "../controllers/moviesController.mjs";

// Un routeur express
const router = express.Router();

// liste des films
router.get("/", moviesList);

// fiche film
router.get("/:id", movieShow);

export { router as moviesRouter };