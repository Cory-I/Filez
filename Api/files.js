import express from "express";
import db from "#db/client";
import { getFiles, getFile } from "../db/fileFunctions.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const files = await getFiles();
    res.send(files);
  } catch (err) {
    next(err);
  }
});
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const file = await getFile(id);
    if (!file) {
      return res.status(404).send("File not found");
    }
    res.send(file);
  } catch (err) {
    next(err);
  }
});
export default router;
