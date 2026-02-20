import React from "react";
import { navbarMenuData } from "../Mockdata/NavData";
import { IoMenu,IoSearch  } from "react-icons/io5";
import { useState } from "react";
import { Link } from "react-router-dom";



const Nav = ()=>{
    const [open, setOpen] = useState(false)

    const handleClick =()=>{
        setOpen((!open))
        
    }

    return(
        <header className="bg-white w-full flex items-center justify-between px-8 py-6">
                <div className="flex items-center justify-center gap-1 text-2xl">
                    <p className="text-green-800 font-bold">Ashok</p>
                    <p className="text-orange-500 font-bold">Kumar</p>
                </div>
                <div className="hidden md:block">
                    <div>
                        <ul className="flex justify-between items-center font-medium gap-4">
                            {
                                navbarMenuData.map(item=>{
                                return(
                                    <li id={item.id} className="hover:text-red-500">
                                        <Link className="" to={item.src}>{item.name}</Link>
                                    </li>
                                )
                                })
                            }
                        </ul>
                    </div>
                </div>

                <div className="relative hidden md:flex items-center justify-center gap-3">
                    <IoSearch className="absolute left-2" />
                    <input className="pl-7 border-2 border-blue-300 rounded-md focus:bg-slate-100 focus:outline-sky-500" type="text" placeholder="search..." />
                </div>

                <div className="flex items-center justify-center md:hidden">            
                      <IoMenu onClick={handleClick} />
                </div>
    
                 <div className={`absolute md-hidden top-20 left-0 w-full bg-white flex flex-col items-center gap-6 font-semibold text-lg transform transition-transform ${open?"opacity-100":"hidden"}`}
                 style={{transition:'transform 0.3s ease,opacity 0.3s ease,hidden 0.9s ease'}}
                 >
                      <ul className=" font-medium w-full">
                            {
                                navbarMenuData.map(item=>{
                                return(
                                    <li id={item.id} className="w-full text-center hover:text-sky-500 py-3">
                                        <Link onClick={handleClick} className="hover:" to={item.src}>{item.name}</Link>
                                    </li>
                                )
                                })
                            }
                        </ul>
                </div>
        
        </header>
        )
}

export default Nav