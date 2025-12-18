import React from 'react'
import { NavLink } from 'react-router-dom'
const NavBar = () => {
  return (
    <>
    <div className='bg-amber-200 flex justify-between'>
        <div className='text-black'>
          Logo
         </div>
         <div className='flex gap-5'>
            {/*<Link to ='/'>Home</Link>
            <Link to ='/About'>About</Link>*/}
            <NavLink to='/' className={({isActive})=>isActive?"text-black":"text-white bg-black"}end>Home</NavLink>
                    <NavLink to='/About' className={({isActive})=>isActive?"text-black ":"text-white bg-black"}>About</NavLink>
         </div>
    </div>
    </>
  )
}

export default NavBar