import axios from "axios"

const baseUrl=`http://localhost:8080`

export async function loginService(loginRequest){
    try{
        const response = await axios.post(`${baseUrl}/login`,loginRequest)
        return response.data;
    }catch{
        console.log("login error", error.response?.data||error.message);
        throw error;
    }
}

export async function logoutService(){
    try{
        const response = await axios.post(`${baseUrl}/logout`)
        return response.data;
    }catch{
        console.log("login error", error.response?.data||error.message);
        throw error;
    }
}

