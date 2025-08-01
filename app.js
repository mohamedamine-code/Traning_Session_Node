const express = require('express')
const app = express()
const port = 3005
const mongoose = require('mongoose');

app.get('/', (req, res) => {
  res.sendFile("Views/index.html", { root: __dirname })
})


mongoose.connect('mongodb+srv://mohamedcreateur09:dev123@cluster0.wkeom4m.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
.then(() => {
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
})
 })
.catch((err) => {
  console.log("The error is : " + err);
});
