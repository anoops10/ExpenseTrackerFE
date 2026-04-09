import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import { logoutService } from '../Services/LoginService';

const UserDashboard = () => {
  const navigate = useNavigate()
  const handleLogout=async (e)=>{
    // e.preventDefault();
    try{
        const response = await logoutService();
        console.log(response);
        localStorage.clear();
        navigate('/')
        // setLoggedIn=false;
    }catch{
        console.log("login error", error.response?.data||error.message);
        throw error;
    }
    
}
    return (
    <>
      <div>Welcome to expense Tracker</div>
      <div>
        <a href="/dashboard/addexp">Add Expense</a>
        <a href="/dashboard/explist">Expense List</a>
        {/* <button>Add Expense</button>
        <button>Expense List</button> */}
      </div>
      <footer>track and manage your expenses effectevly</footer>
      <Outlet/>
      <button onClick={handleLogout}>logout</button>
    </>
  )
}

export default UserDashboard
