import axios from 'axios';
import {
  handleRequest,
  handleResponse,
  handleResponseError,
} from './interceptors';

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || '/api',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(handleRequest);
axiosInstance.interceptors.response.use(handleResponse, handleResponseError);

export default axiosInstance;
