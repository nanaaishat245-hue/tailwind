import React from 'react'
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg-blue-950 h-36 '>
      <div>
        <p  className='flex justify-center pt-16  text-white'>© 2025 Dammy. All rights reserved.</p>
      </div>

      <div className='flex justify-center gap-3 text-green-600'>
         <FaTwitter/>
         <FaLinkedinIn/>
         <FaGithub/>
      </div>
    </div>
  )
}

export default Footer
