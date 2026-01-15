
const express=require('express');
const app=express();
const env=require('dotenv');
const bodyParser=require('body-parser');
const { connectToDatabase } = require('./db/Connection');

env.config();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.listen(process.env.PORT,()=>{
    connectToDatabase();
    console.log(`Server is running on port ${process.env.PORT}`);
});