import express from "express";
import {
  handleBooksController,
  handleBookListController,
  handleDeleteBookController,
  handleUpdateBookController,
} from "../controller/bookController.js";

const router = express.Router();

router.post("/addbook", handleBooksController);
router.get("/booklists", handleBookListController);
router.post("/deletebook", handleDeleteBookController);
router.put("/updatebook", handleUpdateBookController);

export default router;
