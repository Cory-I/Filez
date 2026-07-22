import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  const SQL = `
  INSERT INTO folders (name) VALUES ('folder1');
  INSERT INTO folders (name) VALUES ('folder2');
  INSERT INTO folders (name) VALUES ('folder3');
  INSERT INTO files (name, size, folder_id) VALUES ('name', 1, 1);
  INSERT INTO files (name, size, folder_id) VALUES ('uncreativeName', 2, 1);
  INSERT INTO files (name, size, folder_id) VALUES ('misspelledNem', 3, 1);
  INSERT INTO files (name, size, folder_id) VALUES ('betterName', 4, 1);
  INSERT INTO files (name, size, folder_id) VALUES ('ALLCAPSNAME', 5, 1);
  INSERT INTO files (name, size, folder_id) VALUES ('urMom', 6, 2);
  INSERT INTO files (name, size, folder_id) VALUES ('emanSdrawkcab', 7, 2);
  INSERT INTO files (name, size, folder_id) VALUES ('pluralNames', 8, 2);
  INSERT INTO files (name, size, folder_id) VALUES ('averageName', 9, 2);
  INSERT INTO files (name, size, folder_id) VALUES ('fileName', 15, 2);
  INSERT INTO files (name, size, folder_id) VALUES ('testName', 10, 3);
  INSERT INTO files (name, size, folder_id) VALUES ('runnignOutOfBits', 11, 3);
  INSERT INTO files (name, size, folder_id) VALUES ('name13', 12, 3);
  INSERT INTO files (name, size, folder_id) VALUES ('stringName', 13, 3);
  INSERT INTO files (name, size, folder_id) VALUES ('urDad', 14, 3);
  `;
  await db.query(SQL);
}
