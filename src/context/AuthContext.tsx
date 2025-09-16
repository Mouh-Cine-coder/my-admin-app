import axios from "axios";
import {
    createContext,
    useState,
    useEffect,
    ReactNode,
    useContext,
} from "react";

interface AuthContextType {
    user: any | null;
    login: (userData: any) => void;
    logout: () => void;
    isSuperAdmin: () => boolean;
}
const API_URL = "https://api-dev.tybotflow.com/api/v1";


const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<any | null>(null);

    const login = (userData: any) => {
        setUser(userData);
        localStorage.setItem("user", JSON.stringify(userData));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    };

    const getAuthHeaders = () => {
        const user = localStorage.getItem("user");
        if (!user) throw new Error("No logged-in user found");
        const { access_token } = JSON.parse(user);
        return {
            headers: { Authorization: `Bearer ${access_token}` },
        };
    };

    const isSuperAdmin = () => {
        const user = localStorage.getItem("user");
        if (user) {
            const { role } = JSON.parse(user);
            return role === "Super Admin";
        }
        return false;
    };

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    return (
        <AuthContext.Provider
            value={{ user, login, logout, isSuperAdmin }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within AuthProvider");
    }
    return context;
};
