import express from "express";
import { getFiles, getFolders, getFolderById, createFile } from "#db/queries/files";
const app = express();
app.use(express.json());


app.get('/files', async (req, res) => {
  const files = await getFiles();
  res.send(files);
});

app.get('/folders', async (req, res) => {
  const folders = await getFolders();
  res.send(folders);
});


app.get("/folders/:id", async (req, res) => {
  const { id } = req.params;
  const folder = await getFolderById(id);
  if (!folder) {
    return res.status(404).send("Folder not found");
  }
  res.send(folder);
});


app.post("/folders/:id/files", async (request, response) => {

    const { id } = request.params;
    const folderExists = await getFolderById(id);
    if (!folderExists){
        response.status(404).send(`Parent Folder DNE`);
        return;
    }
    if (request.body === undefined){
        response.status(400).send(`Request must have a body.`)
        return;
    }
    else if(!request.body.name || !request.body.size){
        response.status(400).send(`Required fields missing.`)
        return;
    }
    else{
        const newFile = await createFile({name: request.body.name, size: request.body.size, folder_id:id});   
        response.status(201).send(newFile);
    }
});



export default app;