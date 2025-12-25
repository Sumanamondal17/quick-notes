
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromNotes } from '../redux/makeSlice';
import { Link } from "react-router-dom";

const Note = () => {

    const notes=useSelector((state)=>state.note.notes);
    
    const [searchNote,setSearchNote]=useState('')

    const dispatch=useDispatch();

    const filteredData=notes.filter(
        (note)=>note.title.toUpperCase().includes(searchNote.toUpperCase())
    )

    function handleRemove(noteId){
        dispatch(removeFromNotes(noteId));
    }

    return (
        <div >
           <input 
           className='p-2 m-4 border-2 border-zinc-500 rounded-xl w-full sm:w-[400px] outline-none'
           type="search"
           placeholder='Search Note'
           value={searchNote}
           onChange={(e)=>setSearchNote(e.target.value)} />
           <div className='mt-6 flex flex-col gap-4 max-w-3xl mx-auto px-2'>
                {
                    filteredData.length>0 &&
                    filteredData.map(
                        (note)=>{
                            return(
                                <div className='border-2 border-zinc-500 bg-fuchsia-300 text-black font-medium rounded-md p-2' key={note?._id}>
                                    <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2'>
                                        <div className='text-xl sm:text-2xl'>{note.title}</div>
                                        <div className="text-sm text-right">
                                            {new Date(note.createdAt).toLocaleDateString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                                })}
                                        </div>
                                    
                                    </div>
                                    
                                    <div className='text-left mt-2 text-sm sm:text-base'>{note.content}</div>
                                    <div className='flex flex-wrap gap-2 mt-3'>
                                        <button className='px-3 py-1 border-2 border-zinc-800 rounded 
               hover:bg-violet-950 hover:text-white text-sm'>
                                            <Link to={`/?noteId=${note?._id}`}>Edit</Link></button>
                                        <button className='px-3 py-1 border-2 border-zinc-800 rounded 
               hover:bg-violet-950 hover:text-white text-sm'>
                                            <Link to={`/notes/${note?._id}`}>Show</Link></button>
                                        <button onClick={()=>handleRemove(note?._id)} className='px-3 py-1 border-2 border-zinc-800 rounded 
               hover:bg-violet-950 hover:text-white text-sm'>Remove</button>
                                        <button onClick={()=>{
                                            navigator.clipboard.writeText(note?.content)
                                        }} className='px-3 py-1 border-2 border-zinc-800 rounded 
               hover:bg-violet-950 hover:text-white text-sm'>Copy</button>
                                     
                                    </div>
                                    
                                </div>
                            )
                        }
                    )
                }
           </div>
        </div>
    )
}
export default Note