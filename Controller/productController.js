const db=require("../Model/productModel");

exports.createProduct=async (req,res)=>{
    try{
         let {name,price,image}=req.body;
        let data=await db.create({name,price,image});
        res.status(201).json({message:"product created successfully",data});
    }catch(err){
        res.status(400).json({message:err.message});
    }
}
exports.getProducts=async (req,res)=>{
    try{
        let data=await db.find();
        res.status(200).json({message:"product fetched successfully",data});
    }catch(err){
        res.status(404).json({message:"product not found"});
    }
}
exports.updateProducts=async (req,res)=>{
    try{
        let {id}=req.params;
        let {name,price,image}=req.body;
        let data=await db.findByIdAndUpdate(id,{name,price,image},{new:true});
        res.status(200).json({message:"products updated successfully",data});
    }catch(err){
        res.status(404).json({message:err.message});
    }
}
exports.deleteProducts=async (req,res)=>{
    try{
        let {id}=req.params;
    let data=await db.findByIdAndDelete(id);
    res.status(200).json({message:"product deleted successfully",data});
    }catch(err){
          res.status(200).json({message:"product deleted successfully",data});
    }
}