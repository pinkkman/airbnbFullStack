const express =require('express');
const app=express();
const ejs=require('ejs');
const mongoose =require('mongoose');
const cookieParser=require('cookie-parser')
const path=require('path');
const methodOverride = require('method-override');
const ejsmate=require('ejs-mate');
const wrapAsync=require("./utils/wrapAsync")
const session=require('express-session');
const listings=require('./routes/listing')
const userRouter=require('./routes/user');
const passport=require('passport');
const localStrategy = require('passport-local');
const User=require('./models/user');

const flash=require('connect-flash');


app.use(cookieParser());
app.use(methodOverride('_method'));
app.set( "View engine" , "ejs");
app.set("views",path.join(__dirname,"views"));
app.engine("ejs",ejsmate);
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

//mongo setup
main()
.then((res)=>{
    console.log("Connected to DB");
}) .catch((err)=>{
    console.log("Something unexpected happened to connection");
});

async function main(){
mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}
//

const sessionOptions={
  secret:"super",
  resave:false,
  saveUninitialized:true,
    cookie:{
      expires: Date.now() + 7*24*60*60*1000,
        maxAge:Date.now() + 7*24*60*60*1000,
        httpOnly:true
    }
};

app.use(session(sessionOptions));
app.use( flash() );

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.listen(8080,()=>{
    console.log("Listening on port 8080")
})

//locals
app.use((req,res,next)=>{
    res.locals.success =req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})

app.use("/listings",listings);
app.use("/",userRouter);

app.get("/",(req,res)=>{
    res.send("oii oii blackballs");
})

app.get("/cook",(req,res)=>{
    res.cookie("yle","hoes"); //sending cookies
    res.send("dodo" );
})


app.get("/read",(req,res)=>{
    console.dir(req.cookies);
    res.send("done cookie");
})

// app.get("/try",async(req,res)=>{
//     let sample=new listing({
//         title:"random shi",
//         description:"ts a gurl",
//         price: 150,
//         location:"ohio",
//         country:"US"
//     });
//    await sample.save();
//     console.log("success");
//     res.send("done bhai");
// })
