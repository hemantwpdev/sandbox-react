import AuthApi from "./Api/AuthenticationApi";

export const setupInterceptors = (logout) => {
  AuthApi.interceptors.response.use(
    res => res,
    error => {
      if (error.response?.status === 401) {
        logout();
      }
      return Promise.reject(error);
    }
  );
};
