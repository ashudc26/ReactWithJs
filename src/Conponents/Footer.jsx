import React from "react";
import { FaWhatsapp,FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { navbarMenuData } from "../Mockdata/NavData";

const Footer = ()=>{
    return(
       <footer className="bottom-0 flex flex-col md:flex-row w-full px-5 py-8">
          <div className="flex flex-col w-full md:w-1/2 justify-between px-3">
           <h1 className="text-3xl font-semibold">contact with me</h1>
           <div className="flex justify-between py-4 text-2xl">
                <FaWhatsapp className="hover:shadow-[0_10px_10px_red] transition-shadow duration-300 ease bg-white"/>
                <FaInstagram className="hover:shadow-[0_10px_10px_red] transition-shadow duration-300 ease"/>
                <FaTwitter className="hover:shadow-[0_10px_10px_red] transition-shadow duration-300 ease"/>
                <FaYoutube className="hover:shadow-[0_10px_10px_red] transition-shadow duration-300 ease"/>
           </div>
          </div>
          <div className="w-full md:w-1/2 flex items-center justify-around my-5 md:my-0">
            {navbarMenuData.map(nav =>{
                return(<a className="font-bold text-xl" href={nav.src}>{nav.name}</a>)
            })}
          </div>
       </footer>
    )
}

export default Footer;