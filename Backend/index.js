
const express=require('express');
const env=require('dotenv');
const bodyParser=require('body-parser');




const { connectToDatabase } = require('./db/Connection');
const MovieRoutes=require("./routes/movie.routes")



const app=express();
env.config();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));



MovieRoutes(app);




const Port=process.env.PORT || 3000
app.listen(process.env.PORT,()=>{
    connectToDatabase();
    console.log(`Server is running on port ${Port}`);
});