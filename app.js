const express = require('express');
const app = express();
const port = 3001;
const mongoose = require('mongoose');
app.use(express.urlencoded({extended: true}));
const Mydata = require('./models/mydataSchema');
app.set("view engine", "ejs");
app.use(express.static('public'));




app.get('/', (req, res) => {
  res.render("index");
});
app.get('/user/edit.html', (req, res) => {
  res.render("user/edit");
});
app.get('/user/add.html', (req, res) => {
  res.render("user/add");
});
app.get('/user/view.html', (req, res) => {
  res.render("user/view");
});


mongoose.connect("mongodb+srv://youuustalbi_db_user:HnwZvSmXJBOHWoMt@cluster0.o1zhei6.mongodb.net/all-data?appName=Cluster0")
.then(() =>{
  app.listen(port, () => {
    console.log(`http://localhost:${port}/`)
  });
}).catch(err =>{
 console.log("my eroor =>>>>>>>>",err);
});