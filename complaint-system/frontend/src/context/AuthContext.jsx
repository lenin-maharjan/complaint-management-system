// frontend/src/context/AuthContext.jsx
// Context for managing authentication state and user data

import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [token, setToken] = useState(localStorage.getItem('token'));

    // Initialize auth state from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');

        if (storedUser && storedToken) {
            setUser(JSON.parse(storedUser));
            setToken(storedToken);
        }
        setLoading(false);
    }, []);

    // Register new user
    const register = async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', {
                name,
                email,
                password,
            });

            if (response.data.success) {
                const userData = {
                    _id: response.data._id,
                    name: response.data.name,
                    email: response.data.email,
                    role: response.data.role,
                    profileImage: response.data.profileImage,
                };
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(userData));
                setToken(response.data.token);
                setUser(userData);
                return { success: true, message: 'Registration successful!' };
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Registration failed';
            return { success: false, message };
        }
    };

    // Login user
    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', {
                email,
                password,
            });

            if (response.data.success) {
                const userData = {
                    _id: response.data._id,
                    name: response.data.name,
                    email: response.data.email,
                    role: response.data.role,
                    profileImage: response.data.profileImage,
                };
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(userData));
                setToken(response.data.token);
                setUser(userData);
                return { success: true, message: 'Login successful!' };
            }
        } catch (error) {
            const message = error.response?.data?.message || 'Login failed';
            return { success: false, message };
        }
    };

    // Logout user
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setToken(null);
        setUser(null);
    };

    // Update user profile image
    const updateProfileImage = (profileImage) => {
        if (user) {
            const updatedUser = { ...user, profileImage };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
        }
    };

    // Fetch current user profile
    const fetchProfile = async () => {
        try {
            const response = await api.get('/auth/profile');
            if (response.data.success) {
                setUser(response.data.user);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                return response.data.user;
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
            return null;
        }
    };

    const isAuthenticated = !!token && !!user;

    const value = {
        user,
        token,
        loading,
        isAuthenticated,
        register,
        login,
        logout,
        updateProfileImage,
        fetchProfile,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook for using auth context
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
