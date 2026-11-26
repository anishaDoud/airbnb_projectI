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
  Home.fetchAll().then(registeredHomes =>
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
    })
  );
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, rating, photoUrl, description } = req.body;
  const home = new Home(houseName, price, rating, photoUrl, description);
  home.save().then(() => {
    console.log("Home added successfully");
  });
  res.redirect("/host/host-home-list");
};


exports.postEditHome = (req, res, next) => {
  console.log(req);
  const {houseName, price, rating, photoUrl, description, _id} = req.body;
  console.log('Came to edit home with id1: ', _id);
  const home = new Home(houseName, price, rating, photoUrl, description, _id);
  console.log('here home is make', home);
  home.save().then(result  => {
    console.log('homeUpdated',result);
  });
    res.redirect("/host/host-home-list");

};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log('Came to delete ', homeId);
  Home.deleteById(homeId).then(() => {
    res.redirect("/host/host-home-list");
  }).catch(error => {
    console.log('Error while deleting ', error);
    res.redirect("/host/host-home-list");
  });
};