const express = require("express");
const mongoose = require("mongoose");

const app = express();

// MongoDB connection
mongoose.connect("mongodb+srv://khusbusa458_db_user:7BAOTa0nFINPGdgr@cluster0.6scukxo.mongodb.net/")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


// Schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String
});

// Model
const User = mongoose.model("User", userSchema);


// CREATE 
app.get("/create", async (req,res)=>{
  const user = new User({
    name: "Khusbu",
    age: 21,
    email: "khusbu@gmail.com"
  });

  const data = await user.save();
  res.json(data);
});


// READ
app.get("/users", async (req,res)=>{
  const data = await User.find();
  res.json(data);
});


// UPDATE
app.get("/update", async (req,res)=>{
  const data = await User.findOneAndUpdate(
    {name:"Khusbu"},
    {age:22},
    {new:true}
  );
  res.json(data);
});


// DELETE
app.get("/delete", async (req,res)=>{
  const data = await User.findOneAndDelete({name:"Khusbu"});
  res.json(data);
});


app.listen(3000, ()=>{
  console.log("Server running on port 3000");
});