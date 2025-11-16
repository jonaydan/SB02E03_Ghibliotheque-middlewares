import express from "express";
// import du contrôleur associé
import { homePage } from "../controllers/homeController.mjs";

// Un routeur express
const router = express.Router();

// route /
router.get("/", homePage);

export { router as homeRouter };