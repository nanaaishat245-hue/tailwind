import React from 'react'
import Images from './../assets/Images.jpg' 

const About = () => {
  return (
    <div className='flex justify-between  bg-gray-200 gap-1 p-20'>
      
      <div className='flex justify-center  w-[30%] '>
        <div>
          <img src={Images} alt=""  className='rounded-full w-40 h-40'/>
        </div>
      </div>

      <div className='gap-10  grid w-[70%]'>
        <h1 className='font-bold text-3xl gap-16' >About Me</h1>
        <p className='text-lg'>I’m Aishat Abiodun, a passionate Full-Stack Developer and Product Designer who loves building elegant, functional, and human-centred digital products. I thrive at the intersection of creativity and logic—turning ideas into smooth, modern user experiences.</p>

        <p className='text-lg'>When I’m not coding or designing, I enjoy exploring new technologies, reading about digital innovation, and refining my problem-solving craft. I’m driven by curiosity, growth, and the desire to make technology more accessible and meaningful.</p>
      </div>
    </div>
  )
}

export default About
