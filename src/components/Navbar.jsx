
import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <h1 className="text-2xl sm:text-3xl md:text-4xl 
               p-3 mb-4 bg-fuchsia-400 
               rounded-bl-3xl rounded-tr-3xl 
               font-bold text-center">QuickNotes</h1>
       
            <div className='flex flex-col sm:flex-row 
               gap-3 sm:gap-6 
               justify-center items-center 
               text-lg sm:text-xl md:text-2xl'>
           
                <NavLink to="/" className="border-2 border-fuchsia-200 
                 px-4 py-2 rounded-lg font-semibold 
                 hover:bg-fuchsia-300 hover:text-black 
                 w-full sm:w-auto text-center">Home</NavLink>
                <NavLink to="/notes" className="border-2 border-fuchsia-200 
                 px-4 py-2 rounded-lg font-semibold 
                 hover:bg-fuchsia-300 hover:text-black 
                 w-full sm:w-auto text-center">Notes</NavLink>
           
            </div>
        </>
    )
}
export default Navbar