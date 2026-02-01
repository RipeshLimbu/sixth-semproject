import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import hostelService from '../../services/hostel.service';
import roomService from '../../services/room.service';
import { Card, Badge, Button, Modal, Input, Alert, LoadingState } from '../../components/ui';
import Layout from '../../components/layout/Layout';

// Admin's room management page
export default function AdminRooms() {
    const { hostelId } = useParams();
    const [hostel, setHostel] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Create room modal
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [formData, setFormData] = useState({
        roomNumber: '',
        price: '',
        capacity: 1,
    });
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState('');

    useEffect(() => {
        fetchData();
    }, [hostelId]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [hostelData, roomsData] = await Promise.all([
                hostelService.getById(hostelId),
                roomService.getByHostel(hostelId),
            ]);
            setHostel(hostelData);
            setRooms(roomsData);
        } catch (err) {
            setError('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        setCreateError('');

        try {
            await roomService.create({
                hostelId: parseInt(hostelId),
                roomNumber: formData.roomNumber,
                price: parseFloat(formData.price),
                capacity: parseInt(formData.capacity),
            });
            setShowCreateModal(false);
            fetchData();
            setFormData({ roomNumber: '', price: '', capacity: 1 });
        } catch (err) {
            setCreateError(err.response?.data?.message || 'Failed to add room');
        } finally {
            setCreateLoading(false);
        }
    };

    const handleToggleAvailability = async (room) => {
        try {
            await roomService.update(room.id, {
                price: room.price,
                capacity: room.capacity,
                is_available: !room.available,
            });
            fetchData();
        } catch (err) {
            console.error('Failed to update room');
        }
    };

    if (loading) {
        return (
            <Layout>
                <LoadingState message="Loading rooms..." />
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="mb-4">
                <Link to="/admin/hostels" className="text-blue-500 hover:text-blue-600">
                    ← Back to Hostels
                </Link>
            </div>

            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="page-title text-3xl font-bold text-gray-900">
                        {hostel?.name} - Rooms
                    </h1>
                    <p className="page-subtitle text-gray-500 mt-2">Manage rooms for this hostel</p>
                </div>
                <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                    + Add Room
                </Button>
            </div>

            {error && <Alert variant="error" className="mb-4">{error}</Alert>}

            {rooms.length === 0 ? (
                <Card className="text-center py-12">
                    <p className="text-gray-500 mb-4">No rooms added yet.</p>
                    <Button variant="primary" onClick={() => setShowCreateModal(true)}>
                        Add First Room
                    </Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rooms.map((room) => (
                        <Card key={room.id}>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900">
                                        Room {room.roomNumber}
                                    </h3>
                                    <p className="text-2xl font-bold text-blue-500 mt-1">
                                        ₹{room.price.toLocaleString()}<span className="text-sm text-gray-500">/month</span>
                                    </p>
                                </div>
                                <Badge variant={room.available ? 'success' : 'error'}>
                                    {room.available ? 'Available' : 'Full/Unavailable'}
                                </Badge>
                            </div>

                            <div className="space-y-2 mb-4">
                                <p className="text-gray-600 text-sm">
                                    <span className="font-medium">Capacity:</span> {room.capacity} person(s)
                                </p>
                                <p className="text-gray-600 text-sm">
                                    <span className="font-medium">Occupied:</span> {room.occupiedCount}/{room.capacity}
                                </p>
                            </div>

                            {room.roommates && room.roommates.length > 0 && (
                                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                                    <h4 className="text-sm font-medium text-gray-700 mb-2">Current Occupants:</h4>
                                    {room.roommates.map((mate, idx) => (
                                        <div key={idx} className="text-sm text-gray-600">
                                            {mate.name} • {mate.gender} • {mate.college}
                                        </div>
                                    ))}
                                </div>
                            )}

                            <Button
                                variant={room.available ? 'danger' : 'secondary'}
                                className="w-full"
                                onClick={() => handleToggleAvailability(room)}
                            >
                                {room.available ? 'Mark Unavailable' : 'Mark Available'}
                            </Button>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create Room Modal */}
            <Modal
                isOpen={showCreateModal}
                onClose={() => setShowCreateModal(false)}
                title="Add New Room"
            >
                {createError && <Alert variant="error" className="mb-4">{createError}</Alert>}

                <form onSubmit={handleSubmit}>
                    <Input
                        label="Room Number"
                        name="roomNumber"
                        value={formData.roomNumber}
                        onChange={handleChange}
                        placeholder="e.g., 101, A1"
                        required
                    />

                    <Input
                        label="Price (per month)"
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="Enter monthly rent"
                        required
                    />

                    <Input
                        label="Capacity"
                        type="number"
                        name="capacity"
                        value={formData.capacity}
                        onChange={handleChange}
                        min="1"
                        max="10"
                        required
                    />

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
                            Add Room
                        </Button>
                    </div>
                </form>
            </Modal>
        </Layout>
    );
}
