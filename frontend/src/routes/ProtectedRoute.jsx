import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Protected route wrapper
export default function ProtectedRoute({ children, requireAdmin = false, requireStudent = false }) {
    const { isAuthenticated, isAdmin, isStudent, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50">
                <div className="spinner w-8 h-8 border-3 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated()) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (requireAdmin && !isAdmin()) {
        return <Navigate to="/" replace />;
    }

    if (requireStudent && !isStudent()) {
        return <Navigate to="/" replace />;
    }

    return children;
}

// Admin route wrapper
export function AdminRoute({ children }) {
    return (
        <ProtectedRoute requireAdmin={true}>
            {children}
        </ProtectedRoute>
    );
}

// Student route wrapper
export function StudentRoute({ children }) {
    return (
        <ProtectedRoute requireStudent={true}>
            {children}
        </ProtectedRoute>
    );
}

// Guest route wrapper (only for non-authenticated users)
export function GuestRoute({ children }) {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-50">
                <div className="spinner w-8 h-8 border-3 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
            </div>
        );
    }

    if (isAuthenticated()) {
        return <Navigate to="/" replace />;
    }

    return children;
}
