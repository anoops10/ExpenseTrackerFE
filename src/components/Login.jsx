import React, { useState } from 'react'
import { loginService, logoutService } from '../Services/LoginService';
import { useNavigate } from 'react-router-dom';


const Login = () => {
  const navigate = useNavigate();
  const [loginRequest, setLoginRequest]= useState({userName:"", password:""});
//   const [loggedIn, setLoggedIn] = useState(false)
  const handleChange=(e)=>{
    const{name, value} = e.target;
    setLoginRequest({...loginRequest,[name]:value})
    // console.log(loginRequest);
}
const handleLogin=async (e)=>{
    e.preventDefault();
    try{
        const response = await loginService(loginRequest);
        // console.log(response);
        localStorage.setItem('uId',response.uId)
        localStorage.setItem('isLoggedIn',response.isLoggedIn)
        localStorage.setItem('userName',response.userName)
        navigate('/dashboard')
        // setLoggedIn=localStorage.isLoggedIn;
        // console.log(localStorage.uId);
    }catch{
        console.log("login error", error.response?.data||error.message);
        throw error;
    }
    // if(localStorage.isLoggedIn){
    //   navigate('/dashboard')
    // }
}

    return (
    <div>
      <form action="" onSubmit={handleLogin}>
        <label htmlFor="userName">UserName</label>
        <input type="text" value={loginRequest.userName} name="userName" id="userName" onChange={handleChange} required/>
        <label htmlFor="password">Password</label>
        <input type="text" value={loginRequest.password} name="password" id="password" onChange={handleChange} required/>
        <button>login</button>
      </form>
    </div>
  )
}

export default Login
