import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthApi from "../Api/AuthenticationApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);

    /* -----------------------------
     * Restore session on refresh
     * ----------------------------- */
    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        const token = localStorage.getItem("accessToken");

        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
        }
        setAuthLoading(false);
    }, []);

    /* -----------------------------
     * LOGIN
     * ----------------------------- */
    const login = (userData) => {
        setUser(userData);

        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("accessToken", userData.accessToken);
        localStorage.setItem("refreshToken", userData.refreshToken);

        navigate("/dashboard");
    };

    /* -----------------------------
     * LOGOUT
     * ----------------------------- */
    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        navigate("/login");
    };

    /* -----------------------------
     * Axios interceptor (401)
     * ----------------------------- */
    useEffect(() => {
        const interceptor = AuthApi.interceptors.response.use(
            (res) => res,
            (error) => {
                if (error.response?.status === 401) {
                    logout();
                }
                return Promise.reject(error);
            }
        );

        return () => {
            AuthApi.interceptors.response.eject(interceptor);
        };
    }, []);

    /* -----------------------------
     * Auth state
     * ----------------------------- */
    const isAuthenticated = Boolean(
        localStorage.getItem("accessToken")
    );

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                authLoading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
