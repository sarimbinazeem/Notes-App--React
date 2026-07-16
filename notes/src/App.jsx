import React from 'react'
import { useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

const App = () => {
    const [task, setTask] = useState([])

    const deleteNote = (idx) => {
      const copyTask = [...task]
      copyTask.splice(idx,1)
      setTask(copyTask)
    }
  return (
    <div className='min-h-screen w-full flex flex-col lg:flex-row text-[#f9f4f5] text-center'>
      <NoteForm tasks={task} setTask={setTask}/>
      <NoteList tasks={task} deleteNote={deleteNote} />

    </div>
  )
}

export default App
