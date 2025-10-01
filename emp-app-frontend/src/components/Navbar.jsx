import { AppBar, Avatar, Box, Button, IconButton, Toolbar, Typography } from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {

  const navigate = useNavigate();
  const role = localStorage.getItem("role"); // 👈 get role from localStorage

  const handleLogout = () => {
    localStorage.removeItem("logintoken");
    localStorage.removeItem("role"); // also clear role
    navigate("/"); // redirect to login
  };

  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" sx={{ backgroundColor: "#6d8179ff" }}>
        <Toolbar>
        <Avatar alt="Remy Sharp" src="https://img.freepik.com/premium-vector/employee-icon_933463-1357.jpg" sx={{ mr: 2 }} />
          {/* <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton> */}
          <Typography variant="h6" component="div" sx={{ flexGrow: 3 }}>
            CloudFare-Employee
          </Typography>
          <Link to={'/home'}>
           <Button style={{color:'white'}}>Home</Button>
          </Link>

          {role==='admin'&&(
            <Link to={'/eform'}>
           <Button style={{color:'white'}}>Employee Form</Button>
          </Link>
          )}
          
           <Button > 
            <Link style={{color:'white'}} to='/' onClick={()=>{
              localStorage.removeItem('logintoken');
          }}>Logout</Link></Button>
        </Toolbar>
      </AppBar>
    </Box>
    </div>
  )
}

export default Navbar