import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api/', // Change this to your backend URL
});

export default axiosInstance;
