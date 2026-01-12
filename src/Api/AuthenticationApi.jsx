import axios from 'axios';

const AuthApi = axios.create({
    baseURL: "https://dummyjson.com",
});

export const loginUser = (payload) => {
  return AuthApi.post("/auth/login", payload);
};

export default AuthApi;