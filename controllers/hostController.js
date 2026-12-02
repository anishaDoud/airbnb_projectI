const Home = require("../models/home");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === 'true';
console.log('come to edit home', homeId, editing);
  Home.findById(homeId).then(home => {

    if (!home) {
      console.log("Home not found for editing.");
      return res.redirect("/host/host-home-list");
    }

    console.log(homeId, editing, home);
    res.render("host/edit-home", {
      home: home,
      pageTitle: "Edit your Home",
      currentPage: "host-homes",
      editing: editing,
    });
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.find().then(registeredHomes =>
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
    })
  );
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, rating, photoUrl, description } = req.body;
  const home = new Home({houseName, price, rating, photoUrl, description});
  home.save().then(() => {
    console.log("Home added successfully");
  });
  res.redirect("/host/host-home-list");
};


exports.postEditHome = (req, res, next) => {
  console.log(req);
  const {houseName, price, rating, photoUrl, description, _id} = req.body;
  console.log('Came to edit home with id1: ', _id);
  Home.findById(_id).then((home)=>{
    home.houseName = houseName,
    home.price = price,
    home.rating = rating,
    home.photoUrl = photoUrl,
    home.description = description,
    home.save().then((result)=>{
      console.log("after save home",result);
    }).catch(err=>{
      console.log('Error while updating home',err);
    });
    res.redirect('/host/host-home-list');
  }).catch(err=>{
    console.log('Error while finding Home',err);
  });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log('Came to delete ', homeId);
  Home.findByIdAndDelete(homeId).then(() => {
    res.redirect("/host/host-home-list");
  }).catch(error => {
    console.log('Error while deleting ', error);
    res.redirect("/host/host-home-list");
  });
};






















