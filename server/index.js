//Import the thr libraries - express - mongoose - cors
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv=require("dotenv");

dotenv.config();  

const app = express();
app.use(cors());
app.use(express.json());

//connect to MongoDB
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected."))
  .catch(err => console.log(err));


//create a Model
const person = mongoose.model("Person",{name: String, age: Number},"person");

//Read all the people
app.get("/",async(req,res) =>{
    const people=await person.find();
    res.json(people);
});


//Add new people
app.post("/",async(req,res)=>{
    const newPerson = await person.create(req.body);
    res.json(newPerson);
})

//Update People
app.put("/:id",async(req,res)=>{
    const update = await person.findByIdAndUpdate(req.params.id,req.body,{new: true});
    res.json(update);
});

//Delete People
app.delete("/:id",async(req,res)=>{
    await person.findByIdAndDelete(req.params.id);
    res.json({message:"Person Deleted"});
})
const PORT=process.env.PORT||5000;

//Connection
app.listen(PORT,() =>{
    console.log(`server is running on http://localhost:${PORT}`)
})