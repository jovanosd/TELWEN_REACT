import React, { useState } from 'react';
import LINKES from './LINKES/LINKES'
import { Menu, X } from 'lucide-react';



 const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/"
  },
  {
    id: 2,
    name: "About",
    path: "/about"
  },
  {
    id: 3,
    name: "Services",
    path: "/services"
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog"
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact"
  }
];
 
const linkes=navLinks.map((res,index)=><LINKES key={index} nav={res}></LINKES>)

const Component = () => {
    
      const [open,setopen]=useState(false)
   
    return (
        <nav className='flex justify-between mx-10 mt-5'>
         
         <span onClick={()=>setopen(!open)} className='flex'>
          {open ?  <X className='md:hidden'></X> :<Menu className='md:hidden'></Menu> }
          
               <ul className={`md:hidden absolute bg-amber-200 duration-1000 ${open? 'mt-15':'-mt-60' } `}>
              {
               linkes 
              }
            </ul>
            <h2 className='ml-4 text-xl'>WY WEB</h2>
      </span>
          
     
         
           <ul className='md:flex hidden'>
            {
              linkes
            }
           </ul>
           <button className='btn'>singin</button>
        </nav>
    );
};

export default Component;