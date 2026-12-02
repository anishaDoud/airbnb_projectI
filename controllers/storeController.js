const Favourite = require("../models/favourite");
const Home = require("../models/home");

exports.getIndex = (req, res, next) => {
  console.log("Came to getIndex");
  Home.find().then(registeredHomes=>
    res.render("store/index", {
      registeredHomes: registeredHomes,
      pageTitle: "airbnb Home",
      currentPage: "index",
    })
  );
  
};


exports.getHomes = (req, res, next) => {
  Home.find().then(registeredHomes =>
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
  Favourite.find().then((favouriteIds) =>{
    favouriteIds = favouriteIds.map((favourite) => favourite.houseId.toString());
     Home.find().then((registeredHomes) => {
      const favouriteHomes  = registeredHomes.filter((home) =>
         favouriteIds.includes(home._id.toString()));
      res.render("store/favourite-list", {
     favouriteHomes: favouriteHomes,
      pageTitle: "My favourite-list",
      currentPage:"favourite",
  })
      
     });
    });
}

exports.postAddToFavourite = (req, res, next) => {
  const {_id} = req.body;
  Favourite.findOne({houseId: _id}).then(fav => {
    if (fav) {
      console.log('Home already exists in favourites');
      return res.redirect('/favourites');
    }else{
      fav = new Favourite({houseId: _id});
       fav.save().then(()=>{
       console.log('home added succesfully');
       res.redirect('/favourites');
    });

  }
  });
}


exports.postRemoveFromFavourite = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log(homeId);
  Favourite.findOneAndDelete({houseId: homeId}).then((result)=> {
   console.log('home Removed from fav', result);
    res.redirect("/favourites");
  })
  .catch((err) => {
    console.log('Error while removing home from favourites:', err);
    res.redirect("/favourites");
  });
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
