import React from 'react'

const NoteCard = ({title,description,deleteNote,index}) => {
  return (
    <div className='bg-[#502f4c] w-full sm:w-72 p-6 rounded-2xl  hover:-translate-y-2 duration-300 shadow-[#502f4c] shadow-xs' >
        <div>
            <h1 className='text-2xl font-bold mb-4 break-words'>{title}</h1>
            <p className="mb-8 text-lg break-words" >{description}</p>

        </div>

        <button className='bg-[#c8b8db] w-full py-3 rounded-full font-bold hover:bg-[#70587c] hover:-translate-y-1 duration-300' onClick={() => {deleteNote(index)}}>Delete</button>

    </div>
  )
}

export default NoteCard