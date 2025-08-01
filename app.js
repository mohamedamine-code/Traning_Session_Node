const express = require('express')
const app = express()
const port = 3005
const mongoose = require('mongoose');
const Articale = require("./Models/artical");


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.sendFile("Views/index.html", { root: __dirname })
})


mongoose.connect('mongodb+srv://mohamedcreateur09:dev123@cluster0.wkeom4m.mongodb.net/yoo?retryWrites=true&w=majority&appName=Cluster0').then(() => {
    app.listen(port, () => {
      console.log(`http://localhost:${port}`);
    })
  }).catch((err) => {
    console.log("The error is : " + err);});
    app.get("/index",(req,res)=>{
      res.send("<h1>wowo is great day</h1>");
    })

app.post("/all-articls", (req, res) => {
  console.log(req.body);
  const artical = new Articale(req.body);
  artical.save().then(() => {
    res.redirect("/index");
  }).catch((err) => {
    console.log("the erreur is : " + err);
  })
});
