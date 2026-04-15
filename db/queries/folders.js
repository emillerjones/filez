import db from "#db/client";

/** @returns the movie created according to the provided details */
export async function createFolder({ name }) {
  // TODO
  const text = 'INSERT INTO folders(name) VALUES($1) RETURNING *';
  const values = [name];
  const res = await db.query(text, values);
  return res.rows[0];
}