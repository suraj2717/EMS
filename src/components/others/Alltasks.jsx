import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const Alltasks = () => {
  const [authData] = useContext(AuthContext)

  return (
    <div id="alltasks" className='bg-[#2a2a2a] p-5 rounded my-5 h-48 overflow-auto rounded-xl mx-10'>

      {/* Static Header */}
      <div className='flex items-center mx-3 p-2 mb-2 border-b border-gray-600'>
        <h1 className='text-gray-400 font-semibold w-1/5'>Name</h1>
        <h3 className='text-gray-400 font-semibold w-1/5 text-center'>New Task</h3>
        <h3 className='text-gray-400 font-semibold w-1/5 text-center'>Active Task</h3>
        <h3 className='text-gray-400 font-semibold w-1/5 text-center'>Completed</h3>
        <h3 className='text-gray-400 font-semibold w-1/5 text-center'>Failed</h3>
      </div>

      {/* Employee Rows */}
      {authData?.employees.map((employee, idx) => {
        const tasks = employee.tasks
        const newTask = tasks.filter(t => t.newTask).length
        const active = tasks.filter(t => t.active).length
        const completed = tasks.filter(t => t.completed).length
        const failed = tasks.filter(t => t.failed).length

        return (
          <div key={idx} className='flex items-center bg-[#1c1c1c] mx-3 rounded p-2 mb-2'>
            <h1 className='text-white w-1/5'>{employee.firstName}</h1>
            <span className='w-1/5 text-center text-blue-500 font-semibold'>{newTask}</span>
            <span className='w-1/5 text-center text-yellow-500 font-semibold'>{active}</span>
            <span className='w-1/5 text-center text-green-500 font-semibold'>{completed}</span>
            <span className='w-1/5 text-center text-red-500 font-semibold'>{failed}</span>
          </div>
        )
      })}
    </div>
  )
}

export default Alltasks
