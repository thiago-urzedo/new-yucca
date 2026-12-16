import axios from "axios";
import { useLoadingStore } from "../contexts/loading/loadingContext";

export const api = axios.create({
    baseURL: `${process.env.REACT_APP_BASE_URL}`
})

const { actions: { setLoading } } = useLoadingStore.getState();
let numberOfRequestsInQueue = 0;

api.interceptors.request.use((config) => {
    setLoading(true);
    numberOfRequestsInQueue += 1;

    return config;
}, (error) => {
    return Promise.reject(error);
});

api.interceptors.response.use((response) => {
    numberOfRequestsInQueue -= 1;

    if (numberOfRequestsInQueue === 0) {
        setLoading(false);
    }

    return response;
}, (error) => {
    setLoading(false);
    numberOfRequestsInQueue -= 1;

    if (numberOfRequestsInQueue === 0) {
        setLoading(false);
    }

    return Promise.reject(error);
});
