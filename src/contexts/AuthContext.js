import { createContext, useState, useEffect } from "react";
import { initialData } from "../utils/storage";


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);


    useEffect(() => {
    initialData();
    }, []);


    const login = (username, password) => {
        const users = JSON.parse(localStorage.getItem("authUsers"));
        const found = users.find(
            u => u.username === username && u.password === password
        );
        if (found) setUser(found);
        return !!found;
    };


    const logout = () => setUser(null);


    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};