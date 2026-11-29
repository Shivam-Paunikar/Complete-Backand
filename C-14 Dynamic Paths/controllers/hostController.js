const Home = require("../models/home");
exports.getAddHome = (req, res, next) => {
  res.render("host/edite-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";
  Home.findById(homeId, (home) => {
    if (!home) {
      console.log("Home not found for editing");
      return res.redirect("/host/host-home-list");
    }
    console.log(homeId, editing, home);
    res.render("host/edite-home", {
      home: home,
      pageTitle: "Edite your home",
      currentPage: "host-homes",
      editing: editing,
    });
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.fetchAll((registeredHomes) =>
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Home List",
      currentPage: "host-homes",
    }),
  );
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, Location, Rating, photoURL } = req.body;
  const home = new Home(houseName, price, Location, Rating, photoURL);
  home.save();
  res.redirect("/host/host-home-list");
};

exports.postEditeHome = (req, res, next) => {
  const { id, houseName, price, Location, Rating, photoURL } = req.body;
  const home = new Home(houseName, price, Location, Rating, photoURL);
  home.id = id;
  home.save();
  res.redirect("/host/host-home-list");
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log("came to delete", homeId);
  Home.deleteById(homeId, (error) => {
    if (error) {
      console.log("error while delete", error);
    }
    res.redirect("/host/host-home-list");
  });
};
