import React from 'react'
import Navbar from'../others/Navbar'
import Countcards from '../others/Countcards';
import TaskList from '../TaskList/TaskList';

const EmployeeDashboard = (props) => {
  return (
    <div className='bg-[#1c1c1c] p-10 h-screen'>
      {/* <h1>{data?.id}</h1> */}
        <Navbar changeUser={props.changeUser} data={props.data}/>
        <Countcards data={props.data}/>
        <TaskList data={props.data}/>
    </div>
  )
}

export default EmployeeDashboard