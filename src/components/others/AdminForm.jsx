import React from 'react'
import { useState, useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AdminForm = () => {
  const [authData, setAuthData] = useContext(AuthContext)
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [assign, setAssign] = useState('')
  const [category, setCategory] = useState('')
  const [desc, setDesc] = useState('')


  const submitHandler = (e) => {
    e.preventDefault();
    const newTask = {
      title,
      description: desc,
      date,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false,
    }
    const data = JSON.parse(localStorage.getItem('employees'))
    data.forEach((elem) => {
      if (assign === elem.firstName) {
        elem.tasks.push(newTask)
        elem.taskCount.newTask += 1
      }
      
    })

    localStorage.setItem('employees', JSON.stringify(data))
    setAuthData({ employees: data, admin: authData.admin })
    setTitle('')
    setDate('')
    setAssign('')
    setCategory('')
    setDesc('')
  }

  return (
    <div className="flex-1 bg-[#1c1c1c] flex flex-col">


      {/* FORM */}
      <div className="px-10">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-7xl bg-[#2a2a2a] rounded-xl p-[44px] flex gap-8 mx-auto"
        >

          {/* LEFT */}
          <div className="w-1/2 flex flex-col gap-4">

            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
              }}
              type="text"
              placeholder="Task Title"
              className="px-3 py-2 rounded bg-transparent border border-gray-500 text-white outline-none focus:border-green-400"
            />

            <input
              value={date}
              onChange={(e) => {
                setDate(e.target.value)
              }}
              type="date"
              className="px-3 py-2 rounded bg-transparent border border-gray-500 text-white outline-none focus:border-green-400"
            />

            <input
              value={assign}
              onChange={(e) => {
                setAssign(e.target.value)
              }}

              type="text"
              placeholder="Assign to"
              className="px-3 py-2 rounded bg-transparent border border-gray-500 text-white outline-none focus:border-green-400"
            />

            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value)
              }}
              type="text"
              placeholder="Category"
              className="px-3 py-2 rounded bg-transparent border border-gray-500 text-white outline-none focus:border-green-400"
            />

          </div>

          {/* RIGHT */}
          <div className="w-1/2 flex flex-col justify-between">

            <textarea
              value={desc}
              onChange={(e) => {
                setDesc(e.target.value)
              }}
              rows="5"
              placeholder="Description"
              className="px-3 py-2 rounded bg-transparent border border-gray-500 text-white outline-none resize-none focus:border-green-400"
            ></textarea>

            <button
              type="submit"
              className="mt-3 py-2 bg-green-500 hover:bg-green-600 rounded text-white"
            >
              Create Task
            </button>

          </div>

        </form>
      </div>


    </div>
  )
}

export default AdminForm