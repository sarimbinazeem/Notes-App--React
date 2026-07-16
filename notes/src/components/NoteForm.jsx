import React from 'react'
import { useState } from 'react'

const NoteForm = ({tasks,setTask}) => {
      const [title, setTitle] = useState("")
     const [details, setDetails] = useState("")

  

     const submitHandler = (e) => {
        e.preventDefault()

        const copyTask = [...tasks]
        copyTask.push({title,details})

        setTask(copyTask)
        setTitle('')
        setDetails('')

     }
  return ( 
    <div className='bg-[#502f4c] w-full lg:w-1/2 min-h-screen px-6 md:px-10 py-10'>     
        <div className='leading-tight mt-10 lg:mt-40'>
            <h1 className='text-5xl md:text-6xl lg:text-7xl font-bold'>StickNote</h1>
            <p className='text-[#c8b8db] text-lg md:text-xl mt-5 mb-12 lg:mb-20'>Capture your ideas before you forget them.</p>
        </div>

        <form onSubmit={submitHandler} className='flex flex-col gap-10'>
            <input type="text" placeholder='Enter Title...' value={title} onChange={(e) => {setTitle(e.target.value)}} 
            className='bg-[#70587c] w-full py-3 px-2 rounded-xl shadow-lg shadow-[#502f4c] focus:outline-2 focus:outline-offset-2 focus:outline-[#c8b8db] '/>

            <textarea type="text" placeholder='Enter Description...' value={details} onChange={(e) => {setDetails(e.target.value)}}
                className='bg-[#70587c] w-full h-30 py-3 px-2 rounded-xl shadow-lg shadow-[#502f4c] focus:outline-2 focus:outline-offset-2 focus:outline-[#c8b8db]'/>

            <button className='bg-[#c8b8db] py-3 rounded-full text-xl w-full md:w-60 self-center mt-5 font-bold hover:bg-[#70587c] hover:-translate-y-1 duration-300 ease-in'> Add Note </button>

        </form>
    </div>
  )
}

export default NoteForm