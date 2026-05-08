const express = require('express');
const app = express()
const { MongoClient, ServerApiVersion } = require('mongodb');
const cors = require("cors");
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json())


const uri = "mongodb+srv://simple-crud-server:8uG85ZLuw1Wwg4o5@cluster0.ghdes9z.mongodb.net/?appName=Cluster0";


// mongodb+srv://simple-crud-server:8uG85ZLuw1Wwg4o5@cluster0.ghdes9z.mongodb.net/?appName=Cluster0

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});


const run=async()=>{
    try{
        await client.connect();
        await client.db("admin").command({ping:1});
       console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        await client.close();
    }
}

run().catch(console.dir);




app.get("/",(req,res) => {
    res.send("Simple CRUD server is serving")
})

app.listen(port,()=>{
    console.log(`Simple CRUD server is running on port ${port}`);
})