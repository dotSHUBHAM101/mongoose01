import mongoose from "mongoose"

const userSchema = new mongoose.Schema 

(
  {
  userName : {
    type : String,
    required : true,
    unique : true,
    lowercase : true
  },
  email : {
    type  : String,
    required : true,
    unique : true,
    lowercase : true,
  },

  isActive : Boolean,
  

  password : {
    type : [String , "pass must contain only string values"],
    reqired : true,

  }

}, {timestamps : true}
), 

export const User = mongoose.model("User" , userSchema);