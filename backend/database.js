import mongoose from 'mongoose';

const dbConnect = async ()=>{
   await mongoose.connect(process.env.DB_URL)
   .then(()=>{
    console.log("Db connected successfully");
   })
   .catch((error)=>{
        console.log(error);
   })
}

export default dbConnect;

