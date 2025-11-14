import axios from './axiosInstance';

export const registerRequest = user => {axios.post('/register',user); };

