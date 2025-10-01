const mongoose =require('mongoose');
const schema=mongoose.Schema({
    name:String,
    designation:String,
    location:String,
    salary:String
})
const empData=mongoose.model('employee',schema);
module.exports=empData;