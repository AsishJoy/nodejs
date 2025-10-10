const { MongoClient } = require('mongodb');
const mongourl = "mongodb://localhost:27017/";
const client = new MongoClient(mongourl);

const mydb = client.db("mydatabase");
const usercollection = mydb.collection("users");

async function connection() {
    await client.connect();
    console.log("database connected succesfully");

    const result = await usercollection.insertOne({ name: "asish", age: 22 });
    console.log("data succesfullt uploaded", result.insertedId);

    const data = await usercollection.find().toArray();
    console.log(data);

    await client.close();
}

connection()