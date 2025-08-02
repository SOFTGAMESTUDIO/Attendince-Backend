import mongoose, {Schema} from "mongoose";

const departmentSchema = new Schema({
  name : {
       type : String,
       require :true
  },
  code :{
       type : String,
       require :true
  },

  headOfDepartment: {
       type : Schema.Types.ObjectId,
       ref: "User"
  }
},{
    timestamps: true
})

export const Depart = mongoose.model("Depast" , departmentSchema)