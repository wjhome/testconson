import axios from 'axios';

import { auth } from './../../firebase';

const dev = 'https://conson-api-dev.onrender.com';
const prod = 'https://conson-api-prod.onrender.com/';
export const apiUrl = prod;

const authAxios = axios.create({
  baseURL: apiUrl,
  headers: { 'Content-Type': 'application/json' },
  timeout: 5000,
});

authAxios.interceptors.request.use(
  async config => {
    const user = auth.currentUser;
    let token = localStorage.getItem('firebase_token');

    if (token && user) {
      config.headers['Authorization'] = `Bearer ${token}`;
      return config;
    }

    if (user) {
      try {
        token = await user.getIdToken(true);
        localStorage.setItem('firebase_token', token);
        config.headers['Authorization'] = `Bearer ${token}`;
      } catch (error) {
        console.error('刷新 Token 失敗:', error);
        localStorage.removeItem('firebase_token');
      }
    } else {
      console.warn('用戶未登入，無法發送需要驗證的請求');
    }

    return config;
  },
  error => {
    console.error('請求攔截器錯誤:', error);
    return Promise.reject(error);
  }
);

authAxios.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      console.error('Token 無效，清除本地存儲');
      localStorage.removeItem('firebase_token');
    }

    console.error('API 請求錯誤:', error);
    localStorage.removeItem('firebase_token');
    return Promise.reject(error);
  }
);

export default authAxios;
