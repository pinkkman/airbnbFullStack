const express =require('express');
const wrapAsync=require("../utils/wrapAsync")
const Listing =require('../models/listing.js');
const Review =require('../models/review.js');
const router=express.Router();
const {isLoggedIn}=require('../middleware')
const listingController=require("../controller/listing")

router.route ("/")
    .get(wrapAsync(listingController.index))


router.route("/new")
    .get(isLoggedIn,wrapAsync(listingController.renderNew))
    .post(listingController.new);


router.route("/:id")
    .get(listingController.show)
    .put(isLoggedIn,listingController.update)
    .delete(isLoggedIn,listingController.delete)


router.get("/:id/edit",isLoggedIn,listingController.renderEdit)


//jitna DB ka kaam hai async await me hoga!!
router.post("/:id/reviews",wrapAsync(listingController.add))


module.exports=router;