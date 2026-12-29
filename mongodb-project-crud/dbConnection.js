const { MongoClient } = require('mongodb');
let dbConnectionurl='mongodb:// 127.0.0.1:27017'

const client = new MongoClient(dbConnectionurl);

let dbconnection=async()=>{
   await client.connect();
   client.db("mongoDBProject_DataBase")
}