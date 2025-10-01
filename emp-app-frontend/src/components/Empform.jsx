import { Box, Button, TextField, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react'
import './Style.css'
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../../axiosInterceptor';

const Empform = (eform) => {

    const [form,setform]=useState(
        {name:'',email:'',designation:'',location:'',salary:''}
    )
    const locate=useNavigate();
    const location=useLocation();
    useEffect(()=>{
        if(location.state!=null){//UPDATE
            setform({...form,
              // id: form.id + 1,
          name:location.state.val.name,
          designation:location.state.val.designation,
          location:location.state.val.location,
          salary:location.state.val.salary,
        })
        }
        else{ //ADD
           setform({
            name:'',
          designation:'',
          location:'',
          salary:''
        }) 
        }
        
    },[])

    //INPUTHANDLER
    const inputHandler=(e)=>{
    setform({...form,[e.target.name]:e.target.value})
    };

    // ADDHANDLER
    const addHandler=()=>{
    if (location.state!=null) {

         axiosInstance.put("http://localhost:5000/emp/edit/"+location.state.val._id,form)
      //data-> backend to save

      .then((res) => {
        alert("Success: Form added " );
         console.log("Saved Employee:", res.data);
        locate('/home');
        console.log(res)
      })
      .catch((error)=>{
        alert(error.message);
        console.log(error)
      })
    } 
    else {
      //Add router.post

         axiosInstance.post("http://localhost:5000/emp/addemp",form)
      //data from  -> backend to save

      .then((res) => {
        alert("Success: " + res.data.message);
         console.log("Saved Employee:", res.data);
        locate('/home');
      })
      .catch((error)=>{
        alert(error.message);
        console.log(error)
      })
    }
    
    }



    // function capture() {
    //     console.log(form);
    //     setform({
    //   ...form,
    //   id: form.id + 1,   // increment id
    //   name: '',
    //   designation: '',
    //   location: '',
    //   salary: 0
    // });
    // }


  return (
    <div>
        <Box 
        // sx={{
        // alignItems:"center",
        // justifyContent:"center",
        // background:"#f8f9faff",
        // // marginTop:"10%",
        // margin:'10% 30% 2% 30%', border:'solid 3px #809cb8ff',borderRadius:'12px',
        // padding:5,
        // }}
        >


        <div 
        style={{margin:'11% 30% 0% 30%', paddingTop:'30px', paddingBottom:'30px', textAlign:'center', backgroundColor:'#fdfdfdaa', border: "4px solid #3b6b67ff", borderRadius:"12px"}}
        >
        
        <Typography variant='h5'>
          CloudFare Employee Form        
        </Typography>
         <br />


        <TextField 
        onChange={inputHandler} 
        value={form.name}
        id="outlined-basic" 
        label="Name" 
        color='dark'
         name="name" 
        focused /> <br /> <br />

        <TextField 
        onChange={inputHandler} 
        value={form.designation}
        id="outlined-basic" 
        label="Designation" 
        color='dark' 
        name="designation" 
        focused /> <br /> <br />

        <TextField 
        onChange={inputHandler} 
        value={form.location}
        id="outlined-basic" 
        label="Location" 
        color='dark' 
        name="location" 
        focused /> <br /> <br />

        <TextField 
        onChange={inputHandler} 
        value={form.salary}
        id="outlined-basic" 
        label="Salary" 
        color='dark'
        name="salary" 
        focused /> <br /> <br />
        
        <Button
        sx={{ backgroundColor: "#3b615e", color: "white", "&:hover": { backgroundColor: "#2a4745" } }}
        variant="contained" 
        onClick={addHandler}  >Submit</Button>
        </div> 
        </Box>
    </div>
  )
}

export default Empform