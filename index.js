const express = require("express")
const app = express()
const PORT = 5000
//Mongodb 
const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://ideas:flKWQuq5dhtN5yzz@cluster0.60bwqq3.mongodb.net/?appName=Cluster0";

app.get("/", (req, res) => {
    res.send('Server is runnig fine!')
})

app.listen(PORT, ()=> {
    console.log(`Server runnig on post ${PORT}`)
})