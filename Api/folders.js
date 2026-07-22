import express from "express";
import db from "#db/client";
import { createFile } from "../db/fileFunctions.js";

const router = express.Router();
/* GET folders */
router.get("/", async (req, res, next) => {
  try {
    const SQL = `
        SELECT * FROM folders
        ORDER BY id
        `;
    const result = await db.query(SQL);
    res.send(result.rows);
  } catch (err) {
    next(err);
  }
});

/* GET /folders/:id */
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const SQL = `
    SELECT
      folders.*,COALESCE(json_agg(files.*) FILTER (WHERE files.id IS NOT NULL),'[]') AS files FROM folders LEFT JOIN files ON files.folder_id = folders.id WHERE folders.id = $1 GROUP BY folders.id;
`;
    const result = await db.query(SQL, [id]);
    if (result.rows.length === 0) {
      return res.status(404).send("Folder not found");
    }
    res.send(result.rows[0]);
  } catch (err) {
    next(err);
  }
});
/* POST /folders/:id/files */
router.post("/:id/files", async (req, res, next) => {
  try {
    const folder_id = req.params.id;
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).send("No request body");
    }
    const { name, size } = req.body;
    if (!name || !size) {
      return res.status(400).send("request body incomplete");
    }
    const folderFind = await db.query("SELECT * FROM folders WHERE id =$1", [
      folder_id,
    ]);
    if (folderFind.rows.length === 0) {
      return res.status(404).send("Folder not found");
    }
    const file = await createFile({ name, size, folder_id });

    res.status(201).send(file);
  } catch (err) {
    next(err);
  }
});
export default router;
