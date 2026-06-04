const express = require('express');
const app = express();
const port = 3001;
const mongoose = require('mongoose');
app.use(express.urlencoded({extended: true}));
const Mydata = require('./models/mydataSchema');
app.set("view engine", "ejs");
app.use(express.static('public'));
app.get('/', (req, res) => {
  // res.sendFile('./views/home.html', {root: __dirname});
  Mydata.find().then((result)=>{
    console.log("my data is", result);
    res.render('home', {arr: result});
  }).catch((error)=>{
    console.log("my error is",error);
  })
});

mongoose.connect("mongodb+srv://youuustalbi_db_user:HnwZvSmXJBOHWoMt@cluster0.o1zhei6.mongodb.net/all-data?appName=Cluster0")
.then(() =>{
  app.listen(port, () => {
    console.log(`http://localhost:${port}/`)
  });
  
}).catch(err =>{
 console.log("my eroor =>>>>>>>>,",err);
});


app.post('/',(req, res)=>{
  console.log(req.body);
  const Article = new Mydata(req.body);
  Article.save().then(()=>{
    res.redirect('/')
  }).catch((error)=>{
    console.log("my error is", error);
  })
 

});
