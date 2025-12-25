import React,{useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useSearchParams } from 'react-router-dom'
import { addToNotes, updateToNotes } from '../redux/makeSlice'

const ViewNote = () => {
    const {id}=useParams();

    const allNotes=useSelector((state)=>state.note.notes)

    const note=allNotes.filter((n)=>n._id===id)[0]
    return (
         <div className='flex flex-col items-center px-2'>
            <div className='flex flex-col sm:flex-row gap-3 w-full max-w-3xl '>
                <input 
                className=' mt-2 p-2 border-2 border-zinc-400 rounded-xl outline-none 
                 w-full bg-fuchsia-300 text-black font-semibold'
                type="text"
                placeholder='Enter Title'
                value={note.title}
                disabled
                onChange={(e)=>setTitle(e.target.value)} 
                />
               
            </div>
            <div className="w-full max-w-3xl mt-3">
                <textarea 
                className='rounded-xl p-2 w-full outline-none 
                 border-2 border-zinc-400 
                 bg-fuchsia-300 text-black font-semibold'
                value={note.content}
                placeholder='Enter Content'
                disabled
                onChange={(e)=>setValue(e.target.value)}
                rows={20} ></textarea>
            </div>
        </div>
    )
}
export default ViewNote