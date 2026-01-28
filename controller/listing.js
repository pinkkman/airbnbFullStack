const listing=require("../models/listing");
const review=require("../models/review")

module.exports.index=async(req,res)=>{
const allListings=await listing.find({});
res.render("listings/index.ejs",{allListings})
}

module.exports.renderNew=(req,res)=>{
    res.render("listings/new.ejs");
}

module.exports.show=async(req,res)=>{
    let {id}=req.params;
    let hotel=await listing.findById(id).populate('reviews').populate("owner");
    console.log(hotel);
    res.render("listings/show.ejs",{hotel});
}

module.exports.new=async(req,res)=>{
    let{title,description,price,location,country,image}=req.body;
    let newdata=new listing({
        title: title,
        description: description,
        price: price,
        location: location,
        country: country,
        image: {
            url: image
        }})
    await newdata.save();
    req.flash("success","new listing created");
    res.redirect("/listings");
}

module.exports.renderEdit=async(req,res)=>{
    let {id}=req.params;
    let data=await listing.findById(id);
    res.render("listings/edit.ejs",{data});
}

module.exports.update=async(req,res)=> {
    let {id} = req.params;
    let {title, description, price, location, country, image} = req.body;
    await listing.findByIdAndUpdate(id,
        {
            title: title, description: description, price: price, location: location,
            country: country, image: {
                url: image
            }
        })
    res.redirect("/listings");
}

module.exports.delete=async(req,res)=>{
    let {id}=req.params;
    await listing.findByIdAndDelete(id);
    res.redirect("/listings");
};

//needs to be fixed
module.exports.add=async(req,res)=>{
    let {id}=req.params;
    let Listing = await listing.findById(id);
    let newReview=new review(req.body.reviews);
    Listing.reviews.push(newReview);
    await newReview.save();
    await Listing.save();
    console.log("new review saved");
    res.redirect(`/listings/${id}`)
};

