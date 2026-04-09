import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import UserRegistration from './components/UserRegistration'
import UserDashboard from './components/UserDashboard'
import AddExpense from './components/AddExpense'
import UpdateExpense from './components/UpdateExpense'
import ExpenseList from './components/ExpenseList'
import {BrowserRouter, Routes, Route} from 'react-router-dom'

function App() {

  return (
    <>
      {/* <Login/> */}
      {/* <UserRegistration/> */}
      {/* <UserDashboard/> */}
      {/* <AddExpense/> */}
      {/* <UpdateExpense/> */}
      {/* <ExpenseList/> */}
      <BrowserRouter>
      <ul>
        <li><a href='/'>login</a></li>
        <li><a href='/register'>registration</a></li>
      </ul>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<UserRegistration/>}/>
        <Route path='/dashboard' element={<UserDashboard/>}>
        <Route path='addexp' element={<AddExpense/>}/>
        <Route path='explist' element={<ExpenseList/>}/>
        <Route path='/dashboard/updateexp' element={<UpdateExpense/>}/>
        </Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
