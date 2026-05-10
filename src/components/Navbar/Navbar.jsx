import React from "react";
import Logo from "../../assets/new.png";
import { IoMdSearch } from "react-icons/io";
import {FaCaretDown, FaCartShopping} from 'react-icons/fa6'

const menu=[
  {
    id:1,
    name:"Home",
    link:"/#",
  },
  {
    id:2,
    name:"Top Rated",
    link:"/#services",
  },
  {
    id:3,
    name:"kids wear",
    link:"/#",
  },
  {
    id:4,
    name:"Mens Wear",
    link:"/#",
  },
  {
    id:5,
    name:"Electronics",
    link:"/#",
  },
]


const dropdownlinks = [
  {
    id:1,
    name:"Trending products",
    link:"/#",
  },
  {
    id:2,
    name:"Best Selling",
    link:"/#",
  },
  {
    id:3, 
    name:"Top Rated",
    link:"/#",
  }
]
const Navbar = () => {
  return (
    <div className="shadow-md bg-white  duration-200 relative z-40 ">
      {/* upper navbar */}
      <div className="bg-[rgb(var(--primary)/0.4)]  py-3 sm:py-0">
        <div className="container flex justify-between items-center">
          <div>
            <a href="#" className="font-bold text-2xl sm:text-3xl flex items-center gap-2">
              <img src={Logo} alt="logo" className="w-30  uppercase" />
              Novadeals
            </a>
          </div>
          {/* search bar order button  */}
          <div className="flex justify-between items-center gap-4">
            <div className="group relative hidden sm:block">
              <input
                type="text"
                placeholder="search"
                className="w-[200px] sm:w-[200px] group-hover:w-[300px] transition-all duration-300 rounded-full border border-gray-300 px-2 py-1 focus:outline-none focus:border-1 focus:border-[var(--primary)]"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-1/2 right-3" />
            </div>
          
          {/* order button  */}
          <button onClick={()=>{ alert("order not avulable yet")}}
            className="bg-gradient-to-r from-[rgb(var(--primary))] to-[var(--secondary)] transition-all duration-200 text-white py-1 px-4  rounded-full flex items-center gap-3 group"
            >
            <span className="group-hover:block hidden transition-all duration-200">order</span>
            <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer"/>
          </button>
          </div>
        </div>
      </div>
      {/* lower navbar  */}
      <div className="flex justify-center">
        <ul className="sm:flex hidden items-center gap-4">
          {
            menu.map((data)=>(
            <li key={data.id}>
              <a 
              className="inline-block px-4 
              hover:text-[rgb(var(--primary))] duration-200"
              href={data.link}>{data.name}</a>
            </li>
            ))
          }
          {/* simple dropdown  */}
          <li className="group relative cursor-pointer">
            <a href="#"
            className="flex items-center gap-[2px] py-2"
            >
             Trending Products
             <span>
              <FaCaretDown
              className="transition-all duration-200 group-hover:rotate-180"
              />
             </span>
            </a>
            <div className="absolute z-[99999] hidden group-hover:block w-[150px] rounded-md bg-gray-200 p-2 text-block">
              <ul>
                {dropdownlinks.map((data)=>( 
                    <li key={data.id}>
                      <a href={data.link}
                      className="inline-block w-full rounded-md p-2
                      hover:bg-[rgb(var(--primary)/0.2)]"
                      >
                        {data.name}
                      </a>
                    </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
