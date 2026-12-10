const fs = require("fs");
const express = require("express");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");

// File paths
const coursesFilePath = path.join(__dirname, "courses.json");
const usersFilePath = path.join(__dirname, "users.json");

// Load courses data
const coursedata = JSON.parse(fs.readFileSync(coursesFilePath, "utf-8"));

// Page Routes
app.get("/", (req, res) => {
  res.redirect("/home");
});

app.get("/home", (req, res) => {
  res.render("home.ejs", { coursedata });
});

app.get("/about", (req, res) => {
  res.render("about.ejs");
});

app.get("/courses", (req, res) => {
  res.render("courses.ejs", { coursedata });
});

app.get("/privacypolicy", (req, res) => {
  res.render("privacy_policy.ejs");
});

app.get("/teams", (req, res) => {
  res.render("teams.ejs");
});

// Auth Routes
app.get("/login", (req, res) => {
  res.render("login.ejs", { error: req.query.error });
});

app.get("/signup", (req, res) => {
  res.render("signup.ejs", { error: req.query.error });
});

app.post("/signup", (req, res) => {
  const { name, email, password } = req.body;

  // Read existing users from users.json
  const users = JSON.parse(fs.readFileSync(usersFilePath, "utf-8"));

  // Redirect to login if email already exists
  const existingUser = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
if (existingUser) {
  return res.redirect("/login?error=User already exists. Please login.");
}

  // Increment ID by 1
  const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;

  const newUser = {
    id: newId,
    name,
    email,
    password,
  };

  users.push(newUser);
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));

  res.redirect("/login");
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Read existing users from users.json
  const users = JSON.parse(fs.readFileSync(usersFilePath, "utf-8"));

  // Find user by email
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  // If no account exists, redirect to signup
  if (!user) {
    return res.redirect("/signup?error=User dosent exists. Please signup.");
  }

  // If account exists, check password
  if (user.password !== password) {
    return res.render("login.ejs", { error: "Incorrect password. Please try again." });
  }

  // Login successful -> redirect to home
  res.redirect("/home");
});

app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});