const db=require("mongoose");

const productDetails=new db.Schema({
    name:{
        required:true,
        type:String,
    },
    price:{
        required:true,
        type:Number,
    },
    image:{
        required:true,
        type:String,
    },
});

module.exports=db.model("product",productDetails);

