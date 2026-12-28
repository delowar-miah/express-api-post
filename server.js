const express = require('express');
const path = require('path');

const posts=require('./routes/posts');
const logger = require('./middleware/logger');
const app = express();
const port = process.env.PORT || 8000;

//setup a static folder
app.use(express.static(path.join(__dirname,'public')));
//body parser midleware

app.use(express.json());
app.use(express.urlencoded({extended:false}));

//app logger
app.use(logger);


//Route
app.use('/api/posts',posts)
//HTML pages
app.get('/home',(req,res)=>{
console.log('Home page requested');
res.sendFile(path.join(__dirname,'public','index.html'));
});

app.get('/about',(req,res)=>{
    res.sendFile(path.join(__dirname,'public','about.html'));
});

app.listen(port, ()=> console.log(`Server is running on port ${port}`));