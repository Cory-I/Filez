import express from "express";
import filesRouter from "./Api/files.js";
import foldersRouter from "./Api/folders.js";
const app = express();
app.use(express.json());
app.use("/files", filesRouter);
app.use("/folders", foldersRouter);

export default app;
