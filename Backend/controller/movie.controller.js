const Movie=require("../models/movie.model")
const createMovie=async(req,res)=>{
    try{
       const movie=await Movie.create(req.body);
       return res.status(201).json({
           success:true,
           error:{},
           data:movie,
           message:'Sucessfully created a new movie'
       })  
    }catch(err){
        console.log(err);
        return res.status(500).json({
            success:true,
            error:err,
            data:{},
            messsage:"Somthing going wrong while creating the movie"
        })
    }
}

module.exports={createMovie}