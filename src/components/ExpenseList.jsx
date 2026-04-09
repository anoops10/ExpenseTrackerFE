import React, { useEffect, useState } from 'react'
import { getAllExpense } from '../Services/ExpenseService'
import { Link } from 'react-router-dom'
import UpdateExpense from './UpdateExpense'

const ExpenseList = () => {
    const uId = localStorage.uId
    const [expList, setExpList] = useState([])
    const [expId, setExpId] = useState(null)
    useEffect(()=>{
        const data = async()=>{
            const expResponse = await getAllExpense(uId);
            console.log(expResponse)
            setExpList(expResponse);
        }
        data();
        },[uId])
    return (
    <>
    <table>
        <thead>
            <tr>
                <th>expId</th>
                <th>Name</th>
                <th>Amount</th>
                <th>Description</th>
                <th>Date</th>
            </tr>
        </thead>
        <tbody>
            {expList.length!=0 && (expList.map((exp)=>(
                <tr key={exp.expId}>
                    <td>{exp.expId}</td>
                    <td>{exp.expName}</td>
                    <td>{exp.amount}</td>
                    <td>{exp.description}</td>
                    <td>{exp.date}</td>
                    {/* <td><Link to={`/updateexp/${exp.expId}`}>Update</Link></td> */}
                    <button onClick={()=>setExpId(exp.expId)}>update</button>
                </tr>
            )))}
        </tbody>
    </table>
    {expId&&(<UpdateExpense id={expId}/>)}
    </>
  )
}

export default ExpenseList
