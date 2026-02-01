import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import hostelService from '../services/hostel.service';
import likeService from '../services/like.service';
import { useAuth } from '../context/AuthContext';
import { Card, Badge, Button, LoadingState, Alert } from '../components/ui';
import Layout from '../components/layout/Layout';

// Hostels listing page
export default function Hostels() {
    const [hostels, setHostels] = useState([]);
    const [likedHostels, setLikedHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        wifi: false,
        laundry: false,
        food: false,
        study_room: false,
        parking: false,
    });
    const { isAuthenticated, isStudent } = useAuth();

    // Fetch hostels
    useEffect(() => {
        fetchHostels();
        if (isAuthenticated() && isStudent()) {
            fetchLikedHostels();
        }
    }, [filters]);

    const fetchHostels = async () => {
        try {
            setLoading(true);
            const activeFilters = {};
            Object.entries(filters).forEach(([key, value]) => {
                if (value) activeFilters[key] = 'true';
            });
            const data = await hostelService.getAll(activeFilters);
            setHostels(data);
        } catch (err) {
            setError('Failed to load hostels');
        } finally {
            setLoading(false);
        }
    };

    const fetchLikedHostels = async () => {
        try {
            const data = await likeService.getLiked();
            setLikedHostels(data.map(h => h.id));
        } catch (err) {
            console.error('Failed to fetch liked hostels');
        }
    };

    const handleLike = async (hostelId) => {
        if (!isAuthenticated()) return;
        try {
            if (likedHostels.includes(hostelId)) {
                await likeService.unlike(hostelId);
                setLikedHostels(likedHostels.filter(id => id !== hostelId));
            } else {
                await likeService.like(hostelId);
                setLikedHostels([...likedHostels, hostelId]);
            }
        } catch (err) {
            console.error('Failed to update like');
        }
    };

    const handleFilterChange = (key) => {
        setFilters({ ...filters, [key]: !filters[key] });
    };

    const amenityIcons = {
        wifi: '📶',
        laundry: '🧺',
        food: '🍽️',
        study_room: '📚',
        parking: '🅿️',
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-6">
                <div className="page-header mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Find Your Perfect Hostel</h1>
                    <p className="text-lg text-gray-500">Browse available hostels and book your room</p>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
                    <h3 className="font-semibold text-gray-700 mb-4 text-lg">Filter by Amenities</h3>
                    <div className="flex flex-wrap gap-3">
                        {Object.entries(amenityIcons).map(([key, icon]) => (
                            <button
                                key={key}
                                onClick={() => handleFilterChange(key)}
                                className={`px-6 py-3 rounded-xl border transition-all duration-200 ${
                                    filters[key]
                                        ? 'bg-blue-500 text-white border-blue-500 hover:bg-blue-600'
                                        : 'bg-white text-gray-600 border-gray-300 hover:border-blue-300'
                                }`}
                            >
                                {icon} {key.replace('_', ' ')}
                            </button>
                        ))}
                    </div>
                </div>

                {error && <Alert variant="error" className="mb-6">{error}</Alert>}

                {loading ? (
                    <LoadingState message="Loading hostels..." />
                ) : hostels.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-gray-500 text-lg">No hostels found matching your criteria.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {hostels.map((hostel) => (
                            <Card key={hostel.id} hover className="relative">
                                {/* Like button */}
                                {isAuthenticated() && isStudent() && (
                                    <button
                                        onClick={() => handleLike(hostel.id)}
                                        className="absolute top-6 right-6 p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow z-10"
                                    >
                                        {likedHostels.includes(hostel.id) ? '❤️' : '🤍'}
                                    </button>
                                )}

                                <div className="mb-6">
                                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{hostel.name}</h3>
                                    <p className="text-gray-500 flex items-center">
                                        <span className="mr-2">📍</span> {hostel.location}
                                    </p>
                                </div>

                                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                                    {hostel.description || 'No description available'}
                                </p>

                                {/* Amenities */}
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {hostel.amenities?.wifi && <Badge variant="info">📶 WiFi</Badge>}
                                    {hostel.amenities?.laundry && <Badge variant="info">🧺 Laundry</Badge>}
                                    {hostel.amenities?.food && <Badge variant="info">🍽️ Food</Badge>}
                                    {hostel.amenities?.study_room && <Badge variant="info">📚 Study Room</Badge>}
                                    {hostel.amenities?.parking && <Badge variant="info">🅿️ Parking</Badge>}
                                </div>

                                <Link to={`/hostels/${hostel.id}`}>
                                    <Button variant="primary" className="w-full">
                                        View Details
                                    </Button>
                                </Link>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
