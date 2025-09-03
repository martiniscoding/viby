import cloudinary from "../config/Cloudinary.config.js";

export const uploadVideoToCloudinary = async (media, name) => {
  try {
    let cloudinaryResponse = {};
    cloudinaryResponse = await cloudinary.uploader.upload(media.tempFilePath, {
      folder: name,
      resource_type: "video",
      transformation: [
        { aspect_ratio: "9:16", crop: "fill" }, // Reel ka standard aspect ratio
        { quality: "auto" }, // Auto compression
        { fetch_format: "mp4" }, // Universal supported format
      ],
    });
    if (cloudinaryResponse?.public_id && cloudinaryResponse?.secure_url) {
      cloudinaryResponse = {
        url: cloudinaryResponse.secure_url,
        public_id: cloudinaryResponse.public_id,
      };
      return cloudinaryResponse;
    }
  } catch (e) {
    console.log(e.message);
  }
};
