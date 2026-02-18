import express from 'express';
import { fetchTask, createTask, updateTask } from './task';
import serverless from "serverless-http";
import cors from "cors";
const app = express()
const port = 3001;

app.use(express.json())

if (process.env.DEVELOPMENT) {
    app.use(cors());
}

app.get('/', (req, res) => {
  res.send('Hello World!')
});

app.get('/task', async (req, res) => {
     try {
        const task = await fetchTask();

        res.send(task.Items)
    } catch (err) {
        res.status(400).send("Error fetching task: ${err}")
    } 
});

app.post('/task', async (req, res) => {
    try {
        const task = await req.body;

        const response = await createTask(task);

        res.send(response);
    } catch (err) {
        res.status(400).send("Error creating task: ${err}");
    } 
});

app.put('/task', async (req, res) => {
     try {
        const task = await req.body;

        const response = await updateTask(task);

        res.send(response);
    } catch (err) {
        res.status(400).send("Error updating task: ${err}");
    } 
});


app.delete('/task/:id', async (req, res) => {
   try {
        const { id } = req.params;

        const response = await deleteTask(id);

        res.send(response);
    } catch (err) {
        res.status(400).send("Error deleting task: ${err}");
    } 
});

if (process.env.DEVELOPMENT) {
   app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
}); 
}

export const handler = serverless(app);