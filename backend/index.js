import express from "express";
import dbConnect from "./database.js";
import dotenv from "dotenv";
import router from "./routes/bookRoutes.js";
import cors from "cors";
import UserRouter from "./routes/user.routes.js";
import authMiddleware from "./middleware/auth.middleware.js";

const bookRouter = router;
const userRouter = UserRouter;

const app = express();

dotenv.config();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  }),
);

app.use("/book", bookRouter);
app.use("/user", userRouter);

// db
dbConnect();

const port = 3000 || process.env.PORT;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
