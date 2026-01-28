const mongoose=require('mongoose');
const initData=require('./data.js');
const listing=require('../models/listing.js');
// const { insertMany } = require('../models/listing');


//mongo setup
main()
.then((res)=>{
    console.log("Connected to DB");
}) 
.catch((err)=>{
    console.log("Something unexpected happened to connection");
});
async function main(){
mongoose.connect('mongodb://127.0.0.1:27017/airbnb');
}
//

const initDB= async()=>{
    await listing.deleteMany({});
    initData.data= initData.data.map((obj)=>({...obj,
        owner:"68d035bcb9fbe98a7f9f42d6"}));

    await listing.insertMany(initData.data);
console.log("data initialized");
}

initDB();