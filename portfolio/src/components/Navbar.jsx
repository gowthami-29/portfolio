import { useState } from 'react';
import {FaBars} from 'react-icons/fa'
import {FaXmark} from "react-icons/fa6"
function Navbar(){
    const [showMenu,SetShowMenu]=useState(false);
    return (
        <nav className="fixed w-full z-50 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg">
            <div className="container mx-auto flex justify-between">
                <div>
                    <a href="#" className="text-3xl font-bold text-white">Gowthami <span className="text-purple">Kanchi</span>
                    <div className="w-4 h-4 bg-purple  rounded-full"></div>
                    </a>
                </div>
                <div className="hidden md:flex space-x-10">
                    <a href="#home" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Home</span> 
                    </a>
                     <a href="#about" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>About</span> 
                    </a>
                     <a href="#skills" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Skills</span>                        
                    </a>
                     <a href="#projects" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Projects</span>                   
                    </a>
                     <a href="#experience" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Experience</span>
                    </a>
                    <a href="#contact" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Contact</span>
                    </a>
                </div>
                <div className="md:hidden">
                    {
                        showMenu?<FaXmark onClick={()=>{SetShowMenu(!showMenu)}} className='text-2xl cursor-pointer' />:
                        <FaBars onClick={()=>{SetShowMenu(!showMenu)}} className='text-2xl cursor-pointer'/>
                    }    
                </div>
            </div>
        {/**/}
            {showMenu && (
                <div className='md:hidden mt-4 bg-dark-300 rounded-lg p-4 flex flex-col space-y-4 text-center justify-between'>
                    <a onClick={()=>{SetShowMenu(!showMenu)}} href="#home" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Home</span>
                    </a>
                     <a onClick={()=>{SetShowMenu(!showMenu)}}  href="#about" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>About</span>  
                    </a>
                     <a onClick={()=>{SetShowMenu(!showMenu)}} href="#skills" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Skills</span>                      
                    </a>
                     <a onClick={()=>{SetShowMenu(!showMenu)}} href="#projects" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Projects</span>                    
                    </a>
                     <a onClick={()=>{SetShowMenu(!showMenu)}} href="#experience" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Experience</span>                
                    </a>
                     <a onClick={()=>{SetShowMenu(!showMenu)}} href="#contact" className="relative text-white/80 transition duration-300 hover:text-purple group">
                        <span>Contact</span>                
                    </a>
                </div>
            )}
        </nav>
    )
}
export default Navbar;