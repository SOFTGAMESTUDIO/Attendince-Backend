import mongoose,{Schema} from "mongoose"


const attendanceSchema = new Schema({
userId: {
    type : Schema.Types.ObjectId,
    ref : "User"
},
  date : {
    type : String,
    require : True
  },

  timeIn : {
    type: String,
    require : True
  },

  timeOut :{
     type: String,
    require : True
  },

  markedBy : {
     type: String,
    require : True
    // face | manual | admin
  },
  location :{
    type: String,
    require : True
  },
  imageProofUrl : {
    type: String,
    require : True
  },
  status :{
    type: String,
    require : True
    // present | late | absent | excused
  }
}, {timestamps : true})

export const Attendence = mongoose.model("Attendence", attendanceSchema)