// Core Modules
// //  this.houseName = houseName;
//     this.price = price;
// this.location = location
//     this.rating = rating;
//     this.photoUrl = photoUrl;
//     this.description = description;
//     this._id = _id;
// save()
//  find
// findById
// deleteById//
const {mongoose} = require("mongoose");
const favourite = require("./favourite");

const homeSchema = mongoose.Schema({
  houseName :{
    type: String,
    required: true
  },
  price:{
     type: String,
    required: true
  },
rating: {
  type: String,
  required: true
},
photoUrl: {
  type: String,
  required: true
},
description: {
  type: String,
  required: true
}
});

homeSchema.pre('findOneAndDelete', async function() {
  const homeId = this.getQuery()._id;
  console.log('Deleting home with ID:', homeId);
  await favourite.deleteMany({ houseId: homeId });

});  

module.exports  = mongoose.model('Home',homeSchema);