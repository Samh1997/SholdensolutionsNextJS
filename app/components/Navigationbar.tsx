"use client"

import Link from "next/link";
import { useState } from "react";

export default function Navigationbar(){

    const [isVisible, setIsVisible] = useState(false);
    const closeMenu = () => {
      setIsVisible(false);
    };
return (
    <>
<section className=" bg-customFooterBg">
  <div className="h-auto text-white"> 
    <nav className=" mx-auto h-auto w-full max-w-[1600px] lg:relative lg:top-0" x-data="{isOpen: false, menuOne:false}"> 
      <div className="flex flex-col px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-4 xl:px-20"> 
        <Link href="/" className="  lg:px-6 lg:py-4 text-white  text-4xl uppercase text-left font-medium " onClick={closeMenu}>Sholden Solutions</Link>
        <div id='hamburgerMenu' className="mt-14  lg:mt-0 hidden lg:flex flex-row space-x-1 space-y-0" >
          <Link href="/LetsConnect" className="font-inter  lg:px-6 lg:py-4 lg:hover:bg-gray-50 lg:hover:text-gray-800">Let&apos;s Connect</Link>
          <Link href="/webdesign" className="font-inter  lg:px-6 lg:py-4 lg:hover:bg-gray-50 lg:hover:text-gray-800">Web Design</Link>
          <Link href="/application" className="font-inter  pb-8 lg:px-6 lg:py-4 lg:pb-0 lg:hover:bg-gray-50 lg:hover:text-gray-800">Application Development</Link>
        </div> 
        <div id='hamburgerMenu' className={`mt-4 flex flex-col space-y-8 lg:mt-0 lg:hidden lg:flex-row lg:space-x-1 lg:space-y-0 ${isVisible ? '' : 'hidden'}`} >
          <Link href="/LetsConnect" className="font-inter  lg:px-6 lg:py-4 lg:hover:bg-gray-50 lg:hover:text-gray-800" onClick={closeMenu}>Let&apos;s Connect</Link>
          <Link href="/webdesign" className="font-inter  lg:px-6 lg:py-4 lg:hover:bg-gray-50 lg:hover:text-gray-800" onClick={closeMenu}>Web Design</Link>
          <Link href="/application" className="font-inter  pb-8 lg:px-6 lg:py-4 lg:pb-0 lg:hover:bg-gray-50 lg:hover:text-gray-800" onClick={closeMenu}>Application Development</Link>
        </div> 
         
        <button  className="absolute right-5 lg:hidden" onClick={() => setIsVisible(!isVisible)} >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.75 12H20.25" stroke="#160042" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3.75 6H20.25" stroke="#160042" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M3.75 18H20.25" stroke="#160042" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </nav>
  </div>
</section>
</>
)
}