import React from 'react'

const MobileMenu = () => {
    const navLinks = [
        { link: 'Home', route: 'home' },
        { link: 'About', route: 'about' },
        { link: 'services', route: 'services' },
        { link: 'project', route: 'projects' },
        { link: 'Contact', route: 'contact' },
    ];

    return (
        <div>
            <div className='flex flex-col justify-between gap-8 w-full bg-orange-200/70 py-6 px-8 shadow'>
                <ul className='flex flex-col justify-between gap-3'>
                    {navLinks.map((navLink, i) => (
                        <a href={navLink.route} key={i}>
                            <li className='text-lg font-normal hover:underline-offset-4 hover:underline hover:text-green-600 transition-all'>
                                {navLink.link}
                            </li>
                        </a>
                    ))}
                </ul>

                <div className='flex flex-col justify-between gap-4'>
                    <button className='border-2 rounded-md border-green-500 px-5 py-2 hover:bg-green-300'>Login</button>
                    <button className='bg-green-500 px-6 py-2 rounded-md hover:bg-green-600'>Register</button>
                </div>
            </div>
        </div>
    )
}

export default MobileMenu