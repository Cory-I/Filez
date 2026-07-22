import db from "#db/client";
/* GET Files (and folder name) */
export async function getFiles() {
  const SQL = `
  SELECT files.*, 
  folders.name AS folder_name
  FROM files
  JOIN folders ON files.folder_id = folders.id
  ORDER BY files.id;
  `;
  const response = await db.query(SQL);
  return response.rows;
}
/* GET File */
export async function getFile(id) {
  const SQL = `
  SELECT 
    files.*,
    folders.name AS folder_name
  FROM files
  JOIN folders ON files.folder_id = folders.id
  WHERE files.id = $1;
  `;
  const response = await db.query(SQL, [id]);
  return response.rows[0];
}
/* POST File */
export async function createFile({ name, size, folder_id }) {
  const SQL = `
  INSERT INTO files (name, size, folder_id)
  VALUES ($1, $2, $3)
  RETURNING * ;
  `;
  const response = await db.query(SQL, [name, size, folder_id]);
  return response.rows[0];
}
