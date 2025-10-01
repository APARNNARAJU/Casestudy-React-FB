import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  </StrictMode>,
)

// import React from 'react'
// import Navbar from './Navbar'
// const Main = (props) => {
//   return (
//     <div><Navbar/>
//     {props.child}
//     </div>
//   )
// }

// export default Main
