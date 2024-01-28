import axios from "axios";
import { useLoadingStore } from "../contexts/loading/loadingContext";

export const api = axios.create({
    baseURL: `${process.env.REACT_APP_BASE_URL}`
})

const {actions: { setLoading }} = useLoadingStore.getState();
let numberOfRequestsInQueue = 0;

// Request interceptor
api.interceptors.request.use((config) => {
    setLoading(true);
    numberOfRequestsInQueue += 1;
    
    return config;
}, function (error) {
    return Promise.reject(error);
});

// Response interceptor
api.interceptors.response.use(function (response) {
    numberOfRequestsInQueue -= 1
    
    if(numberOfRequestsInQueue === 0){
        setLoading(false)
    }
    
    return response;
}, function (error) {
    setLoading(false);
    numberOfRequestsInQueue -= 1;

    if(numberOfRequestsInQueue === 0){
        setLoading(false);
    }

    return Promise.reject(error);
});