import React,{useEffect, useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { addToNotes, updateToNotes } from '../redux/makeSlice'

const Home = () => {

    const [title,setTitle]=useState('')
    const [value,setValue]=useState('')
    const [searchParams,setSearchParams]=useSearchParams()
    const noteId=searchParams.get("noteId");
    const dispatch=useDispatch();
    const allNotes=useSelector((state)=>state.note.notes);


     useEffect(()=>{
            if(noteId){
                const note=allNotes.find((n)=>n._id===noteId);
                setTitle(note.title)
                setValue(note.content)
            }
        },[noteId])
    function createNote(){
        const note={
            title:title,
            content:value,
            _id:noteId ||
                Date.now().toString(36),
            createdAt:new Date().toISOString(),
        }
        if(noteId){
            dispatch(updateToNotes(note));
        }else{
            dispatch(addToNotes(note));
        }
        setTitle('')
        setValue('')
        setSearchParams({});
    }

    return (
        <div className='flex flex-col items-center px-2'>
            <div className='flex flex-col sm:flex-row gap-3 w-full max-w-3xl '>
                <input 
                className='mt-2 p-2 border-2 border-zinc-400 rounded-xl outline-none 
                 w-full bg-fuchsia-300 text-black font-semibold'
                type="text"
                placeholder='Enter Title'
                value={title}
                onChange={(e)=>setTitle(e.target.value)} 
                />
                <button onClick={createNote} className='p-2 border-2 border-zinc-300 rounded-xl 
                 bg-fuchsia-300 text-black font-semibold 
                 hover:bg-violet-950 hover:text-white 
                 w-full sm:w-auto'>
                {
                    noteId?"Update":"Create"
                }
                </button>
            </div>
            <div className="w-full max-w-3xl mt-3">
                <textarea 
                className="rounded-xl p-2 w-full outline-none 
                 border-2 border-zinc-400 
                 bg-fuchsia-300 text-black font-semibold"
                value={value}
                placeholder='Enter Content'
                onChange={(e)=>setValue(e.target.value)}
                rows={18} ></textarea>
            </div>
        </div>
    )
}
export  default Home