import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import likeService from '../services/like.service';
import { Card, Badge, Button, Alert, LoadingState } from '../components/ui';
import Layout from '../components/layout/Layout';

// Student's favorite hostels page
export default function Favorites() {
    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            setLoading(true);
            const data = await likeService.getLiked();
            setHostels(data);
        } catch (err) {
            setError('Failed to load favorites');
        } finally {
            setLoading(false);
        }
    };

    const handleUnlike = async (hostelId) => {
        try {
            await likeService.unlike(hostelId);
            setHostels(hostels.filter(h => h.id !== hostelId));
        } catch (err) {
            console.error('Failed to unlike hostel');
        }
    };

    if (loading) {
        return (
            <Layout>
                <LoadingState message="Loading your favorites..." />
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="page-header mb-8">
                <h1 className="page-title text-3xl font-bold text-gray-900">My Favorites</h1>
                <p className="page-subtitle text-gray-500 mt-2">Hostels you've saved for later</p>
            </div>

            {error && <Alert variant="error" className="mb-4">{error}</Alert>}

            {hostels.length === 0 ? (
                <Card className="text-center py-12">
                    <p className="text-gray-500 mb-4">You haven't saved any hostels yet.</p>
                    <Link to="/hostels">
                        <Button variant="primary">Browse Hostels</Button>
                    </Link>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hostels.map((hostel) => (
                        <Card key={hostel.id} className="relative">
                            <button
                                onClick={() => handleUnlike(hostel.id)}
                                className="absolute top-4 right-4 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
                                title="Remove from favorites"
                            >
                                ❤️
                            </button>

                            <div className="mb-4">
                                <h3 className="text-xl font-semibold text-gray-900">{hostel.name}</h3>
                                <p className="text-gray-500 flex items-center mt-1">
                                    <span className="mr-1">📍</span> {hostel.location}
                                </p>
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
        </Layout>
    );
}
