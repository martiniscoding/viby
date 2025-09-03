import { success } from "zod";
import User from "../models/user.model.js";
import cloudinary from "../config/Cloudinary.config.js";

export const getCurrentUser = async (req, res) => {
  try {
    const id = req.id;
    const searchUser = await User.findById(id).populate("posts loops");
    if (!searchUser) {
      return res.status(400).json({
        msg: "no user found",
      });
    }
    res.status(200).json({
      success: true,
      user: searchUser,
    });
  } catch (error) {
    console.log(`get current user error ${error.message}`);
  }
};

export const getAllusers = async (req, res) => {
  const allUsers = await User.find({
    _id: {
      $ne: req.id,
    },
  }).select("-password ");

  return res.status(200).json({
    success: true,
    allusers: allUsers,
  });
};

export const updateProfile = async(req,res) => {
    const name = req.body?.name
    const userName = req.body?.userName
  
    
  const photo = req.files?.photo;
  console.log(req.files)
  let cloudinaryResponse = {};

  if (photo) {
    const oldUser = await User.findById(req.id);
  
    // Agar purana photo ka public_id hai to delete karo
      if (oldUser?.photo?.public_id) {
      await cloudinary.uploader.destroy(oldUser.photo.public_id);
  }
      cloudinaryResponse = await cloudinary.uploader.upload(
        photo.tempFilePath,
        {
          folder: "PROFILE_PHOTO",

          transformation: [
            { width: 300, height: 300, crop: "limit" },

            { quality: "auto" },

            { fetch_format: "auto" },
          ],
        }
      );
     
  } // Prepare updated data
  const currentUser= await User.findById(req.id)
  const updatedData = {
    name: name|| currentUser.name  ,
    userName: userName || currentUser.userName,
  
  };

  if (cloudinaryResponse?.public_id && cloudinaryResponse?.secure_url) {
        updatedData.photo={
            url:cloudinaryResponse.secure_url,
            public_id:cloudinaryResponse.public_id
        }
  } // Update user in database

  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.id,

      updatedData,

      {
        new: true,

        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,

      msg: "Profile updated successfully",

      profile: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,

      msg: `Database update failed: ${error.message}`,
    });
  }
};

export const getProfile = async(req,res)=>{
    const username= req.params.username
   const user = await User.findOne({
    userName:username
   })
    res.status(200).json({
        user:user
    })
}