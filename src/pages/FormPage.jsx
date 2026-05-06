import React, { useState } from 'react'
import Card from '../components/Card';

const FormPage = ({ name, setName }) => {
    
    const [copyName, setCopyName] = useState('')

    const handleSubmit = (e) => {
    e.preventDefault();
    setName(copyName);
    setCopyName('');
    };

  return (
    <div copyName='flex flex-wrap overflow-hidden'>
        <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover -z-10 bg-no-repeat bg-cover bg-center">
        <source src="https://v1.pinimg.com/videos/mc/720p/fb/76/b3/fb76b3ae0bdac86bb805f436b5f00a4d.mp4" />
      </video>

    <Card name={name}/>
    <div className='flex flex-wrap items-center justify-center'>

      <form
      className='flex flex-wrap lg:px-20 py-4 bg-violet-400 rounded-full
      lg:gap-5 shrink-0' 
      onSubmit={handleSubmit}>
        <input 
        className='px-4 outline-none capitalize'
        type='text' 
        placeholder='Enter your name'
        value={copyName}
        onChange={(e)=>{
            setCopyName(e.target.value)
        }}
        />
        <div>
          <button type="submit" 
          className="bg-blue-500 text-white mr-2 px-6 py-2 rounded-full active:scale-95">
          Add
        </button>
        </div>
      </form>
    </div>
    </div>
  )
}

export default FormPage