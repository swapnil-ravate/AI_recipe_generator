'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, getCurrentUser, setCurrentUser as saveCurrentUser, logoutUser as logout } from '@/lib/auth';

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (user: User, remember?: boolean) => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Load user from localStorage on mount
        const currentUser = getCurrentUser();
        setUser(currentUser);
        setLoading(false);
    }, []);

    const login = (user: User, remember: boolean = false) => {
        setUser(user);
        if (remember) {
            saveCurrentUser(user);
        } else {
            // If not remember me, set flag to clear on browser close
            if (typeof window !== 'undefined') {
                sessionStorage.setItem('currentUser', JSON.stringify(user));
            }
        }
    };

    const handleLogout = () => {
        setUser(null);
        logout();
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem('currentUser');
        }
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: user !== null,
            login,
            logout: handleLogout,
            loading
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
