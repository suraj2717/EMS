import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

const TaskList = ({data}) => {
  return (
    <div id="Scroll" className="overflow-x-auto h-[55%] flex items-center justify-start gap-5 flex-nowrap py-5 w-full mt-10">
    {/* <AcceptTask/>
    <CompleteTask/>
    <FailedTask/>
    <NewTask/>  */}
    {data?.tasks.map((elem, idx) => {
      if (elem.newTask) return <NewTask key={idx} data={elem}/>
      else if (elem.active) return <AcceptTask key={idx} data={elem}/>
      else if (elem.completed) return <CompleteTask key={idx} data={elem}/>
      else if (elem.failed) return <FailedTask key={idx} data={elem}/>
    })}
   
</div>
  )
}

export default TaskList