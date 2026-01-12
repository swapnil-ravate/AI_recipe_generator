// Authentication helper functions for localStorage-based auth

export interface User {
    id: string;
    fullName: string;
    email: string;
    password: string;
    createdAt: string;
}

export interface AuthError {
    field?: string;
    message: string;
}

// Simple hash function (NOT secure for production!)
// In production, use bcrypt or similar on the backend
export function hashPassword(password: string): string {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return Math.abs(hash).toString(36);
}

// Email validation
export function validateEmail(email: string): AuthError | null {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        return { field: 'email', message: 'Email is required' };
    }

    if (!emailRegex.test(email)) {
        return { field: 'email', message: 'Please enter a valid email address' };
    }

    return null;
}

// Password validation
export function validatePassword(password: string): AuthError | null {
    if (!password) {
        return { field: 'password', message: 'Password is required' };
    }

    if (password.length < 8) {
        return { field: 'password', message: 'Password must be at least 8 characters' };
    }

    if (!/[A-Z]/.test(password)) {
        return { field: 'password', message: 'Password must contain at least one uppercase letter' };
    }

    if (!/[0-9]/.test(password)) {
        return { field: 'password', message: 'Password must contain at least one number' };
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
        return { field: 'password', message: 'Password must contain at least one special character' };
    }

    return null;
}

// Get all users from localStorage
function getUsers(): User[] {
    if (typeof window === 'undefined') return [];

    const usersJson = localStorage.getItem('users');
    return usersJson ? JSON.parse(usersJson) : [];
}

// Save users to localStorage
function saveUsers(users: User[]): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('users', JSON.stringify(users));
}

// Register a new user
export function registerUser(fullName: string, email: string, password: string): { success: boolean; error?: AuthError; user?: User } {
    const users = getUsers();

    // Check if email already exists
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: { field: 'email', message: 'An account with this email already exists' } };
    }

    // Create new user
    const newUser: User = {
        id: Date.now().toString(),
        fullName,
        email,
        password: hashPassword(password),
        createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    return { success: true, user: newUser };
}

// Authenticate user
export function authenticateUser(email: string, password: string): { success: boolean; error?: AuthError; user?: User } {
    const users = getUsers();
    const hashedPassword = hashPassword(password);

    const user = users.find(u =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === hashedPassword
    );

    if (!user) {
        return { success: false, error: { message: 'Invalid email or password' } };
    }

    return { success: true, user };
}

// Get current logged-in user
export function getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;

    const userJson = localStorage.getItem('currentUser');
    return userJson ? JSON.parse(userJson) : null;
}

// Set current user
export function setCurrentUser(user: User | null): void {
    if (typeof window === 'undefined') return;

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
        localStorage.removeItem('currentUser');
    }
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
    return getCurrentUser() !== null;
}

// Logout user
export function logoutUser(): void {
    setCurrentUser(null);
}
