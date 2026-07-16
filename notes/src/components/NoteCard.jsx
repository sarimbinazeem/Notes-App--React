import React from 'react'

const NoteCard = ({title,description,deleteNote,index}) => {
  return (
    <div>
        <div>
            <h1>{title}</h1>
            <p>{description}</p>

        </div>

        <button onClick={() => {deleteNote(index)}}>Delete</button>

    </div>
  )
}

export default NoteCard