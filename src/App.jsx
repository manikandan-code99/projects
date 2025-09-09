import { useEffect, useState } from 'react'
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css';
import HomeScreeen from './Pages/HomeScreeen'
import ProfileSceen from './Pages/ProfileSceen';
import LoginScreen from './Pages/LoginScreen';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout, selectUser } from './slice/UserSlice';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/firebase';


function App() {
const user= useSelector(selectUser);


  const dispatch =useDispatch();

  useEffect(() => {
    const unsubscribe= onAuthStateChanged
    (auth,(Userauth)=>{
      if(Userauth){
        dispatch(
          login({
            uid:Userauth.uid,
            email:Userauth.email
          })
        )
      }

      else{
        dispatch(logout());
      };
    });

    return unsubscribe;

  }, []);
  
  
  return (
  
     <div  className='app'>
        <Router>
           {
            !user ? (
              
              <LoginScreen
              /> )
            :
              (
                <Routes>
                  <Route path='/profile'  element={<ProfileSceen/>}/>
                  
                  <Route path='/' element={<HomeScreeen/>}/>
                </Routes>
              )



            }
        </Router>
       

    </div >
   
  );
};

export default App
