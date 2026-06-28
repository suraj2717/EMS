import React from 'react'

const Navbar = (props) => {
  const logOutUser=()=>{
    localStorage.setItem('loggedInUser','')
    // window.location.reload();
    props.changeUser('');
  }
  return (
    <div className='flex justify-between'>
        <h1 className=' font-medium text-xl  text-amber-50 mx-2.5 mt-1.5'>Hello<br/><span className='text-2xl font-semibold'>{props.data.firstName} 👋</span></h1>
        <button onClick={logOutUser}  className=' bg-red-600 rounded-2xl px-6 py-2 text-white font-semibold mt-1.5 mx-2.5 active:scale-95'>Log out</button>
    </div>
  )
}

export default Navbar