import { AppBar, Box, Button, IconButton, TextField, Toolbar, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../axiosInterceptor';


const Login = () => {
       const locate=useNavigate()
    let[loginForm, setLoginForm]=useState({
      name:'',
      password:''
    })
    const inputHandler=(e)=>{
        setLoginForm({...loginForm,[e.target.name]:e.target.value})
    }
    const submitHandler = () => {
      console.log(loginForm);
      axiosInstance
        .post("http://localhost:5000/user/login", loginForm)
        .then((res) => {
          alert(res.data.message);
          if (res.data.token) {
            localStorage.setItem('logintoken',res.data.token)
            localStorage.setItem('role', res.data.role);
            alert("Login successful");
            if (res.data.role === "admin") {
              locate("/home");
            } else {
              locate("/home");
            } 
          }
          
        })
        .catch((error)=>{
          alert(error.message)
        })};
  return (
  <>

        <AppBar position="fixed" sx={{ backgroundColor:"#456359ff"}}>
        <Toolbar>
          
         <Typography variant="h5" style={{position:'relative',left:'600px'}} >
            CloudFare Employee
        </Typography>

        </Toolbar>
      </AppBar>


    <div style={{margin:'11% 30% 0% 30%', paddingTop:'30px', paddingBottom:'30px', textAlign:'center', backgroundColor:'#fdfdfdaa', border: "4px solid #3b6b67ff", borderRadius:"12px"}}>
      
  <Box
      // sx={{
      //   maxWidth:"600px",
      //   margin:'0 auto',
      //   background:"#f5f5f5",
      //   marginTop:"10%",
      //   padding:5
      //   }}
      >
        <Typography variant="h5">
            Login
        </Typography>
        <br/>
        <div>
            <TextField onChange={inputHandler} value={loginForm.name} label="name" name="name" />
        </div>
        <br/>
        <div>
            <TextField onChange={inputHandler} value={loginForm.password} label="Password" name="password" />
        </div>
        <br/>
        <Button 
        sx={{ backgroundColor: "#3b615e", color: "white", "&:hover": { backgroundColor: "#2a4745" } }}
        className='prim-btn' onClick={submitHandler} variant='contained'>Login</Button>
        </Box>
        <br/><br/><br/>
        </div>
        </>
  )
}

export default Login