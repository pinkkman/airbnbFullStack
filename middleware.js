module.exports.isLoggedIn= (req,res,next)=>{if(!req.isAuthenticated()){
    req.session.redirectUrl=req.originalUrl; //inbuilt
    req.flash("error","please login first");
    return res.redirect("/login")
}
next();
}


module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    } else{
        res.locals.redirectUrl="/listings"
    }
    next();
}

