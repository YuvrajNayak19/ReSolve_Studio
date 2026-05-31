import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({ 
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
    api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET 
});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;
        
        // 1. Upload the temporary local file to Cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",
            folder: "resolve_studio_avatars"
        });

        // 2. Check if the file exists locally, then delete it ONCE
        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
            console.log("🧹 Local temp file cleaned up safely.");
        }
        
        // 3. Return the cloud URL data back to the controller
        return response;

    } catch (error) {
        // If the cloud upload fails, clean up the local file anyway so it doesn't get stuck
        if (localFilePath && fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
        console.error("Cloudinary upload error:", error.message);
        return null;
    }
};

export { uploadOnCloudinary };