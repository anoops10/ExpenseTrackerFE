import axios from "axios"

const baseUrl=`http://localhost:8080/expense`

export async function addExpense(expData, uId){
    try{
        const response = await axios.post(`${baseUrl}/addexpense`,expData,{
            params:{
                uId
            }
        })
        return response.data;
    }catch{
        console.log("error adding expense", error.response?.data|| error.message)
        throw error
    }
}

export async function updateExpense(expData, expId){
    try{
        const response = await axios.put(`${baseUrl}/update`,expData,{
            params:{
                expId
            }
        })
        return response.data;
    }catch{
        console.log("error updating expense", error.response?.data|| error.message)
        throw error
    }
}

export async function getExpense(expId){
    try{
        const response = await axios.get(`${baseUrl}/findbyid`,{
            params:{
                expId
            }
        })
        return response.data;
    }catch{
        console.log("error finding expense", error.response?.data|| error.message)
        throw error
    }
}

export async function getAllExpense(uId){
    try{
        const response = await axios.get(`${baseUrl}/findall`,{
            params:{
                uId
            }
        })
        return response.data;
    }catch{
        console.log("error finding expense", error.response?.data|| error.message)
        throw error
    }
}