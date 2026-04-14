const express=require("express");
const { createProduct, getProducts, updateProducts, deleteProducts } = require("../Controller/productController");

const routes=express.Router();

routes.post("/createProducts",createProduct);
routes.get("/getProducts",getProducts);
routes.put("/updateProducts/:id",updateProducts);
routes.delete("/deleteProduct/:id",deleteProducts);

module.exports=routes