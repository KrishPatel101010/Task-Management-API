import express, { type Application } from "express";
import {authRouter,taskRouter} from "./routes/index.ts";
import dotenv from "dotenv";
import connectDb from "./config/db.ts";

dotenv.config();
const PORT = process.env.PORT;

await connectDb();
const app: Application = express();
app.use(express.json());

app.use("/",authRouter);
app.use("/tasks",taskRouter);

app.listen(PORT,()=>{
    console.log("Server is running...");
})