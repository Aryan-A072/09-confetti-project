import React, { useState } from 'react'
// import ConfettiBtn from './components/ConfettiBtn'
// import Card from './components/Card'
import NavBar from './components/NavBar'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import Sparks from './pages/Sparks'
import FormPage from './pages/FormPage'

const App = () => {

  const [name, setName] = useState('')
  return (
    <div className="h-screen w-screen flex flex-wrap flex-col 
    overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10 bg-no-repeat bg-cover bg-center"
      >
        <source src="https://v1.pinimg.com/videos/mc/720p/9f/36/54/9f36540173df58d7946faf1d18374e1f.mp4" type="video/mp4" />
        
      </video>

      <NavBar />
      <Routes>
        <Route path='/' element={<Home name={name} />} />
        <Route path='/sparks' element={<Sparks name={name} />} />
        <Route path='/formpage' element={<FormPage name={name} setName={setName}/>} />
      </Routes>
      
    </div>
  )
}

export default App