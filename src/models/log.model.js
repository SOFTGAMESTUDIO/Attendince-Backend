import mongoose, {Schema} from "mongoose";

const logSchema = new Schema({
  userId : {
     type : Schema.Types.ObjectId,
     ref: "User"
  },
  action : {
    type: String,
    require : true
  },
  message :{
    type: String,
    require : true
  }
}, {timestamps : true})

export const Log = mongoose.model("Log", logSchema)