const express=require('express');
const router=express.Router();
router.use(express.json());
router.use(express.urlencoded({extended:true}))
const loginmodel=require('../model/loginModel')
const jwt=require('jsonwebtoken');
router.post("/login",async(req,res)=>{
try {
  console.log(req.body)
    const user = await loginmodel.findOne({ name: req.body.name });
    console.log(user);
    
    if (!user) {
        res.status(404).send({ message: "User not found" });
      } 
    else {
        if (user.password === req.body.password) {
          const payload={name:user.name,password:user.password,role: user.role}
          const token = jwt.sign(payload, 'cloudfare', { expiresIn: '1h' });
          // res.json({ token, role: user.role });
          res.status(200).send({ message: "Login successful",token:token,role: user.role });
        } else {
          res.status(401).send({ message: "Invalid credentials" });
        }
      }
    } catch (error) {
      console.log(error);
      res.status(500).send("server error");
    }
})
module.exports=router;