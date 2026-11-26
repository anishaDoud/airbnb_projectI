// Core Modules
const {getDb} = require("../utils/databaseUtil");
const {ObjectId} = require("mongodb");
const Home = require("./home.js");

module.exports = class Favourite {
  constructor(houseName, price, rating, photoUrl, description ) {
    this.houseName = houseName;
    this.price = price;
    this.rating = rating;
    this.photoUrl = photoUrl;
    this.description = description;
   
  }

  saveFav(homeId) {
    console.log(homeId);
        const originalHomeId = new ObjectId(homeId);

   const db = getDb();
     return db.collection('favHome').findOne({homeId: originalHomeId}).then(existingHome =>{
        if(existingHome){
          console.log("home already in fav");
          return
        }else{
          return db.collection('favHome').insertOne({
            ...this,
            homeId: originalHomeId
          });
        }

     })
  
  }

  static fetchAllFav() {
        const db = getDb();
        console.log('favfetchAll called');
        return db.collection('favHome').find().toArray();
  }

  

  static deleteByIdFav(homeId) {
 const db = getDb();
    return db.collection('favHome').deleteOne({_id: new ObjectId(String(homeId))});  }
};
