import axios from "axios";

const apiServerUrl = "http://192.168.18.17:5000";

const apiClient = axios.create({
  baseURL: `${apiServerUrl}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});

// API Client for user to send multi form data for add and update user
const userApiClient = axios.create({
  baseURL: `${apiServerUrl}/api/users`,
  headers: {
    "Content-Type": "multipart/form-data",
  },
});

apiClient.interceptors.request.use(
  // (config) => {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     config.headers.Authorization = `Bearer ${token}`;
  //   }
  //   return config;
  // },
  (error) => {
    return Promise.reject(error);
  }
);

userApiClient.interceptors.request.use(
  // (config) => {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     config.headers.Authorization = `Bearer ${token}`;
  //   }
  //   return config;
  // },
  (error) => {
    return Promise.reject(error);
  }
);

export { apiClient, userApiClient };
