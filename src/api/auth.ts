import axios from "axios";

const API_URL = "https://api-dev.tybotflow.com/api/v1";


export interface CountResponse {
  count: number;
}

const api = axios.create({
  baseURL: API_URL,
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");
  if (user) {
    const { access_token } = JSON.parse(user);
    config.headers.Authorization = `Bearer ${access_token}`;
  }
  return config;
});


export const loginUser = async (
  credentials: any
): Promise<any> => {
  const response = await axios.post<any>(`${API_URL}/auth/login`, credentials);
  return response.data;
};



export const getUserCount = async (): Promise<number> => {
  const response = await api.get<any>("/users");
  return response.data.data.length;
};

export const getDomainCount = async (): Promise<number> => {
  const response = await api.get<any>("/domains");
  return response.data.length;
};