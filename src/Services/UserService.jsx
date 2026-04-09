import axios from "axios"

const baseUrl=`http://localhost:8080/user`

export async function addUser(userData){
    try{
        const response = await axios.post(`${baseUrl}/adduser`,userData)
        return response.data;
    }catch{
        console.log("error adding user", error.response?.data|| error.message)
        throw error
    }
}
