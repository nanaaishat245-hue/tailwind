import React, { useState } from 'react'
import DLT from './../assets/DLT.png'
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import MobileMenu from './MobileMenu';

const navLinks = [
    { link: 'Home', route: 'home' },
    { link: 'About', route: 'about' },
    { link: 'services', route: 'services' },
    { link: 'project', route: 'projects' },
    { link: 'Contact', route: 'contact' },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    // This fn is to open the modal

    const openModal = () => {
        setMenuOpen(true)
    }

    // This fn is to close the modal

    const closeModal = () => {
        setMenuOpen(false)
    }

    return (
        <nav>
            <div className='flex w-full bg-orange-200 justify-between py-6 px-14 shadow-full'>

                <div>
                    <img src={DLT} alt="DLT  logo" className='w-12 h-12 rounded-full' />
                </div>

                <div className='md:flex justify-between items-center gap-12 hidden'>
                    <ul className='flex justify-between  gap-5 '>
                        {navLinks.map((navLink, i) => (
                            <a href={navLink.route} key={i}>
                                <li className='text-lg  font-normal  hover:underline-offset-4  hover:underline hover:text-green-600'>
                                    {navLink.link}
                                </li>
                            </a>
                        ))}
                    </ul>

                    <div className='flex justify-between gap-4'>
                        <button className='border-2 rounded-md border-green-500 px-5 py-2 hover:bg-green-300' >Login</button>
                        <button className='bg-green-500 px-6 py-2 rounded-md hover:bg-green-600'>Register</button>
                    </div>
                </div>

                {/* I added onclick to the icons, the close modal is used to close modal when the user clicks the close icon ad the open modal will open the modal when the menu icon is clicked. */}
                <div className='flex items-center cursor-pointer md:hidden transition-all'>
                    {menuOpen ? <IoClose size={40} onClick={closeModal} /> : <IoMdMenu size={40} onClick={openModal} />}
                </div>
            </div>

            {menuOpen && <MobileMenu />}
        </nav>
    );
};

export default Navbar;