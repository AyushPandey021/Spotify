import mongoose  from "mongoose"
const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required : true,
        uniqiue : true
    },
    fullname:{
        firstName:{type: String,required:true},
        lastName:{type:String,required:true}
    },
    password: {type:String ,required:()=>!this.googleId},
    googleId:{
        type:String
    },
    role:{
        type:String,
        enum:['user','artist'],
        default:'user'
    }
},{timestamps:true})

const userModel= mongoose.model('User',userSchema)