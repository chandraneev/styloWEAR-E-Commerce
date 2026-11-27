const express=require ('express');
const Router=express.Router();
const ContactController=require("../Controller/Contactcontroller");
const {isLogin}=require("../Middleware/Auth");

Router.post("/contactus", isLogin, ContactController.UsercontactUs);

Router.post("/admin-contactus", isLogin, ContactController.AdmincontactUs);

module.exports=Router;