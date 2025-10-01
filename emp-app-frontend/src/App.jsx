import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Empform from './components/Empform'
import PrivateRoutes from './components/PrivateRoutes'
import Main from './components/Main'
import Login from './components/Login'

function App() {

  return (
    <>
    <Routes>
      <Route path='/' element={<Login/>}></Route>

      {/* pvtrouts activate */}
      <Route element={<PrivateRoutes/>}>
      <Route path='/home' element={<Main child={<Home/>}/>}></Route>
      {/* need to visible navbar only after we enter in main.jsx */}
      <Route path='/eform' element={<Main child={<Empform/>}/>}></Route>
      </Route>
    </Routes>



      {/* <Navbar />
      <Routes>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/form' element={<Empform eform={{id:1,name:"Abc",email:"abc@gmail.com"}} />}></Route>
      </Routes> */}
    </>
  )
}

export default App
