import mongoose from "mongoose"

const connectDB = async() => {
    try{
        await mongoose.connect(`${process.env.MONGO_URI}/ekart`)
        console.log('mongoDB connected successfully')

    } catch (error){
        console.log("Mongo connection failed:",error);
    }
}

export default connectDB