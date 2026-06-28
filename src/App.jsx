import React, { useState, useEffect, useContext } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [authData, setAuthData] = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser')
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }
  }, [])

  // keep employee data in sync with authData
  useEffect(() => {
    if (user === 'employee' && authData) {
      const stored = localStorage.getItem('loggedInUser')
      if (stored) {
        const { data } = JSON.parse(stored)
        const updated = authData.employees.find(e => e.id === data?.id)
        if (updated) setLoggedInUserData(updated)
      }
    }
  }, [authData])


  const handleLogin = (email, password) => {
    if (email === 'admin@company.com' && password === '123') {
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
    } else if (authData) {
      const employee = authData.employees.find(
        (e) => e.email === email && e.password === password
      )
      if (employee) {
        setUser('employee')
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee',data :employee}))
      } else {
        alert('Invalid Credentials')
      }
    } else {
      alert('Data not loaded yet, try again')
    }
  }

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}
      {user === 'admin' && <AdminDashboard changeUser={setUser} data={authData?.admin[0]} />}
      {user === 'employee' && <EmployeeDashboard  changeUser={setUser} data={loggedInUserData} />}
    </>
  )
}

export default App
