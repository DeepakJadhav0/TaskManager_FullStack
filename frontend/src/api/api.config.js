import axios from "axios";

const api = axios.create({
    baseURL : "http://localhost:5000/task/",
    withCredentials : true
});

export default api;