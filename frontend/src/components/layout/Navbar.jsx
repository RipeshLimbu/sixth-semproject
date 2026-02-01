import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../ui/Button';

// Navigation bar component
export default function Navbar() {
    const { user, role, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">H</span>
                        </div>
                        <span className="text-xl font-bold text-gray-900">HostelHub</span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-6">
                        <Link to="/hostels" className="text-gray-600 hover:text-blue-500 transition-colors">
                            Hostels
                        </Link>
                        {isAuthenticated() && role === 'student' && (
                            <>
                                <Link to="/my-bookings" className="text-gray-600 hover:text-blue-500 transition-colors">
                                    My Bookings
                                </Link>
                                <Link to="/favorites" className="text-gray-600 hover:text-blue-500 transition-colors">
                                    Favorites
                                </Link>
                            </>
                        )}
                        {isAuthenticated() && role === 'admin' && (
                            <>
                                <Link to="/admin/hostels" className="text-gray-600 hover:text-blue-500 transition-colors">
                                    My Hostels
                                </Link>
                                <Link to="/admin/bookings" className="text-gray-600 hover:text-blue-500 transition-colors">
                                    Bookings
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center space-x-4">
                        {isAuthenticated() ? (
                            <div className="flex items-center space-x-4">
                                <div className="hidden sm:block">
                                    <span className="text-sm text-gray-500">Welcome,</span>
                                    <span className="text-sm font-medium text-gray-900 ml-1">{user?.name}</span>
                                    <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-700 rounded-full">
                                        {role}
                                    </span>
                                </div>
                                <Button variant="outline" size="sm" onClick={handleLogout}>
                                    Logout
                                </Button>
                            </div>
                        ) : (
                            <>
                                <Link to="/login">
                                    <Button variant="ghost" size="sm">Login</Button>
                                </Link>
                                <Link to="/register">
                                    <Button variant="primary" size="sm">Register</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
