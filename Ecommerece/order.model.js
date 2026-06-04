import mongoose from "mongoose"
import { User } from "./user.model"

const orderItemSchema = new mongoose.Schema({
  productId : {
      type : mongoose.Schema.Types.ObjectId,
      ref : "Product"
  },
  quantity : {
    type : Number,
    required : true,
  }
})

const orderSchema = new mongoose.schema(
  {
    orderPrice : {
      type : Number,
      required : true,
    },

    customer : {
      type : mongoose.Schema.Types.ObjectId,
      ref : "User",
    },
    orderItems : {
        type : [orderItemSchema]
    },

    address : {
      type : String,
      required : true,
    },
    status : {
      type : String,
      enum : ["Pending","Cancelled", "Delivered"],
      default : "Pending",
    },

  }
  , {timestamps : true})

export const Order = mongoose.model("Order" , orderSchema)