import db from "#db/client";
import { createFolder } from './queries/folders.js'
import { createFile } from './queries/files.js'
await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  const folderCount = 6;
  const fileCount = 7;
  let fileSuffix = 1;

  for (let i = 0; i <= folderCount; i++){
    const folder1 = await createFolder({ name: `foldername${i}` });
    for (let j = 0; j <= fileCount; j++){
      await createFile({ name: `filename${fileSuffix}`, size: fileSuffix, folder_id: folder1.id});
      fileSuffix = fileSuffix+1;
    }
  }
}
