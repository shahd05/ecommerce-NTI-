import { model, Schema } from "mongoose";

const userSchema = new Schema(
  {
    name :{type: String } ,  
    email : { type: String, lowercase: true },
    password : String ,
    role: { 
        type: String, 
        enum: ["user", "admin"], 
        default: "user" 
    },
    isConfirmed: {
         type: Boolean,
          default: false },
  },
  { timestamps: true ,
     versionKey: false 
  } //created at , updated at
);
export const userModel = model("User", userSchema);
