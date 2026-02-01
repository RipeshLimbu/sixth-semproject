import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import hostelService from '../../services/hostel.service';
import { Card, Badge, Button, Modal, Input, Alert, LoadingState } from '../../components/ui';
import Layout from '../../components/layout/Layout';

// Admin's hostels management page
export default function AdminHostels() {
    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Create hostel modal
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        description: '',
        curfew_time: '',
        visitor_rules: '',
        food_policy: '',
        refund_policy: '',
        amenities: {
            wifi: false,
            laundry: false,
            food: false,
            study_room: false,
            parking: false,
        },
    });
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState('');

    useEffect(() => {
        fetchHostels();
    }, []);

    const fetchHostels = async () => {
        try {
            setLoading(true);
            const data = await hostelService.getMyHostels();
            setHostels(data);
        } catch (err) {
            setError('Failed to load hostels');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleAmenityChange = (amenity) => {
        setFormData({
            ...formData,
            amenities: {
                ...formData.amenities,
                [amenity]: !formData.amenities[amenity],
            },
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        setCreateError('');

        try {
            await hostelService.create(formData);
            setShowCreateModal(false);
            fetchHostels();
            // Reset form
            setFormData({
                name: '',
                location: '',
                description: '',
                curfew_time: '',
                visitor_rules: '',
                food_policy: '',
                refund_policy: '',
                amenities: {
                    wifi: false,
                    laundry: false,
                    food: false,
                    study_room: false,
                    parking: false,
                },
            });
        } catch (err) {
            setCreateError(err.response?.data?.message || 'Failed to create hostel');
        } finally {
            setCreateLoading(false);
        }
    };

    if (loading) {
        return (
            <Layout>
                <LoadingState message="Loading your hostels..." />
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="page-title text-3xl font-bold text-gray-900">My Hostels</h1>
                    <p className="page-subtitle text-gray-500 mt-2">Manage your hostel properties</p>
                </div>
                <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                    + Add Hostel
                </Button>
            </div>

            {error && <Alert variant="error" className="mb-4">{error}</Alert>}

            {hostels.length === 0 ? (
                <Card className="text-center py-12">
                    <p className="text-gray-500 mb-4">You haven't added any hostels yet.</p>
                    <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                        Add Your First Hostel
                    </Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hostels.map((hostel) => (
                        <Card key={hostel.id} hover>
                            <div className="mb-4">
                                <h3 className="text-xl font-semibold text-gray-900">{hostel.name}</h3>
                                <p className="text-gray-500 flex items-center mt-1">
                                    <span className="mr-1">📍</span> {hostel.location}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {hostel.amenities?.wifi && <Badge variant="info">📶 WiFi</Badge>}
                                {hostel.amenities?.laundry && <Badge variant="info">🧺 Laundry</Badge>}
                                {hostel.amenities?.food && <Badge variant="info">🍽️ Food</Badge>}
                                {hostel.amenities?.study_room && <Badge variant="info">📚 Study Room</Badge>}
                                {hostel.amenities?.parking && <Badge variant="info">🅿️ Parking</Badge>}
                            </div>

                            <div className="flex gap-2">
                                <Link to={`/admin/hostels/${hostel.id}/rooms`} className="flex-1">
                                    <Button variant="outline" className="w-full">
                                        Manage Rooms
                                    </Button>
                                </Link>
                                <Link to={`/admin/hostels/${hostel.id}/bookings`} className="flex-1">
                                    <Button variant="primary" className="w-full">
                                        View Bookings
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create Hostel Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Add New Hostel"
                size="lg"
            >
                {createError && <Alert variant="error" className="mb-4">{createError}</Alert>}

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Hostel Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter hostel name"
                            required
                        />
                        <Input
                            label="Location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            placeholder="Enter address"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="label block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your hostel"
                            rows={3}
                            className="input w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Curfew Time"
                            name="curfew_time"
                            value={formData.curfew_time}
                            onChange={handleChange}
                            placeholder="e.g., 10:00 PM"
                        />
                        <Input
                            label="Visitor Rules"
                            name="visitor_rules"
                            value={formData.visitor_rules}
                            onChange={handleChange}
                            placeholder="Visitor policy"
                        />
                        <Input
                            label="Food Policy"
                            name="food_policy"
                            value={formData.food_policy}
                            onChange={handleChange}
                            placeholder="Food arrangements"
                        />
                        <Input
                            label="Refund Policy"
                            name="refund_policy"
                            value={formData.refund_policy}
                            onChange={handleChange}
                            placeholder="Refund terms"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="label block text-sm font-medium text-gray-700 mb-2">
                            Amenities
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {Object.entries(formData.amenities).map(([key, value]) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => handleAmenityChange(key)}
                                    className={`px-4 py-2 rounded-lg border transition-colors ${
                                        value
                                            ? 'bg-blue-500 text-white border-blue-500'
                                            : 'bg-white text-gray-600 border-gray-300'
                                    }`}
                                >
                                    {key.replace('_', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            className="flex-1"
                            onClick={() => setShowCreateModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1"
                            loading={createLoading}
                        >
                            Create Hostel
                        </Button>
                    </div>
                </form>
            </Modal>
        </Layout>
    );
}
