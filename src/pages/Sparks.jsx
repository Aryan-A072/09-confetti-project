import React, { useState } from 'react'
import Card from '../components/Card'
import ConfettiBtn from '../components/ConfettiBtn'

const Sparks = ({name}) => {

  return (
    <div className='overflow-hidden'>
        <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10 bg-no-repeat bg-cover bg-center">
        <source src="https://v1.pinimg.com/videos/mc/720p/06/cf/db/06cfdb6093bac74333595a75fe14f4f5.mp4" />
      </video>
      
        <Card name={name} />
        <ConfettiBtn />
    </div>
  )
}

export default Sparks