const Favourite = require("../models/favourite");
const Home = require("../models/home");

exports.getIndex = (req, res, next) => {
  console.log("Came to getIndex");
  Home.fetchAll().then(registeredHomes=>
    res.render("store/index", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "index",
    })
  );
  
};

exports.getHomes = (req, res, next) => {
  Home.fetchAll().then(registeredHomes =>
    res.render("store/home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Homes List",
      currentPage: "Home",
    })
  );
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "My Bookings",
    currentPage: "bookings",
  })
};

exports.getFavouriteList = (req, res, next) => {
  Favourite.fetchAllFav().then(favouriteHomes =>
    
    res.render("store/favourite-list",{
      favouriteHomes: favouriteHomes,
      pageTitle: "My favourite-list",
      currentPage:"favourite",
    })
  );
};

exports.postAddToFavourite = (req, res, next) => {
  const {_id} = req.body;
  Home.findById(_id).then(home =>{
    console.log(home);
      const {houseName, price, rating, photoUrl, description} = home;
      const favourite = new Favourite(houseName, price, rating, photoUrl, description);
   console.log(req.body);
   favourite.saveFav(req.body._id).then(()=>{
    console.log('home added succesfully');
    res.redirect('/favourites');
   });
  });
   
}

exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log(homeId);
  Favourite.deleteByIdFav(homeId).then(()=> {
   console.log('home Removed from fav');
    res.redirect("/favourites");
  })
}

exports.getHomeDetails = (req, res, next) => {
    console.log("Requested URL:", req.originalUrl);
    console.log("Home ID:", req.params.homeId);
  const homeId = req.params.homeId;
  Home.findById(req.params.homeId).then(home => {
    if (!home) {
      console.log("Home not found");
      res.redirect("/homes");
    } else {
      res.render("store/home-detail", {
        home: home,
        pageTitle: "Home Detail",
        currentPage: "Home",
      });
    }
  })
};
