import React from 'react'
import NoteCard from './NoteCard'

const NoteList = ({tasks,setTask}) => {
  return (
    <div>
        <div>
            {   
                tasks.map((task,index) => {
                    return(
                        <NoteCard key={index} title={task.title} description={task.details}/>
                    )
                }) 
            }
        </div>

    </div>
  )
}

export default NoteList