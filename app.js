const fs=require("fs");
const express=require("express");
const path=require("path");
const app=express();
const ejs = require('ejs');
const { log } = require("console");

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
const coursedata = JSON.parse(fs.readFileSync(( "courses.json"), "utf-8"));

app.get("/home", (req, res) => {
  res.render("home.ejs", { coursedata });
});

app.get("/about", (req, res) => {
  res.render("about.ejs");
});
app.get("/courses", (req, res) => {
  res.render("courses.ejs");
});
app.get("/privacypolicy", (req, res) => {
  res.render("privacy_policy.ejs");
});
app.get("/teams", (req, res) => {
  res.render("teams.ejs");
});

app.get('/signup', (req,res)=>{
    res.render("signup.ejs");
})

// signup post
app.post('/signup', (req,res)=>{

    console.log(req.body);
    
    res.render("home.ejs")
})

app.listen(5000,()=>{
     console.log("Server is running on port 5000");
})
