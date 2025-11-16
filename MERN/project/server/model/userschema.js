
import mongoose from 'mongoose';

const userschema=new mongoose.Schema({
    firstname:{
        type:String,
        required:true,
        trim:true,
        min:5,
        max:10,

    },
    lastname:{
        type:String,
        trim:true,
        required:true,
        min:5,
        max:10,

    },
    username:{
        type:String,
        trim:true,
        required:true,
        lowercase:true,
        unique:true,
        index:true,

    },
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        unique:true,

    },
    password:{
         type:String,
        required:true,
       
        
        

    },
    phone:{
        type:Number,
        required:true,
        
    }


});
const user=mongoose.model(user,userschema);
export default user;