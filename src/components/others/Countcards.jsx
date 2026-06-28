import React from 'react'

const Countcards = ({data}) => {
  const tasks = data?.tasks || []
  const newTask = tasks.filter(t => t.newTask).length
  const active = tasks.filter(t => t.active).length
  const completed = tasks.filter(t => t.completed).length
  const failed = tasks.filter(t => t.failed).length

  return (
    <div className=' flex mt-10 justify-between gap-5 screen '>
        <div className='w-[45%] bg-yellow-500 rounded p-1.5 m-2 h-[150px]'>
            <h1 className='text-4xl font-bold '>{newTask}</h1>
            <h3 className='text-2xl font-medium mt-1'>New task</h3>
        </div>
        <div className='w-[45%] bg-pink-500 rounded p-1.5 m-2 h-[150px]'>
            <h1 className='text-4xl font-bold '>{completed}</h1>
            <h3 className='text-2xl font-medium mt-1'>Completed Task</h3>
        </div>
        <div className='w-[45%] bg-green-600 rounded p-1.5 m-2 h-[150px]'>
            <h1 className='text-4xl font-bold '>{active}</h1>
            <h3 className='text-2xl font-medium mt-1'>Accepted Task</h3>
        </div>
        <div className='w-[45%] bg-yellow-500 rounded p-1.5 m-2 h-[150px]'>
            <h1 className='text-4xl font-bold '>{failed}</h1>
            <h3 className='text-2xl font-medium mt-1'>Failed Task</h3>
        </div>
    </div>
  )
}

export default Countcards;
