import React, { useEffect, useState } from 'react'

import logo from '../assets/netflix-1.png'
import avatar from '../assets/Netflix-avatar.png'
import '../App.css'
import { useNavigate } from 'react-router-dom'


const Navhome = () => {
    const [show,setshow]=useState(false);

    const transitionNavbar=()=>{
        if (window.scrollY > 100){
            setshow(true);
        }
        else{
            setshow(false);
        }
    };

    useEffect(()=>{
        window.addEventListener("scroll",transitionNavbar);


        return()=> {window.removeEventListener ("scroll",transitionNavbar);
         
      }
    },[]);
 useEffect(()=>{
        if(show==true){
        document.getElementById("nav").style.backgroundColor='black'
        
            }
     else if(show==false) {
        document.getElementById("nav").style.backgroundColor='transparent'

           };
    },[show]);
    
    
    
   
console.log(show);
 
    const navigate=useNavigate();
    

  return (

   <div className={`nav  nav_close`} id='nav' >

   
        <div className='nav-con flex justify-between '>
          <img src={logo} alt="pic"  onClick={(()=>navigate("/"))}className='nav-logo  h-10 w-40 fixed top-2.5 left-0  pl-5 object-contain cursor-pointer '/>
      

          <img src={avatar}  alt="logo" onClick={(()=>navigate("/Profile"))} className='na-avatar fixed right-5  h-6 w-6 cursor-pointer '/>

         </div> 

   </div>
   
  )
 
}

export default Navhome
