const express = require("express");
const { MongoClient } = require("mongodb");
const app = express();
const port = 3000;
const dotenv = require("dotenv");
const cors = require("cors")

dotenv.config();

// or as an es module:
// import { MongoClient } from 'mongodb'

// Connection URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
app.use(express.json());
app.use(cors())

// Database Name
const dbName = "passop";

client.connect();

app.get("/", async (req, res) => {
  console.log("GET request received");
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

app.post("/", async (req, res) => {
  const password = req.body;
  console.log("POST request received", password);
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.insertOne(password);
  res.send({sucess: true, result: findResult});
});

app.delete("/", async (req, res) => {
  const password = req.body;
  console.log("DELETE request received", password);
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.deleteOne(password);
  res.send({sucess: true, result: findResult});
});

app.listen(port, () => {
  console.log(`Example app listening on http://localhost:${port}`);
});
