import db from "#db/client";

/** @returns the movie created according to the provided details */
export async function createFile({ name, size, folder_id }) {
  // TODO
  const text = 'INSERT INTO files(name, size, folder_id) VALUES($1, $2, $3) RETURNING *';
  const values = [name, size, folder_id];
  const res = await db.query(text, values);
  return res.rows[0];
}

export async function getFiles() {
  // TODO
  console.log("get all files with folder names");
  const text = `SELECT 
                  fo.name AS folder_name
                  ,f.*                   
                FROM 
                  files f
                JOIN 
                  folders fo ON f.folder_id = fo.id`
  const res = await db.query(text)
  return res.rows;
}


export async function getFolders() {
  // TODO
  console.log("get all folders");
  const text = `SELECT 
                  *
                FROM 
                  folders
                `  
  const res = await db.query(text)
  return res.rows;
}


export async function getFolderById(id) {
  // TODO
  console.log("get files by folder id!");  
  const text = `SELECT
                  FOLDERS.*
                  ,(  SELECT json_agg(files)
                      FROM files
                      WHERE files.folder_id = folders.id
                    ) AS files
                FROM
                  FOLDERS
                WHERE 
                  folders.id = $1;`;
  const values = [id];
  const res = await db.query(text, values);
  return res.rows[0];
}




// export async function createFile({ name, size, folder_id }) {
//   // TODO
//   console.log("inserting:", name);
//   const text = 'INSERT INTO files(name, size, folder_id) VALUES($1, $2, $3) RETURNING *'
//   const values = [name, size, folder_id ]
  
//   const res = await db.query(text, values)
//   return res.rows[0]
// }