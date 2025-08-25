import React from 'react'
import { IoHomeOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { FaVideo } from "react-icons/fa";
import { CiSquarePlus } from "react-icons/ci";
import { Link } from 'react-router-dom';
function Navbar() {
  return (
    <div className='bg-black  w-120 h-10 flex justify-between rounded-2xl p-[3px]  '>
       <Link to='/profile'><IoHomeOutline className='size-8 ml-2 text-white'></IoHomeOutline></Link>
       <CiSearch className='size-8 font-bold  text-white'></CiSearch>
       <FaVideo className='size-8  text-white'></FaVideo>
       <CiSquarePlus className='size-8 mr-2  text-white'></CiSquarePlus>
    </div>
  )
}

export default Navbar