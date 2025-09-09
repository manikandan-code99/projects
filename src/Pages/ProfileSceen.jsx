import React from 'react'
import'../App.css'
import Navhomeb from '../component/Navhome'
import { useSelector } from 'react-redux'
import { selectUser } from '../slice/UserSlice'
import Navhome from '../component/Navhome'
import avatar from '../assets/Netflix-avatar.png'
import{signOut}from 'firebase/auth'
import { auth } from '../firebase/firebase'


const ProfileSceen = () => {
const user= useSelector(selectUser);

const logout=()=>{
  signOut(auth);
};

  return (
   
    <div className="profilescreen h-screen text-white">
      <Navhome/>
      <div className="profilescreen_body 
      flex flex-col w-[50%] ml-auto mr-auto pt-[8%] max-w-[800px]">
      <h1 className='text-6xl  font-normal  border border-[#282c2d] border-solid mb-5'>Edit Profile</h1>
      <div className="profilescreen_info flex">
        <img src={avatar} 
         alt="logo"
          className='na-avatar h-[100px]'/>
      
       <div className="profilescreen_details ml-6 flex-1 text-white  ">
        <h2 className=' bg-gray-400 p-3.5 text-[15px]  pl-5'>{user.email}</h2>
        <div className="profilescreen_plans mt-5 ">
          <h3 className='border-b  border-solid border-[#282c2d]  pb-2.5'>plans</h3>
          <button className="profilescreen_signout  px-2.5 py-5 text-white mt-[5%] border-0
           w-full bg-[#e50914] cursor-pointer  " 
          onClick={logout}>
          
            Sign Out
          </button>
        </div>

       </div>
      </div>



      </div>

    </div>
  )
}

export default ProfileSceen
