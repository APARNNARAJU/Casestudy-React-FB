const express=require('express');
const router=express.Router();
router.use(express.json());
router.use(express.urlencoded({extended:true}))
const empmodel=require('../model/empModel')
const jwt=require('jsonwebtoken');

//Token verification
function verifytoken(req,res,next) {
    let token=req.headers.token;// from loginRoutes.js token:token });
    try {
        if(!token) throw 'Unauthorized access';//if token not there throw this err

        else{
            //create payload
            const payload=jwt.verify(token,'cloudfare');
            //(payload,'cloudfare') from loginRoutes.js 

            if(!payload) throw 'Unauthorized access';
            
            next();
        }
    } catch (error) {
        console.log(error);
    }
}
//Router APIs
router.get('/',verifytoken,async(req,res)=>{
    try{
        const data=await empmodel.find()
        res.status(200).send(data)
    }catch(error){

        res.status(500).send('Server error')
    }
})
router.post('/addemp',verifytoken,async (req,res) => {
    try{
        var item=req.body;
        const saveData= new empmodel(item)
        await saveData.save()
        res.status(200).send({ message: "New employee added successfully" })
    }catch(error){
        res.status(404).send('Error in data addition')
    }
})
//UPDATE BLOG
router.put('/edit/:id',verifytoken,async(req,res)=>{
    try {
        await empmodel.findByIdAndUpdate(req.params.id,req.body);
        res.status(200).send('Updated Sucessfully')
    } catch (error) {
        res.status(404).send('Data not update')
    }
})

// DELETE BLOG
router.delete('/delete/:id',verifytoken, async (req, res) => {
    try {
        const deletedBlog = await empmodel.findByIdAndDelete(req.params.id);
        if (!deletedBlog) {
            return res.status(404).send('employee not found');
        }
        res.status(200).send({ message: 'employee details deleted successfully' });
    } catch (error) {
        res.status(500).send('Error deleting employee info');
    }
});



module.exports=router;