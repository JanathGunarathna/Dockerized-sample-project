const mongoose =require('mongoose');

//user schema
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    createAt:{
        type:Date,
        default:Date.now
    }
})

module.exports= mongoose.model('User',userSchema);