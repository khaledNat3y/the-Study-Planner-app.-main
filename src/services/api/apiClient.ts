import axios from "axios";
import { tokenStorage } from "../storage/tokenStorage";


const apiClient =axios.create({
    baseURL:"https://web-production-2f6b.up.railway.app",
    timeout:10000,
    headers:{
        "Content-Type": "application/json",
    }
})


apiClient.interceptors.request.use(
   async (config)=>{
        const token=await tokenStorage.getToken();
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }

        return config;
    }
    ,(error)=>{
         return Promise.reject(error);
    })

export default apiClient;
