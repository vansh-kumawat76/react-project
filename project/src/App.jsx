import React from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Team from './Team'
import Blogs from './Blogs'
import Support from './Support'
import About from './About'
import Home from './Home'
import Header from './Header'
import Login from './Login'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CreateAccount from './CreateAccount'
import Forget from './forget'
const App = () => {
  const location = useLocation();
  return (
    <div>
    
      {location.pathname !== "/forget" && <Header/>}
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/about' element = {<About/>}/>
          <Route path='/support' element = {<Support/>}/>
           <Route path='/team' element={<Team/>}/>
            <Route path='/blog' element={<Blogs/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/create' element={<CreateAccount/>}/>
            <Route path='/forget' element={<Forget/>}/>
      </Routes>
<ToastContainer 
position='top-right'
autoClose = {3000}
theme = "dark"
/>
      </div>
      
  )
}

export default App