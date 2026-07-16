import React from 'react'
import { useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

const App = () => {
    const [task, setTask] = useState([])

  return (
    <div>
      <NoteForm tasks={task} setTask={setTask}/>
      <NoteList tasks={task} setTask={setTask} />
      
    </div>
  )
}

export default App
