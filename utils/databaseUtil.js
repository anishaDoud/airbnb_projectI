

const dns = require("node:dns");
// const { MongoClient } = require("mongodb");
const mongodb = require("mongodb"); 
const MongoClient = mongodb.MongoClient;
// Configure Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

console.log("DNS Servers:", dns.getServers());

const url = "mongodb+srv://anisha9039999_db_user:lQw67INDUlLIt4M4@cluster0.uufghzb.mongodb.net/";

// const client = new MongoClient(url, {
//     connectTimeoutMS: 15000,
//     serverSelectionTimeoutMS: 15000
// });
let _db;
const mongoConnect  = (callback) => {
    MongoClient.connect(url)
    .then((client) => {
        console.log("Connected to MongoDB Atlas");
        _db = client.db("airbnbDB"); // Use the default database specified in the connection string
        callback();
    }).catch((err) => {
        console.error("MongoDB connection error:", err);
    });
};
const getDb = () => {
    if (!_db) {
        throw new Error("Database not initialized. Call mongoConnect first.");
    }
    return _db;
};
exports.mongoConnect = mongoConnect;
exports.getDb = getDb;
