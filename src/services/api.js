import axios from 'axios';

const api = axios.create({
    baseURL: 'http://172.19.203.101:3333', 
});

export default api;