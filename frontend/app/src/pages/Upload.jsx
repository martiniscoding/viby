import axios from "axios";
import React, { useRef, useState } from "react";
import toast from "react-hot-toast";
import { CiSquareAlert, CiSquarePlus } from "react-icons/ci";
import { FaBackward } from "react-icons/fa6";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setPostData } from "../redux/postSlice";

function Upload() {
const {postData}= useSelector((state)=>{
  return state.post
})
const dispatch= useDispatch()

  const navigate = useNavigate();
  const [backendimage, setbackendimage] = useState();
  const [uploadedPhoto, setuploadedphoto] = useState(false);
  const [uploadedVideo, setuploadedVideo] = useState(false);
  const [loop, setloop] = useState();
  const inputRef = useRef();
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file.type.includes("image")) {
      setuploadedphoto(true);

      setbackendimage(file);
      setFrontendImage(URL.createObjectURL(file));
    }
    if (file.type.includes("video")) {
      setuploadedVideo(true);
      setloop(URL.createObjectURL(file));
    }

    console.log(file);
  };
  const [caption, setcaption] = useState("");
  const [frontendImage, setFrontendImage] = useState();
  let [select, setSelect] = useState("post");
  const uploadPost = async () => {
    const formData = new FormData();
    formData.append("media", backendimage);
    formData.append("mediaType", "image");
    formData.append("caption", caption);
    try {
      const res = await axios.post(
        "http://localhost:8000/api/post/upload",
        formData,
        {
          withCredentials: true,
        }
      );
      toast.success(res.data.msg);
      console.log(res.data.post)
      dispatch(setPostData(res.data.post))

      navigate("/");
      console.log(res.data.post);
    } catch (error) {
      toast.error(error.response.data.msg);
    }
  };
  return (
    <div className="bg-black h-screen w-screen p-10 text-white">
      <div
        className="flex gap-4 items-center text-xl font-bold"
        onClick={() => {
          navigate(-1);
        }}
      >
        <IoMdArrowRoundBack className="text-2xl " />
        <p> Upload Media</p>
      </div>
      <div className="flex items-center justify-center mt-5">
        <div className="w-[30%] bg-white rounded-full h-20 text-black flex items-center justify-center gap-20">
          <div
            onClick={() => {
                setuploadedVideo(false)
                setuploadedphoto(false)
              setSelect("post");
            }}
            className={`className='m-3 p-2 px-7 rounded-full duration-500 ${
              select == "post" ? `bg-black text-white` : ``
            }`}
          >
            Post
          </div>
          <div
            onClick={() => {
                setuploadedVideo(false)
                setuploadedphoto(false)
              setSelect("loop");
            }}
            className={`className='m-3  p-2 px-7 rounded-full duration-500 ${
              select == "loop" ? `bg-black text-white` : ``
            }`}
          >
            Loop
          </div>
          <div
            onClick={() => {
               setuploadedVideo(false)
                setuploadedphoto(false)
              setSelect("story");
            }}
            className={`className='m-3  p-2 px-7 rounded-full duration-500  ${
              select == "story" ? `bg-black text-white` : ``
            }`}
          >
            Story
          </div>
        </div>
      </div>
      <div className=" flex-col flex items-center justify-center mt-10 ">
        <div
          onClick={() => {
            inputRef.current.click();
          }}
          className="hover:bg-gray-900 bg-gray-700 w-1/4 h-100 rounded-4xl  items-center justify-center text-2xl text-white  flex flex-col"
        >
          <input
            type="file"
            className="hidden"
            ref={inputRef}
            onChange={handleImage}
          />
          {frontendImage && (
            <img src={frontendImage} alt="" className="size-50" />
          )}
          {uploadedVideo && (
            <video controls autoplay muted loop src={loop}></video>
          )}
          <CiSquarePlus className="size-10"></CiSquarePlus>
          <div className="font-bold">upload {select}</div>
        </div>
        {uploadedPhoto && (
          <div className="flex flex-col items-center justify-center ">
            <div>
              <input
                onChange={(e) => {
                  setcaption(e.target.value);
                }}
                type="text"
                className="w-100 p-3 mt-4 border border-white bg-black text-white rounded-full "
              />
            </div>
            <div className="mt-5">
              <button
                onClick={uploadPost}
                className="bg-white rounded-full w-30 text-black font-bold "
              >
                upload post
              </button>
            </div>
          </div>
        )}
        {uploadedVideo && (
          <div className="flex flex-col items-center justify-center ">
            <div>
              <input
                onChange={(e) => {
                  setcaption(e.target.value);
                }}
                type="text"
                className="w-100 p-3 mt-4 border border-white bg-black text-white rounded-full "
              />
            </div>
            <div className="mt-5">
              <button onClick={postLoop} className="bg-white rounded-full w-30 text-black font-bold ">
                upload loop
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Upload;
