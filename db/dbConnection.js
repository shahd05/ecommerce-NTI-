import mongoose from "mongoose";


export const dbConnection = mongoose.connect('mongodb+srv://walidelboshy77:kqpGUJ118APEgxad@cluster0.w4j5kt0.mongodb.net/ecommerce_NTI2').then(()=> console.log("db Connected")
).catch((err)=> console.log(err)
)