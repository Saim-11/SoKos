import { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext();

const authReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN':
            return { ...state, user: action.payload, isAuthenticated: true };
        case 'LOGOUT':
            return { ...state, user: null, isAuthenticated: false };
        case 'UPDATE_USER':
            return { ...state, user: { ...state.user, ...action.payload } };
        case 'LOAD_USER':
            return { ...state, user: action.payload, isAuthenticated: !!action.payload };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, {
        user: null,
        isAuthenticated: false
    });

    useEffect(() => {
        const savedUser = localStorage.getItem('sokos_user');
        if (savedUser) {
            dispatch({ type: 'LOAD_USER', payload: JSON.parse(savedUser) });
        }
    }, []);

    useEffect(() => {
        if (state.user) {
            localStorage.setItem('sokos_user', JSON.stringify(state.user));
        } else {
            localStorage.removeItem('sokos_user');
        }
    }, [state.user]);

    const login = (email, password) => {
        // Simulated login - in production, this would be an API call
        let users = JSON.parse(localStorage.getItem('sokos_users') || '[]');

        // Create default admin account if it doesn't exist
        const adminExists = users.find(u => u.email === 'admin@sokos.pk');
        if (!adminExists) {
            const adminUser = {
                id: 1,
                email: 'admin@sokos.pk',
                password: 'admin123',
                firstName: 'Admin',
                lastName: 'User',
                role: 'admin',
                createdAt: new Date().toISOString()
            };
            users.push(adminUser);
            localStorage.setItem('sokos_users', JSON.stringify(users));
        }

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            const { password: _, ...userWithoutPassword } = user;
            dispatch({ type: 'LOGIN', payload: userWithoutPassword });
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const register = (userData) => {
        const users = JSON.parse(localStorage.getItem('sokos_users') || '[]');

        if (users.find(u => u.email === userData.email)) {
            return { success: false, error: 'Email already exists' };
        }

        const newUser = {
            id: Date.now(),
            ...userData,
            createdAt: new Date().toISOString(),
            orders: []
        };

        users.push(newUser);
        localStorage.setItem('sokos_users', JSON.stringify(users));

        const { password: _, ...userWithoutPassword } = newUser;
        dispatch({ type: 'LOGIN', payload: userWithoutPassword });
        return { success: true };
    };

    const logout = () => {
        dispatch({ type: 'LOGOUT' });
    };

    const updateProfile = (updates) => {
        dispatch({ type: 'UPDATE_USER', payload: updates });

        // Update in stored users
        const users = JSON.parse(localStorage.getItem('sokos_users') || '[]');
        const updatedUsers = users.map(u =>
            u.id === state.user.id ? { ...u, ...updates } : u
        );
        localStorage.setItem('sokos_users', JSON.stringify(updatedUsers));
    };

    const isAdmin = state.user?.role === 'admin';

    return (
        <AuthContext.Provider value={{
            user: state.user,
            isAuthenticated: state.isAuthenticated,
            isAdmin,
            login,
            register,
            logout,
            updateProfile
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
