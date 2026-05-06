import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const NavBar = () => {
    let nav = useNavigate()
  return (
    <div className='flex flex-wrap bg-transparent items-center justify-between px-10 py-5'>

        <h1 className='text-4xl font-bold 
            bg-gradient-to-r from-red-600 via-pink-500 to-red-600 
            bg-clip-text text-transparent 
            animate-none leading-snug'>
            My Love
            </h1>
        
        <div className='flex flex-wrap text-xl text-white bg-pink-700 rounded-full px-5 py-2 
        shrink-0 lg:gap-10
        active:scale-95'>
            <Link 
            onClick={()=>{
                nav('/')
            }}
            to='/'>Home</Link>
            <Link className='px-4' to='/sparks'>Hearts</Link>
            <Link to='/formpage'>Write Something</Link>
        </div>
    </div>
  )
}

export default NavBar