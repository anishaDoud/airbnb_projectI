// Core Modules
const {ObjectId} = require("mongodb");  
const {getDb} = require("../utils/databaseUtil");  

module.exports = class Home {
  constructor(houseName, price, rating, photoUrl, description, _id) {
    this.houseName = houseName;
    this.price = price;
    this.rating = rating;
    this.photoUrl = photoUrl;
    this.description = description;
    this._id = _id;
  }

  save() {
        const db = getDb();
    if(this._id){
      const updateFields = {
        houseName: this.houseName,
        price: this.price,
        rating: this.rating,
        photoUrl: this.photoUrl,
        description: this.description
      };
      return db.collection("homes").updateOne({_id: new ObjectId(String(this._id))}, {$set:updateFields});
    }else{
          return db.collection("homes").insertOne(this);  

    }
}

  static fetchAll() {
        const db = getDb();
        console.log('fetchAll called');
        return db.collection('homes').find().toArray();
  }

  static findById(homeId, callback) {
    console.log('findById called',homeId);
    const db = getDb();
     return db.collection('homes')
     .find({_id: new ObjectId(String(homeId))})
     .next();
  }

  static deleteById(homeId, callback) {
    const db = getDb();
    return db.collection('homes').deleteOne({_id: new ObjectId(String(homeId))});  }
};
