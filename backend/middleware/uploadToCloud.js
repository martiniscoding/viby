import cloudinary from "../config/Cloudinary.config.js";

export const uploadToCloudinary = async (media, name) => {
      try {
        let cloudinaryResponse = {};
        cloudinaryResponse = await cloudinary.uploader.upload(
          media.tempFilePath,
          {
            folder: name,
            transformation: [
              { width: 600, height: 600, crop: "limit" },

              { quality: "auto" },

              { fetch_format: "auto" },
            ],
          }
        );
        if (cloudinaryResponse?.public_id && cloudinaryResponse?.secure_url) {
          cloudinaryResponse = {
            url: cloudinaryResponse.secure_url,
            public_id: cloudinaryResponse.public_id,
          };
          return cloudinaryResponse
        }
      } catch (e) {
        console.log(e.message);
      }
    };