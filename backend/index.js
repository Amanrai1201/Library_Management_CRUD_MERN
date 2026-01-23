import express from "express";
import dbConnect from "./database.js";
import dotenv from "dotenv";
import router from "./routes/bookRoutes.js";
import cors from "cors";

const bookRouter = router;

const app = express();

dotenv.config();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use("/book", bookRouter);

// db
dbConnect();

const port = 3000 || process.env.PORT;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
