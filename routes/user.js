const express = require('express');
const router = express.Router();
// const User = require('../models/User');

const {login,signup} = require('../Controllers/Auth');
const {auth,isStudent,isAdmin} = require('../middlewares/auth');

router.post("/login",login);
router.post("/signup",signup);

// Testing protected routes for middleware
router.get('/test',auth,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected Route for TESTS",
    })
});

// Protected Routes
router.get('/student',auth,isStudent, (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected Route for Students",
    })
});

router.get('/admin',auth , isAdmin, (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected Route for Admin",
    })
});

// router.get("/getemail", auth,async (req,res)=>{

//     try{
//         const id = req.user.id;
//         console.log("ID: ",id);
//         const user = await User.findById(id);
//         res.status(200).json({
//             success:true,
//             user:user,
//             message:"Welcome to the email Route",
//         })

//     } catch(err){
//         res.status(500).json({
//             success:false,
//             error:err,
//             message:"Code break.",
//         })
//     }
    
// })


module.exports = router;