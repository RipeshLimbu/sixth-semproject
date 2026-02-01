import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import hostelService from '../services/hostel.service';
import roomService from '../services/room.service';
import bookingService from '../services/booking.service';
import { useAuth } from '../context/AuthContext';
import { Card, Badge, Button, Modal, Input, Alert, LoadingState } from '../components/ui';
import Layout from '../components/layout/Layout';

// Hostel detail page with rooms
export default function HostelDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, isStudent } = useAuth();
    
    const [hostel, setHostel] = useState(null);
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Booking modal state
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const [bookingData, setBookingData] = useState({
        startDate: '',
        endDate: '',
        durationType: 'custom',
    });
    const [bookingLoading, setBookingLoading] = useState(false);
    const [bookingError, setBookingError] = useState('');
    const [bookingSuccess, setBookingSuccess] = useState('');

    useEffect(() => {
        fetchHostelDetails();
    }, [id]);

    const fetchHostelDetails = async () => {
        try {
            setLoading(true);
            const [hostelData, roomsData] = await Promise.all([
                hostelService.getById(id),
                roomService.getByHostel(id),
            ]);
            setHostel(hostelData);
            setRooms(roomsData);
        } catch (err) {
            setError('Failed to load hostel details');
        } finally {
            setLoading(false);
        }
    };

    const handleBookRoom = (room) => {
        if (!isAuthenticated()) {
            navigate('/login');
            return;
        }
        setSelectedRoom(room);
        setShowBookingModal(true);
        setBookingError('');
        setBookingSuccess('');
    };

    const handleDurationChange = (type) => {
        const today = new Date();
        let endDate = new Date();
        
        if (type === '3_months') {
            endDate.setMonth(today.getMonth() + 3);
        } else if (type === '6_months') {
            endDate.setMonth(today.getMonth() + 6);
        }
        
        setBookingData({
            ...bookingData,
            durationType: type,
            startDate: today.toISOString().split('T')[0],
            endDate: type !== 'custom' ? endDate.toISOString().split('T')[0] : bookingData.endDate,
        });
    };

    const handleSubmitBooking = async (e) => {
        e.preventDefault();
        setBookingLoading(true);
        setBookingError('');

        try {
            await bookingService.create({
                roomId: selectedRoom.id,
                startDate: bookingData.startDate,
                endDate: bookingData.endDate,
                durationType: bookingData.durationType,
            });
            setBookingSuccess('Booking request submitted successfully!');
            setTimeout(() => {
                setShowBookingModal(false);
                navigate('/my-bookings');
            }, 2000);
        } catch (err) {
            setBookingError(err.response?.data?.message || 'Failed to submit booking');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) {
        return (
            <Layout>
                <LoadingState message="Loading hostel details..." />
            </Layout>
        );
    }

    if (error || !hostel) {
        return (
            <Layout>
                <Alert variant="error">{error || 'Hostel not found'}</Alert>
            </Layout>
        );
    }

    return (
        <Layout>
            {/* Hostel Info */}
            <Card className="mb-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{hostel.name}</h1>
                        <p className="text-gray-500 flex items-center mt-2">
                            <span className="mr-2">📍</span> {hostel.location}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4 md:mt-0">
                        {hostel.amenities?.wifi && <Badge variant="info">📶 WiFi</Badge>}
                        {hostel.amenities?.laundry && <Badge variant="info">🧺 Laundry</Badge>}
                        {hostel.amenities?.food && <Badge variant="info">🍽️ Food</Badge>}
                        {hostel.amenities?.study_room && <Badge variant="info">📚 Study Room</Badge>}
                        {hostel.amenities?.parking && <Badge variant="info">🅿️ Parking</Badge>}
                    </div>
                </div>

                <p className="text-gray-600 mt-4">{hostel.description}</p>

                {/* Policies */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200">
                    {hostel.curfew_time && (
                        <div>
                            <h4 className="font-medium text-gray-900">⏰ Curfew Time</h4>
                            <p className="text-gray-600 text-sm mt-1">{hostel.curfew_time}</p>
                        </div>
                    )}
                    {hostel.visitor_rules && (
                        <div>
                            <h4 className="font-medium text-gray-900">👥 Visitor Rules</h4>
                            <p className="text-gray-600 text-sm mt-1">{hostel.visitor_rules}</p>
                        </div>
                    )}
                    {hostel.food_policy && (
                        <div>
                            <h4 className="font-medium text-gray-900">🍽️ Food Policy</h4>
                            <p className="text-gray-600 text-sm mt-1">{hostel.food_policy}</p>
                        </div>
                    )}
                    {hostel.refund_policy && (
                        <div>
                            <h4 className="font-medium text-gray-900">💰 Refund Policy</h4>
                            <p className="text-gray-600 text-sm mt-1">{hostel.refund_policy}</p>
                        </div>
                    )}
                </div>
            </Card>

            {/* Rooms */}
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Available Rooms</h2>
            
            {rooms.length === 0 ? (
                <Card>
                    <p className="text-gray-500 text-center py-8">No rooms available at this hostel.</p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {rooms.map((room) => (
                        <Card key={room.id} className="relative">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-xl font-semibold text-gray-900">Room {room.roomNumber}</h3>
                                    <p className="text-2xl font-bold text-blue-500 mt-1">
                                        ₹{room.price.toLocaleString()}<span className="text-sm text-gray-500">/month</span>
                                    </p>
                                </div>
                                <Badge variant={room.available ? 'success' : 'error'}>
                                    {room.available ? 'Available' : 'Full'}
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

                            {/* Roommates info */}
                            {room.roommates && room.roommates.length > 0 && (
                                <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                                    <h4 className="text-sm font-medium text-gray-700 mb-2">Current Roommates:</h4>
                                    {room.roommates.map((mate, idx) => (
                                        <div key={idx} className="text-sm text-gray-600">
                                            {mate.name} • {mate.gender} • {mate.college}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {isStudent() && room.available && (
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => handleBookRoom(room)}
                                >
                                    Book Now
                                </Button>
                            )}
                        </Card>
                    ))}
                </div>
            )}

            {/* Booking Modal */}
            <Modal
                isOpen={showBookingModal}
                onClose={() => setShowBookingModal(false)}
                title={`Book Room ${selectedRoom?.roomNumber}`}
            >
                {bookingError && <Alert variant="error" className="mb-4">{bookingError}</Alert>}
                {bookingSuccess && <Alert variant="success" className="mb-4">{bookingSuccess}</Alert>}

                <form onSubmit={handleSubmitBooking}>
                    <div className="mb-4">
                        <label className="label block text-sm font-medium text-gray-700 mb-2">
                            Duration Type
                        </label>
                        <div className="flex gap-2">
                            {['3_months', '6_months', 'custom'].map((type) => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => handleDurationChange(type)}
                                    className={`px-4 py-2 rounded-lg border transition-colors ${
                                        bookingData.durationType === type
                                            ? 'bg-blue-500 text-white border-blue-500'
                                            : 'bg-white text-gray-600 border-gray-300'
                                    }`}
                                >
                                    {type === '3_months' ? '3 Months' : type === '6_months' ? '6 Months' : 'Custom'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <Input
                        label="Start Date"
                        type="date"
                        name="startDate"
                        value={bookingData.startDate}
                        onChange={(e) => setBookingData({ ...bookingData, startDate: e.target.value })}
                        required
                    />

                    <Input
                        label="End Date"
                        type="date"
                        name="endDate"
                        value={bookingData.endDate}
                        onChange={(e) => setBookingData({ ...bookingData, endDate: e.target.value })}
                        required
                        disabled={bookingData.durationType !== 'custom'}
                    />

                    <div className="flex gap-3 mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            className="flex-1"
                            onClick={() => setShowBookingModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1"
                            loading={bookingLoading}
                        >
                            Submit Booking
                        </Button>
                    </div>
                </form>
            </Modal>
        </Layout>
    );
}
