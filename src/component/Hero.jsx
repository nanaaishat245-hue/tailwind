import React from 'react'


const Hero = () => {
  return (
    <div className='bg-white min-h-screen'>
      <div className='items-center flex flex-col justify-center gap-7 p-10 ' >
        <p className='text-green-600 font-medium' >Hi, i'm Aishat</p>
        <h1 className='text-6xl font-bold mx-38 items-center flex'>Full-Stack Developer & Product Designer</h1>
        <p className='text-lg mx-60'>I build clean, scalable, and user-friendly digital experiences. Passionate about modern web technologies, product design, and creating intuitive solutions that connect people and ideas.</p>
      </div>

      <div className='flex items-center gap-4 justify-center'>
        <button className='bg-green-500 px-6 py-2 rounded-md hover:bg-green-600'>View Project</button>
        <button className='border-2 rounded-md border-emerald-300 px-5 py-2 hover:bg-green-300'>Contact Me</button>
      </div>
    </div>
  )
}

export default Hero
