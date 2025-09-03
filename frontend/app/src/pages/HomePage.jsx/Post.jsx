import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import getAllPost from "../../hooks/getAllPost";
import { FaRegHeart } from "react-icons/fa";
import { LiaCommentSolid } from "react-icons/lia";
import axios from "axios";
import { setAllPost } from "../../redux/postSlice";

function Post() {
  const [openComment , setopenComment]= useState(false)
  const [caption , setCaption]= useState()
  const dispatch = useDispatch()
  getAllPost();
  const [isLiked , setisLiked]= useState(false)
  const posts = useSelector((state) => {
    return state.post;
  });
  const user= useSelector((state)=>{
    return state.user
  })

  const likePost = async (post) => {
    try {
      const res = await axios.post(
        `http://localhost:8000/api/post/like/${post._id}`,
       {}, {
          withCredentials: true,
        }
      );
      const updatedPost = res.data.post
      console.log(updatedPost)
    
      const updatedAllPost= posts.allPost.map((p)=>{
        return  p._id==post._id?updatedPost:p
      })
    
      dispatch(setAllPost(updatedAllPost))
  
      
    } catch (e) {
      console.log(e.message);
    }
    
  };
  const postComment= async(post)=>{
      try{
        const res = await axios.post(`http://localhost:8000/api/post/comment/${post._id}`, {
          caption:caption
        },{
          withCredentials: true 
        })
        console.log(res.data.post)
        const updatedPost= posts.allPost.map((p)=>{
          return p._id==post._id?res.data.post:p
        })
        dispatch(setAllPost(updatedPost))
      }
      catch(error){
        console.log(error.message)
      }
    }
  return (
    <div className=" bg-white w-full min-h-screen rounded-4xl relative ">
      {posts.allPost && posts.allPost.length > 0 ? (
        posts.allPost.map((post) => {
          return (
            <div className="text-xl bg-white text-black m-4 shadow-2xl " key={post._id}>
              <div className="flex justify-between  p-3">
                <div className="flex  gap-2">
                  <img
                    src={post.media.url}
                    alt=""
                    className=" border-1  size-10 rounded-full"
                  />
                  <div>{post.author.name}</div>
                </div>
                <div>
                  <button className="bg-black rounded-3xl px-2 text-white font-medium ">
                    Follow
                  </button>
                </div>
              </div>
              <div className=" flex justify-center items-center">
                <img src={post.media.url} alt="" className="p-4 rounded-3xl" />
              </div>
              <div className="ml-6 flex gap-10">
                <div className="flex gap-2 items-center">
                  {
                    post.likes.includes(user.userData._id)?(
                      <div>
                          <FaRegHeart className="text-pink-600"
                    onClick={() => {
                      likePost(post);
                    }}
                  />
                      </div>

                    ):(
                      <div>
                        <FaRegHeart
                    onClick={() => {
                      likePost(post);
                    }}
                  />
                      </div>

                    )
                  }
                  <p>{post.likes.length}</p>
                </div>
                <div className="flex items-center">
                  <LiaCommentSolid onClick={()=>{
                    setopenComment(!openComment)
                  }} className="size-6 " />
                  <p>{post.commments.length}</p>
                </div>
              </div>
              <div className="flex items-center  gap-5 p-5">
                <p>{post.author.userName}</p>
                <p className="text-sm">{post.caption}</p>
              </div>
              {
                openComment && (
                  <div  className="ml-4 pb-3   ">
                    <div className="flex relative">
                      <img onChange={(e)=>{
                        setCaption(e.target.value)
                      }} src={post.author.photo.url} className=" absolute left-2 size-12 rounded-full" alt="" />
                       <input type="text" className="bg-black w-full rounded-2xl text-white h-[50px] text-center" placeholder="write comment " />
                    </div>
                    <div>
                     <button onClick={()=>{
                      postComment(post)
                     }} className="mt-3 bg-black text-white rounded-3xl border-2 px-3">Comment </button>
                    </div>
                  </div>
                )
              }
            </div>
           
          );
        })
      ) : (
        <div className="flex items-center justify-center text-bold text-red-500 text-xl">no post yet</div>
      )}
    </div>
  );
}

export default Post;
