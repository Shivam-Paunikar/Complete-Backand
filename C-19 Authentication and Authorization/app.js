// Core Module
const dns = require("dns");

dns.setServers(["1.1.1.1", "8.8.8.8"]);

require("dotenv").config();

const path = require("path");

// External Module
const express = require("express");
const session = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(session);
const DB_PATH = process.env.DATAMONGO;

//Local Module
const storeRouter = require("./routes/storeRouter");
const authRouter = require("./routes/authRouter");
const hostRouter = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");
const errorsController = require("./controllers/error");

const { error } = require("console");
const { default: mongoose } = require("mongoose");

const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

const store = new MongoDBStore({
  uri: DB_PATH,
  collection: "session",
});

// app.use(express.urlencoded());

///
app.use(express.urlencoded({ extended: true }));
///


// app.use(
//   session({
//     secret: "coding with shivam",
//     resave: false,
//     saveUninitialized: true,
//     store,
//   }),
// );


////
app.use(
  session({
    secret: process.env.SESSION_SECRET || "coding with shivam",
    resave: false,
    saveUninitialized: false,
    store: store,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24
    }
  })
);
////

// app.use((req, res, next) => {
//   req.isLoggedIn = req.session.isLoggedIn
//   next();
// });

/////
app.use((req, res, next) => {
  res.locals.isLoggedIn = Boolean(req.session.isLoggedIn);
  res.locals.user = req.session.user || null;
  next();
});
////

app.use(authRouter)
app.use(storeRouter);
app.use("/host", (req, res, next) => {
  if (req.isLoggedIn) {
    next();
  } else {
    res.redirect("/login");
  }
});
app.use("/host", hostRouter);


app.use(express.static(path.join(rootDir, "public")));

app.use(errorsController.pageNotFound);

const PORT = 3000;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connecting to mongo");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to Mongoose: ", err);
  });
