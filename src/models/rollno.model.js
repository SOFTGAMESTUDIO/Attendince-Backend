import mongoose,{Schema} from "mongoose";

const rollnoSchem = new Schema({
    rollNo: {
        type : String,
        require: true,
    }
}, {timestamps : true})

export const RollNoGenerater = mongoose.model("RollNoGenerater", rollnoSchem)