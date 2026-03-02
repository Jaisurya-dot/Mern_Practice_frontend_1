import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Store from './pages/Store'
import Navbar from './components/Navbar'
import ProductDetails from './components/ProductDetails'
import Landing from './pages/Landing'
import CreateModel from './components/CreateModel'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import EditModel from './components/Editmodel'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/product' element={<Store />} />
        <Route path='/product/:id' element={<ProductDetails/>} />
        <Route path='/edit/:id' element={<EditModel/>} />
        <Route path='/create' element={<CreateModel/>} />
        
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </div> 
  )
}

export default App
