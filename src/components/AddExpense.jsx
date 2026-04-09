import React, { useState } from 'react'
import { addExpense } from '../Services/ExpenseService'

const AddExpense = () => {
const uId = localStorage.uId
const [expData, setExpData] = useState({
    expName:"",
    amount:"",
    date:"",
    description:""
})  

const handleChange=(e)=>{
    const{name, value}=e.target
    setExpData({...expData,[name]:value})
}

const handleSubmit=async(e)=>{
e.preventDefault();
const response = await addExpense(expData, uId)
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
        <div><button>Add</button></div>
      </form>
    </>
  )
}

export default AddExpense
