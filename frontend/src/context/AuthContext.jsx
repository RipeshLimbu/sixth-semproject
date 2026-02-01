import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/auth.service';

// Create auth context
const AuthContext = createContext(null);

// Auth provider component
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize auth state
    useEffect(() => {
        const storedUser = authService.getCurrentUser();
        const storedRole = authService.getRole();
        if (storedUser) {
            setUser(storedUser);
            setRole(storedRole);
        }
        setLoading(false);
    }, []);

    // Login function
    const login = async (email, password) => {
        const data = await authService.login(email, password);
        setUser(data.user);
        setRole(data.role);
        return data;
    };

    // Register function
    const register = async (userData) => {
        return await authService.register(userData);
    };

    // Logout function
    const logout = () => {
        authService.logout();
        setUser(null);
        setRole(null);
    };

    // Check if authenticated
    const isAuthenticated = () => !!user;

    // Check if admin
    const isAdmin = () => role === 'admin';

    // Check if student
    const isStudent = () => role === 'student';

    const value = {
        user,
        role,
        loading,
        login,
        register,
        logout,
        isAuthenticated,
        isAdmin,
        isStudent,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

// Custom hook to use auth context
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}

export default AuthContext;
