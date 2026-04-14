const express=require("express");
const cors=require("cors");
const db=require("mongoose");
const routes=require("./Routes/productRoutes");

const app=express();
app.use(express.json());
app.use(cors());
app.use(routes);
db.connect("mongodb://localhost:27017/Products")

app.listen(3000,()=>{
    console.log("server is running on port 3000");
})