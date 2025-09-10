/*const express = require("express");
const app= express();
let port = 8080;

const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";
const Listing= require("./models/listing.js");
const path = require("path");
const methodOverride = require('method-override');
const ejsMate = require("ejs-mate");
const passport =require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

/*const session = require("express-session");
const flash = require("connect-flash");
 

main()
 .then(() =>{
    console.log("connected to db");

 })
 .catch((err) =>{
    console.log(err);
 });

async function main() {
    await mongoose.connect(MONGO_URL);
    
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname, "/public")));


app.get("/",(req,res) =>{
    res.send("hello i'm /");
}); 
/*const session = require("express-session");
const flash = require("connect-flash");

const sessionOptions = {
    secret: "mysupersecretcode",   // 👉 change this in production
    resave: false,
    saveUninitialized: true,
    cookie: {
        httpOnly: true,
        expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
        maxAge: 1000 * 60 * 60 * 24 * 7
    }
};

const session = require("express-session");
app.use( session(SessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use( new LocalStrategy(user.authenticate()))

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
//new Route

app.get("/listings/new" , (req,res) =>{
    res.render("listings/new.ejs");
})


//edit Route

app.get("/listings/:id/edit", async(req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{ listing })
});

//update Route


app.put("/listings/:id" , async (req,res) =>{
    let{id}= req.params;
    await Listing.findByIdAndUpdate(id , {...req.body.listing});
    res.redirect("/listings");
});
 //show Route
app.get("/listings/:id" , async (req,res) =>{
    let{id}= req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show.ejs", { listing });

});

//create route

app.post("/listings" , async (req,res)=>{
    let listing = req.body;
    const newlisting = new Listing(req.body.listing);
    await newlisting.save();
    res.redirect("/listings");
});

//Delete listing

app.delete("/listings/:id" , async (req,res) =>{
    let {id} = req.params;
    const DeletedListing = await Listing.findByIdAndDelete(id);
    console.log(DeletedListing);
    res.redirect("/listings");
})

app.get("/listings" , async(req,res) =>{
    const allListings = await Listing.find({});
    res.render("listings/index", {allListings});

});

/*app.get("/testlisting", async (req,res) =>{
    let sampleListing= new Listing({
    location: "earth",
    price: 99999,
    title: "xyz",
    image: "c:\Users\archi\OneDrive\Pictures\earth.jpg",
    });

    await sampleListing.save();
    console.log("sample saved");
    res.send("successfully sample saved");
}); 


app.get("/demouser", async (req,res)=>{
    let Fakeuser= new User({
        email: "archisingh@gmail.com",
        username:"archisingh",
    });
    let registerUser = await User.register(Fakeuser ,"hello");
    res.send(registerUser);

});
 
app.listen(port, () =>{
    console.log("port 8080 is running");
}); */

const express = require("express");
const app = express();
let port = 8080;

const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const session = require("express-session");
const flash = require("connect-flash");



// ------------------ DB Connection ------------------
main()
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

// ------------------ Middleware ------------------
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));

// ------------------ Session ------------------
const sessionOptions = {
  secret: "mysupersecretcode", // change for production
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7, // 1 week
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
};

app.use(session(sessionOptions));
app.use(flash());

// ------------------ Passport ------------------
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// ------------------ Routes ------------------
app.get("/", (req, res) => {
  res.send("hello i'm /");
});

app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});


app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
});

app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect("/listings");
});

app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
});

app.post("/listings", async (req, res) => {
  const newlisting = new Listing(req.body.listing);
  await newlisting.save();
  res.redirect("/listings");
});

app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const DeletedListing = await Listing.findByIdAndDelete(id);
  console.log(DeletedListing);
  res.redirect("/listings");
});

app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index", { allListings });
});

app.get("/demouser", async (req, res) => {
  let Fakeuser = new User({
    email: "archisingh@gmail.com",
    username: "archisingh",
  });
  let registerUser = await User.register(Fakeuser, "hello");
  res.send(registerUser);
});


//-------------------signin--------------------
app.get("/signin", (req, res) => {
  res.render("users/signin");
});

app.post("/signin", passport.authenticate("local", {
  failureRedirect: "/signin",
  failureFlash: true
}), (req, res) => {
  req.flash("success", "Welcome back!");
  res.redirect("/listings");
});

//-------------------signin--------------------
app.get("/signout", (req, res, next) => {
  req.logout(function(err) {
    if (err) { return next(err); }
    req.flash("success", "You have logged out.");
    res.redirect("/signin");
  });
});


// ------------------ Server ------------------
app.listen(port, () => {
  console.log("port 8080 is running");
});
