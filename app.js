// console.log("hello all")

import express from "express";

const app = express();

const PORT = 5000;

app.get("/", (req, res) => {
res.send("Hello Global Students");
}); 


app.get("/login", (req, res) => { 
    
    res.send ("This is Login Page");

});

// In simple app has 2 params

// Method ==> HTTP Mothods GET, POST, PUT,

// 1. Route => "/"

// 2. (req, res)=>() arrow function

app.listen(PORT, ()=>{
 console.log("Server is Running");
 });
