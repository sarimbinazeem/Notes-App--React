import React from 'react'
import { useState } from 'react'

const NoteForm = ({tasks,setTask}) => {
      const [title, setTitle] = useState("")
     const [details, setDetails] = useState("")

  

     const submitHandler = (e) => {
        e.preventDefault()

        const copyTask = [...task]
        copyTask.push({title,details})

        setTask(copyTask)
        setTitle('')
        setDetails('')

     }
  return ( 
    <div>      
        <div>
            <h1>StickNote</h1>
            <p>save important notes to save time and important work.</p>
        </div>

        <form onSubmit={submitHandler}>
            <input type="text" placeholder='Enter Title...' value={title} onChange={(e) => {setTitle(e.target.value)}} />

            <textarea type="text" placeholder='Enter Description...' value={details} onChange={(e) => {setDetails(e.target.value)}}/>

            <button > Add Note </button>

        </form>
    </div>
  )
}

export default NoteForm