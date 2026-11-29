// Core Modules
const path = require("path");

// External Module
const express = require("express");
const storeRouter = express.Router();

const homesController = require("../controllers/storeController");

storeRouter.get("/", homesController.getIndex);
storeRouter.get("/bookings", homesController.getBookings);
storeRouter.get("/favourite-list", homesController.getFavouriteList);
storeRouter.get("/home", homesController.getHomes);

module.exports = storeRouter;
