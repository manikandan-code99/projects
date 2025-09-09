import React, { useState } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth"
import { auth } from '../firebase/firebase'




const SignInscreen = () => {


  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")


  const register = (e) => {
    e.preventDefault();
    createUserWithEmailAndPassword(auth, email, password)
      .then((authUser) => {
        console.log(authUser)

      })
      .catch((err) => {

        alert(err.message)
      });

    }
    const signIn = (e) => {
      e.preventDefault();
      signInWithEmailAndPassword(auth, email, password)
        .then((authUser) => {
          console.log(authUser)

        })
        .catch((err) => {

          alert(err.message)
        });

    };
    return (


      <div className='signinscreen min-w-[30rem] p-14 ml-auto mr-auto bg-[rgba(0,0,0,0.85)] hover:cursor-pointer rounded-2xl'>
        <form className='grid'>

          <h1 className='text-left font-semibold text-2xl'>Sign In</h1>

          <input type="email"
            value={email}
            placeholder='Email'
            onChange={(e) => setemail(e.target.value)}
            className='outline-0 mt-7.5 h-10 mb-3.5
        border-0 rounded-s bg-black  border-b    px-1.5 py-3.5'/>

          <input type="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
            className='outline-0 h-10 mb-3.5 border-0 border-b rounded-s bg-black px-1.5 py-3.5'
            placeholder='Password' />

          <button type='submit'
            onClick={signIn}
            className='px-3 py-4 text-[1.3rem] border-0 cursor-pointer text-white rounded-2xl bg-[#e50914ce] font-medium mt-5 h-[60px]'>
            Sign In
          </button>

          <h4 className='text-left mt-7.5' >
            <span className='signinscreen_gray text-gray-500'>
              new to netflix  ?
            </span><span className='singinscreen_link  hover:underline' onClick={register}>
              Sign Up Now
            </span></h4>

        </form>
      </div>
    )
  }

  export default SignInscreen
