import React, { useState } from 'react'
import bgimg from '../assets/bg1.jpg'

import "../App.css"
import SignInscreen from './SignInscreen';


const LoginScreen = () => {

    const [signin, setsignin] = useState(false);

    return (


        <div className=" loginscreen relative px-30  py-5 bg-black bg-cover text-white z-10 h-full">
        
            <div className='absolute inset-0 bg-cover  opacity-30'
             style={{ backgroundImage: `url(${bgimg})` }} >  </div>
   
            
            <div className='relative z-0'>
                <div className="flex justify-between items-center  ">
                    <div className="text-3xl font-bold  text-red-600">
                        NETFLIX
                    </div>
                    <div>
                        <select className="border pr-20 p-1 mr-2 border-gray-600 rounded">
                            <option className="text-black " value="English" >English</option>
                            <option className="text-black" value="Tamil">Tamil</option>
                            <option className="text-black" value="Hindi">Hindi</option>
                        </select>
                       
                       <button className=  " loginscreen_button fixed bg-[#e50914d3] px-5 py-1  border-0 rounded cursor-pointer text-[17px] font-semibold" onClick={() => setsignin(true)}>
                        Sign In</button>
                    </div>



                </div>

                <div className=" loginscreen_body py-30 flex flex-col items-center p- ">
                    {
                        signin? (
                          <SignInscreen/>
                        ) : 
                        (<>
                        <h1 className="text-5xl font-medium  mb-7.5 text-center"  >
                             Unlimited files, series and more
                        </h1>
                         <h1 className="  font-medium mb-7.5 text-[2rem]">Starts at Nok 99. Cancel and time</h1>
                         <p className='text-[1rem] font-normal' >Ready to watch? Enter to create or restart your membership.</p>
                         <div className="mt-5">
                             <form >
                             <input className="border pr-20 p-1 mr-2  h-7.5 w-6/12
                             max-w-[600px] outline-0 border-gray-600 rounded" type="email" placeholder="Email Addresss " />
                            
                             <button className= "bg-[#e50914d0] px-8 py-1  border-0 rounded font-medium cursor-pointer text-white text-[1rem] " onClick={ ()=>setsignin(true) }>Get Started </button>
                             </form>
                         </div> 
                            </>
                        )

                    }

                </div>
            </div>
        </div>

    );
};

export default LoginScreen


