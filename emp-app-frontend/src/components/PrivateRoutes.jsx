import React from 'react'
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoutes = () => {

    
    //get token
    let token=localStorage.getItem('logintoken')
    // logintoken (name used to store token) from localStorage.setItem('logintoken',res.data.token) [login.jsx]
    
    let verifyUser=false;
    if(token){
        verifyUser=true;
    }

    // Ternary operator 
    // <Outlet/> represents all the routes inside app.jsx 
    // verifyUser? <Outlet/>:<Navigate to={'/'}/>
    //if verifyuser true then display all routes else stay on login page
    // use this pvt route on main pages [navbar.jsx ]*/}


  return (
        verifyUser? <Outlet/>:<Navigate to={'/'}/>
  )
}

export default PrivateRoutes