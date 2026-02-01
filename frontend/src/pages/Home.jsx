import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button, Card } from '../components/ui';
import Layout from '../components/layout/Layout';

// Home page
export default function Home() {
    const { isAuthenticated, isStudent } = useAuth();

    return (
        <Layout>
            {/* Hero Section */}
            <div className="text-center py-20 px-6">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                    Find Your Perfect Student Hostel
                </h1>
                <p className="text-xl text-gray-500 max-w-3xl mx-auto mb-10 leading-relaxed">
                    Discover comfortable and affordable hostels near your college. 
                    Book rooms, connect with roommates, and enjoy a hassle-free experience.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                    <Link to="/hostels">
                        <Button variant="primary" size="lg">
                            Browse Hostels
                        </Button>
                    </Link>
                    {!isAuthenticated() && (
                        <Link to="/register">
                            <Button variant="outline" size="lg">
                                Create Account
                            </Button>
                        </Link>
                    )}
                </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20 px-6 max-w-6xl mx-auto">
                <Card className="text-center">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">🏠</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                        Wide Selection
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                        Choose from multiple hostels with different amenities and price ranges
                    </p>
                </Card>

                <Card className="text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">👥</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                        Roommate Matching
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                        Find compatible roommates based on gender and college
                    </p>
                </Card>

                <Card className="text-center">
                    <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">📋</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                        Easy Booking
                    </h3>
                    <p className="text-gray-500 leading-relaxed">
                        Simple booking process with admin approval system
                    </p>
                </Card>
            </div>

            {/* CTA for Hostel Owners */}
            <div className="bg-gray-900 rounded-3xl p-12 md:p-20 mt-20 mx-6 max-w-5xl mx-auto">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-white mb-6">
                        Are you a Hostel Owner?
                    </h2>
                    <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                        Manage your hostels, rooms, and bookings all in one place. 
                        Accept or reject booking requests and track payments.
                    </p>
                    {!isAuthenticated() ? (
                        <Link to="/register?role=admin">
                            <Button variant="secondary" size="lg">
                                Register as Hostel Owner
                            </Button>
                        </Link>
                    ) : isStudent() ? (
                        <p className="text-gray-400 text-lg">
                            Create a new account with admin role to manage hostels
                        </p>
                    ) : (
                        <Link to="/admin/hostels">
                            <Button variant="secondary" size="lg">
                                Go to Dashboard
                            </Button>
                        </Link>
                    )}
                </div>
            </div>
        </Layout>
    );
}
