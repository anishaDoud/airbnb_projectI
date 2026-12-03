

// const url = "mongodb+srv://anisha9039999_db_user:Anisha%40123@cluster0.uufghzb.mongodb.net/";
// Core Module

const path = require('path');
const dns = require("node:dns");
const { MongoClient } = require("mongodb");
const {default: mongoose} = require("mongoose");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


// External Modulec
const express = require('express');

//Local Module
const storeRouter = require("./routes/storeRouter")
const hostRouter = require("./routes/hostRouter")
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/errors");

const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');

app.use(express.urlencoded());
app.use(storeRouter);
app.use("/host", hostRouter);

app.use(express.static(path.join(rootDir, 'public')))

app.use(errorsController.pageNotFound);

const PORT = 3022;
const DB_PATH ="mongodb+srv://airbnb:Anisha123@cluster0.czbwiyt.mongodb.net/"
mongoose.connect(DB_PATH).then(()=>{
  console.log("mongoDb is connected");
   app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
}
).catch(err=>{
  console.log("error while connecting to mongoDb",err);
})
// const dns = require("node:dns");
// const { MongoClient } = require("mongodb");

// dns.setServers(["8.8.8.8", "8.8.4.4"]);

// const uri = "mongodb+srv://anisha9039999_db_user:lQw67INDUlLIt4M4@cluster0.uufghzb.mongodb.net/";

// const client = new MongoClient(uri, {
//     serverSelectionTimeoutMS: 15000,
//     connectTimeoutMS: 15000
// });

// async function testConnection() {
//     try {
//         console.log("Connecting to MongoDB Atlas...");

//         await client.connect();

//         console.log("MongoDB connected successfully!");

//         const result = await client.db("airbnb").command({ ping: 1 });

//         console.log("Ping successful:", result);

//     } catch (error) {
//         console.error("Connection failed:", error);
//     } finally {
//         await client.close();
//     }
// }

// testConnection();
// const homes = await collection.find({}).toArray();

//     console.log(homes);

//     app.listen(3000, () => {
//         console.log("Server running on port 3000");
//     });