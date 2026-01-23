import express from "express";
import handleBooksController from "../controller/bookController.js";

const router = express.Router();

router.post("/addbook", handleBooksController);

export default router;
