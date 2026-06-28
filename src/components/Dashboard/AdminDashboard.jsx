import React from 'react'
import Navbar from '../others/Navbar'
import AdminForm from '../others/AdminForm'
import Alltasks from '../others/Alltasks'



const AdminDashboard = (props) => {
  return (
    <div className='h-screen overflow-hidden flex flex-col'>
      <div className='bg-[#1c1c1c] px-10 py-6'>
        <Navbar  data={props.data}  changeUser={props.changeUser}/>
      </div>
      <AdminForm />
      <Alltasks/>
    </div>
  )
}

export default AdminDashboard