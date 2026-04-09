import React, { use, useState } from 'react'
import { addUser } from '../Services/UserService';

const UserRegistration = () => {
    const[userData, setUserData] = useState({
        name:"",
        email:"",
        userName:"",
        password:""
    })

    const handleChange =(e)=>{
        const {name, value} = e.target;
        setUserData({...userData,[name]:value})
    }

    const handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            const response = await addUser(userData); 
            console.log(response);
        }catch{
            console.log("error adding user", error.response?.data)
            throw error;
        }
    }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div>
            <label htmlFor="">Name:</label>
            <input type="text" name='name' value={userData.name} onChange={handleChange} required/>
        </div>
        <div>
            <label htmlFor="">Email Id:</label>
            <input type="text" name='email' value={userData.email} onChange={handleChange} required/>
        </div>
        <div>
            <label htmlFor="">User Name:</label>
            <input type="text" name='userName' value={userData.userName} onChange={handleChange} required/>
        </div>
        <div>
            <label htmlFor="">Password:</label>
            <input type="text" name='password' value={userData.password} onChange={handleChange} required/>
        </div>
        <div><button>Register</button></div>
      </form>
    </div>
  )
}

export default UserRegistration
