import React, { useEffect, useState } from 'react'
import { getExpense, updateExpense } from '../Services/ExpenseService'

const UpdateExpense = ({id}) => {
  const [expData, setExpData] = useState({
      expName:"",
      amount:"",
      date:"",
      description:""
  })  
  
  useEffect(()=>{
    const data = async()=>{
        const expResponse = await getExpense(id);
        console.log(expResponse)
        setExpData(expResponse);
    }
    data();
    },[id])

  const handleChange=(e)=>{
      const{name, value}=e.target
      setExpData({...expData,[name]:value})
  }
  
  const handleSubmit=async(e)=>{
  e.preventDefault();
  const response = await updateExpense(expData,id)
  console.log(response)
  }
  return (
      <>
        <form onSubmit={handleSubmit}>
          <div>
              <label htmlFor="">Expense Name</label>
              <input type="text" name='expName' value={expData.expName} onChange={handleChange} required/>
          </div>
          <div>
              <label htmlFor="">amount</label>
              <input type="number" name='amount' value={expData.amount} onChange={handleChange} required/>
          </div>
          <div>
              <label htmlFor="">Date</label>
              <input type="date" name='date' value={expData.date} onChange={handleChange} required/>
          </div>
          <div>
              <label htmlFor="">Description</label>
              <input type="text" name='description' value={expData.description} onChange={handleChange} required/>
          </div>
          <div><button>Update</button></div>
        </form>
      </>
    )
}

export default UpdateExpense
