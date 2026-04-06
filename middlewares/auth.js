// auth, isStudent, isAdmin

const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.auth = async(req,res,next)=>{
    try{
        // extract jwt token
        // PENDING : other ways to fetch token
        console.log("cookies:", req.cookies);
        console.log("body:", req.body);
        console.log("auth header:", req.header("Authorization")); 

        const authHeader = req.header("Authorization");

        const token =
        req.cookies?.token ||
        req.body?.token ||
        (authHeader && authHeader.split(" ")[1]);
        
        
        if(!token || token === undefined){
            return res.status(401).json({
                success:false,
                message:"Token Not found",
            })
        };

        // Verify the token
        try{
            const payload = jwt.verify(token,process.env.JWT_SECRET);
            console.log(payload);

            req.user = payload;

        } catch(err){
            return res.status(401).json({
                success:false,
                message:"token is invalid",
            })
        }
        next();

    } catch(err){
        return res.status(401).json({
            success:false,
            message:"Something went wrong, while verifying the token",
        })
    }
}


exports.isStudent = async(req,res,next)=>{
    try{

        if(req.user.role !== "Student"){
            return res.status(401).json({
                success:false,
                message:"This is a protected route for Student",
            })
        }
        next();

    }
    catch(err){
        return res.status(500).json({
            success:false,
            message:"User Role is not matching",
        })
    }
}

exports.isAdmin = async(req,res,next)=>{
    try{
        
        if(req.user.role !== "Admin"){
            return res.status(401).json({
                success:false,
                message:"This is a protected route for admin",
            })
        }
        next();

    } catch(err){
        return res.status(500).json({
            success:false,
            message:"User Role is not matching",
        })
    }
}