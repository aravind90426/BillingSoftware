import axios from "axios";


export const login = async (data) => {
    
  const API_URL = import.meta.env.VITE_API_URL; 
  
  
  console.log(`hi +${API_URL} `);
    return await axios.post(`${API_URL}/login`, data);
}

