const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const methodOverride = require("method-override");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
//for edit



const{v4: uuidv4}=require('uuid'); // creating new ids

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // changed from "public" to "views"
app.use(express.static(path.join(__dirname, "public"))); // fixed app.use()

// ✅ Corrected posts array (was using {} instead of [])
let posts = [
  {
    id:uuidv4(),
    username: "khushi",
    content: "What are some practical ways to stay consistent while learning coding every day?"
  },
  {
    id:uuidv4(),
    username: "rashi",
    content: "Is it worth pursuing a master's degree in computer science if I'm already working as a developer?"
  },
  {
    id:uuidv4(),
    username: "mummy",
    content: "How do working moms balance their careers and parenting without burning out?"
  },
  {
    id:uuidv4(),
    username: "papa",
    content: "What are the most important financial lessons to teach your kids early in life?"
  },
  {
    id:uuidv4(),
    username: "aditya",
    content: "What are some books that completely changed your perspective on life?"
  },
  {
    id:uuidv4(),
    username: "neha",
    content: "Why do people say failure is the best teacher? Can someone share a personal story?"
  },
  {
    id:uuidv4(),
    username: "ravi",
    content: "Which is better for career growth: working at a startup or a big tech company?"
  }
];
 // database for posts

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
}); // route creation and data passing,first api that brings data

app.get("/posts/new",(req,res)=>{
    res.render("new.ejs");
}); // this will create a form just to take input

app.post("/posts", (req, res) => {
    let { username, content } = req.body;
    const newid = uuidv4();
    posts.push({ id: newid, username, content }); // ✅ fixed key
    res.redirect("/posts");
});
// yus form se add kr doh new post and redirecting to main page

app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    res.render("show.ejs", { post }); 
});// this will create a link to open a particular post

// EDIT FORM
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => p.id === id);
  res.render("edit.ejs", { post });
});

// PATCH REQUEST edit form ki hi
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;
  let post = posts.find((p) => p.id === id);
  post.content = newContent;
  res.redirect("/posts");
});

//delete post
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});



app.listen(port, () => {
  console.log("listening to port: 8080");
});
