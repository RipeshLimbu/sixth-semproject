import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import hostelService from '../../services/hostel.service';
import bookingService from '../../services/booking.service';
import { Card, Badge, StatusBadge, Button, Modal, Input, Alert, LoadingState } from '../../components/ui';
import Layout from '../../components/layout/Layout';

// Admin's booking management page
export default function AdminBookings() {
    const { hostelId } = useParams();
    const [hostel, setHostel] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Reject modal
    const [showRejectModal, setShowRejectModal] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [rejectReason, setRejectReason] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        fetchData();
    }, [hostelId]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [hostelData, bookingsData] = await Promise.all([
                hostelService.getById(hostelId),
                bookingService.getHostelBookings(hostelId),
            ]);
            setHostel(hostelData);
            setBookings(bookingsData);
        } catch (err) {
            setError('Failed to load data');
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (bookingId) => {
        setActionLoading(true);
        try {
            await bookingService.approve(bookingId);
            fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to approve booking');
        } finally {
            setActionLoading(false);
        }
    };

    const handleRejectClick = (booking) => {
        setSelectedBooking(booking);
        setRejectReason('');
        setShowRejectModal(true);
    };

    const handleReject = async () => {
        if (!rejectReason.trim()) {
            return;
        }
        setActionLoading(true);
        try {
            await bookingService.reject(selectedBooking.id, rejectReason);
            setShowRejectModal(false);
            fetchData();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reject booking');
        } finally {
            setActionLoading(false);
        }
    };

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    if (loading) {
        return (
            <Layout>
                <LoadingState message="Loading bookings..." />
            </Layout>
        );
    }

    const pendingBookings = bookings.filter(b => b.status === 'pending');
    const processedBookings = bookings.filter(b => b.status !== 'pending');

    return (
        <Layout>
            <div className="mb-4">
                <Link to="/admin/hostels" className="text-blue-500 hover:text-blue-600">
                    ← Back to Hostels
                </Link>
            </div>

            <div className="mb-8">
                <h1 className="page-title text-3xl font-bold text-gray-900">
                    {hostel?.name} - Bookings
                </h1>
                <p className="page-subtitle text-gray-500 mt-2">Manage booking requests</p>
            </div>

            {error && <Alert variant="error" className="mb-4" onClose={() => setError('')}>{error}</Alert>}

            {/* Pending Bookings */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Pending Requests ({pendingBookings.length})
                </h2>
                
                {pendingBookings.length === 0 ? (
                    <Card>
                        <p className="text-gray-500 text-center py-4">No pending booking requests.</p>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {pendingBookings.map((booking) => (
                            <Card key={booking.id}>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                {booking.studentName}
                                            </h3>
                                            <StatusBadge status={booking.status} />
                                        </div>
                                        <p className="text-gray-600">{booking.studentEmail}</p>
                                        <p className="text-gray-500 text-sm mt-1">
                                            Room: {booking.roomNumber} • {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                                            <span className="ml-2 text-blue-500">
                                                ({booking.durationType.replace('_', ' ')})
                                            </span>
                                        </p>
                                    </div>

                                    <div className="flex gap-2 mt-4 md:mt-0">
                                        <Button
                                            variant="secondary"
                                            onClick={() => handleApprove(booking.id)}
                                            disabled={actionLoading}
                                        >
                                            ✓ Approve
                                        </Button>
                                        <Button
                                            variant="danger"
                                            onClick={() => handleRejectClick(booking)}
                                            disabled={actionLoading}
                                        >
                                            ✗ Reject
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Processed Bookings */}
            <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Processed Bookings ({processedBookings.length})
                </h2>
                
                {processedBookings.length === 0 ? (
                    <Card>
                        <p className="text-gray-500 text-center py-4">No processed bookings yet.</p>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {processedBookings.map((booking) => (
                            <Card key={booking.id}>
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">
                                                {booking.studentName}
                                            </h3>
                                            <StatusBadge status={booking.status} />
                                        </div>
                                        <p className="text-gray-600">{booking.studentEmail}</p>
                                        <p className="text-gray-500 text-sm mt-1">
                                            Room: {booking.roomNumber} • {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                                        </p>
                                    </div>

                                    {booking.status === 'approved' && (
                                        <Link to={`/admin/bookings/${booking.id}/documents`}>
                                            <Button variant="outline">
                                                View Documents
                                            </Button>
                                        </Link>
                                    )}
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

            {/* Reject Modal */}
            <Modal
                isOpen={showRejectModal}
                onClose={() => setShowRejectModal(false)}
                title="Reject Booking"
            >
                <p className="text-gray-600 mb-4">
                    Please provide a reason for rejecting this booking request.
                </p>

                <div className="mb-4">
                    <label className="label block text-sm font-medium text-gray-700 mb-1">
                        Rejection Reason <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={rejectReason}
                        onChange={(e) => setRejectReason(e.target.value)}
                        placeholder="Enter reason for rejection"
                        rows={3}
                        className="input w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                </div>

                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => setShowRejectModal(false)}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="danger"
                        className="flex-1"
                        onClick={handleReject}
                        loading={actionLoading}
                        disabled={!rejectReason.trim()}
                    >
                        Reject Booking
                    </Button>
                </div>
            </Modal>
        </Layout>
    );
}
