import { Avatar, Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosInstance from '../../axiosInterceptor'

const Home = () => {

    const[rows,setrows]=useState([])

    const locate=useNavigate();
    const role = localStorage.getItem('role'); 

    useEffect(()=>{
        axiosInstance.get('http://localhost:5000/emp')
        .then((res)=>{
            console.log(res.data);
            setrows(res.data)
        }).catch((error)=>{
            console.log(error);
        })
        // .then((data)=>{
        //     console.log(data)
        // })
    },[])


    //UPDATE 
    function updateData(val){
        locate('/eform',{state:{val}})
    }
    //DELETE
        const deleteData = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this Employee info?')
    if (confirmDelete) {
      try {
        await axiosInstance.delete(`http://localhost:5000/emp/delete/${id}`)
        alert('Employee info deleted successfully')
        // fetchData() // refresh the list after deletion
        setrows(rows.filter(item => item._id !== id))

      } catch (error) {
        alert('Error deleting blog')
      }
    }
  }


  return (
    <div style={{display: "row",
  // 5 cards per row
  gap: "16px", margin:'4% 0% 0% 0%', paddingTop:'30px', paddingBottom:'30px', textAlign:'center',position:'relative', left:'30px'
//   ,backgroundColor:'#389f9fff'
   }} >
        <Grid container spacing={3}>
            {rows.map((user)=>(
        <Grid item xs={12} sm={6} md={4}>
                <Card style={{padding:'4px',border: "1px solid darkgreen", borderRadius:"12px", backgroundColor:"#f1f7f7ff"}}>
                    <CardMedia
        // 
        // image="https://img.freepik.com/premium-vector/employee-icon_933463-1357.jpg"
        // title={user.name}
        
      />
      <CardContent>
        <Avatar
        sx={{ width: 120, height: 120, position:'relative',left:'20%',border:'4px solid #3c7158ff' }}
        title={user.name} src="https://img.freepik.com/premium-vector/employee-icon_933463-1357.jpg" />
        <Typography>
            Employee ID
        </Typography> <br /> 
        <Typography>
            Name: {user.name}
        </Typography>
        <Typography>
            Designation: {user.designation}
        </Typography>
        <Typography>
            Location: {user.location}
        </Typography>
        <Typography>
            Salary: {user.salary}
        </Typography>
      </CardContent>
      {role==='admin'?(
        <CardActions>
        <Button  variant="contained" sx={{ backgroundColor: '#84a085ff', color: '#fff' }}
        onClick={()=>
          {
            updateData(user);//from map(user)
          }} 
        className='prim-btn' size="small">Update</Button>
        <Button  variant="contained" color="error" onClick={() => deleteData(user._id)} className='prim-btn' size="small">Delete</Button>
      </CardActions>
      ):null}
      
                </Card>
                </Grid>
            ))}
        </Grid>
        
    </div>
  )
}

export default Home

