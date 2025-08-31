import express from "express";
import cors from "cors";
import { config } from "dotenv";
import blogsRouter from "../route/blogAppRoute";
import { connectDb } from "../config/dbConnection";
import { userRouter } from "../route/userRouter";
import { errorHandler } from "../middleware/errHandler";
config();
connectDb();
const app = express();
app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());
app.use("/", blogsRouter);
app.use("/user", userRouter);
app.use(errorHandler);
const port = process.env.PORT || 5000;
app.listen(8080, () => {
  console.log(`Server is running on port ${port}`);
});
