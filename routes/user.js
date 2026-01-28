const express=require('express');
const passport=require("passport")
const router=express.Router();
const User=require('../models/user');
const {saveRedirectUrl} = require("../middleware");

router.route("/signup")
    .get((req,res)=>{
        res.render("users/signup.ejs")})
    .post(async(req,res,next)=>{
            let {username ,email, password}=req.body;
            const newUser=new User({email,username});
            const registeredUser=await User.register(newUser,password);
            console.log(registeredUser);
            req.login(registeredUser,(err)=>{
                if(err) return next(err)
                req.flash("welcome", "new user registered");
                res.redirect("/listings");
            })
        })

router.route("/login")
    .get((req,res)=>{
res.render("users/login.ejs");
})
    .post(saveRedirectUrl,
    passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash:true
    }),
    async(req,res)=>{
        req.flash("success","welcome");
        res.redirect(res.locals.redirectUrl);
    })



router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged in!");
        res.redirect("/listings")
    })
})

module.exports=router;