import mongoose from 'mongoose';
import { DB_NAME } from '../constants.js'; // Adjust path if needed

const DB_CONNECT = async () => {
    try {
        // Fallback directly to your known working string if process.env fails to read
        const connectionString = process.env.MONGODB_URI || "mongodb+srv://yuvrajnayak3011_db_user:jM0vy8GEeNQR1mMC@cluster0.3xfxd9u.mongodb.net";
        
        const connectionInstance = await mongoose.connect(`${connectionString}/${DB_NAME}`);
        console.log(`\n✅ MongoDB Connected Successfully!!`);
        console.log(`🖥️  DB Host: ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("\n❌ MONGODB connection error: ", error);
        process.exit(1);
    }
};

export default DB_CONNECT;