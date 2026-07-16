import React from 'react'
import NoteCard from './NoteCard'


const NoteList = ({tasks,deleteNote}) => {



  return (
    <div className='w-full lg:w-1/2 p-6 md:p-10'>
        <h2 className="text-4xl font-bold mb-8">
            Recent Notes
        </h2>
        
        <div className='flex flex-wrap justify-center lg:justify-start gap-6'>
            { 
                (tasks.length === 0) ? (
                    <h2 className="text-2xl text-[#c8b8db] mt-20 ml-90">
                        No Notes Yet 📝
                    </h2>                   
                ) : 
(                tasks.map((task,index) => {
                    return(
                        <NoteCard key={index} title={task.title} description={task.details} deleteNote={deleteNote} index={index}/>
                    )
                }) )
            }
        </div>

    </div>
  )
}

export default NoteList