import React from 'react'
import NoteCard from './NoteCard'

const NoteList = ({tasks,deleteNote}) => {
  return (
    <div>
        <div>
            {   
                tasks.map((task,index) => {
                    return(
                        <NoteCard key={index} title={task.title} description={task.details} deleteNote={deleteNote} index={index}/>
                    )
                }) 
            }
        </div>

    </div>
  )
}

export default NoteList