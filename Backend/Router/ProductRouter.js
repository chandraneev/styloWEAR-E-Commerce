const express=require ('express');
const Router=express.Router();
const upload =require("../Config/Multer");
const {isLogin}=require("../Middleware/Auth");
const ProductController=require("../Controller/ProductController");

Router.get("/e-commerce",ProductController.Homeproduct);
Router.get("/men",ProductController.Menproduct);
Router.get("/women",ProductController.Womenproduct);
Router.get("/kids",ProductController.Kidsproduct);
Router.get("/ethnics",ProductController.Ethnicsproduct);
Router.get("/other-accessories",ProductController.OtherAccessoriesproduct);
Router.get("/productdetails/:id", isLogin, ProductController.Showproductdetails);
Router.post("/favourites", isLogin, ProductController.Addfavourites);
Router.get("/favourites", isLogin, ProductController.getfavourites);
Router.delete("/favourites/:favouriteid", isLogin, ProductController.deletefavourites);
Router.post("/cart", isLogin, ProductController.Addcart);
Router.get("/cart", isLogin, ProductController.getcart);
Router.delete("/cart/:productid", isLogin, ProductController.deletecart);
Router.get("/search", isLogin, ProductController.Searchproduct);
Router.post("/orders", isLogin, ProductController.Addorders);
Router.get("/orders", isLogin, ProductController.Getuserorders);

Router.post("/addproducts", isLogin, upload.array("images",3),ProductController.Addproduct);
Router.put("/edit-product-details/:productid", isLogin, ProductController.Editproductdetails);
Router.get("/admin-home", isLogin, ProductController.Getproduct);
Router.get("/admin-search", isLogin, ProductController.Adminsearchproduct);
Router.delete("/productdetails/:id", isLogin, ProductController.Deleteproduct);
Router.get("/admin-orders", isLogin, ProductController.Getadminorders);
Router.put("/orderstatus/:id",isLogin, ProductController.Editorderstatus);
Router.get("/admin-delivers", isLogin, ProductController.Getadmindelivers);

module.exports = Router;