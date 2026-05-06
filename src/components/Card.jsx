import React from 'react'

const Card = (props) => {

  return (
    <div className='flex flex-wrap items-center justify-center mt-50 mb-5 font-bold text-4xl 
    bg-linear-to-r from-red-700 via-pink-600 to-red-700 
    bg-clip-text text-transparent 
    animate-bounce'>
        <div>
            <h1 className='flex flex-wrap justify-center whitespace-nowrap
            '>HAPPY ANNIVERSARY</h1>
            <h1 className='flex flex-wrap justify-center'>MY LOVE ;)</h1>
            <h1 className='flex flex-wrap justify-center capitalize'>{props.name}</h1>
        </div>
    </div>
  )
}

export default Card