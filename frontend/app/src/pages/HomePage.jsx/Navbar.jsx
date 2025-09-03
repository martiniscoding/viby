import React from "react";
import { IoHomeOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { FaVideo } from "react-icons/fa";
import { CiSquarePlus } from "react-icons/ci";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
function Navbar() {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => {
    return state.user;
  });
  return (
    <div className="bg-black  w-120 h-10 flex justify-between rounded-2xl p-[3px]  ">
      <Link to="/profile">
        <IoHomeOutline className="size-8 ml-2 text-white"></IoHomeOutline>
      </Link>
      <CiSearch className="size-8 font-bold  text-white"></CiSearch>
      <FaVideo className="size-8  text-white"></FaVideo>
      <CiSquarePlus
        onClick={() => {
          navigate("/upload");
        }}
        className="size-8 mr-2  text-white"
      ></CiSquarePlus>
      <img
        src={userData.photo.url}
        alt=""
        onClick={() => {
          navigate("/profile");
        }}
        className="size-8 rounded-full "
      />
    </div>
  );
}

export default Navbar;
