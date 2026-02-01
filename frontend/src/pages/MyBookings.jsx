import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import bookingService from '../services/booking.service';
import { Card, Badge, StatusBadge, Button, Modal, Input, Alert, LoadingState } from '../components/ui';
import Layout from '../components/layout/Layout';

// Student's bookings page
export default function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // Document upload modal
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [uploadType, setUploadType] = useState('id_proof');
    const [uploadFile, setUploadFile] = useState(null);
    const [uploadLoading, setUploadLoading] = useState(false);
    const [uploadError, setUploadError] = useState('');
    const [uploadSuccess, setUploadSuccess] = useState('');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            setLoading(true);
            const data = await bookingService.getMyBookings();
            setBookings(data);
        } catch (err) {
            setError('Failed to load bookings');
        } finally {
            setLoading(false);
        }
    };

    const handleUploadDocument = (booking) => {
        setSelectedBooking(booking);
        setShowUploadModal(true);
        setUploadError('');
        setUploadSuccess('');
        setUploadFile(null);
    };

    const handleSubmitUpload = async (e) => {
        e.preventDefault();
        if (!uploadFile) {
            setUploadError('Please select a file');
            return;
        }

        setUploadLoading(true);
        setUploadError('');

        try {
            await bookingService.uploadDocument(selectedBooking.id, uploadType, uploadFile);
            setUploadSuccess('Document uploaded successfully!');
            setTimeout(() => {
                setShowUploadModal(false);
            }, 2000);
        } catch (err) {
            setUploadError(err.response?.data?.message || 'Failed to upload document');
        } finally {
            setUploadLoading(false);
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
                <LoadingState message="Loading your bookings..." />
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="page-header mb-8">
                <h1 className="page-title text-3xl font-bold text-gray-900">My Bookings</h1>
                <p className="page-subtitle text-gray-500 mt-2">Track your booking requests and status</p>
            </div>

            {error && <Alert variant="error" className="mb-4">{error}</Alert>}

            {bookings.length === 0 ? (
                <Card className="text-center py-12">
                    <p className="text-gray-500 mb-4">You haven't made any bookings yet.</p>
                    <Link to="/hostels">
                        <Button variant="primary">Browse Hostels</Button>
                    </Link>
                </Card>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => (
                        <Card key={booking.id}>
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {booking.hostelName}
                                        </h3>
                                        <StatusBadge status={booking.status} />
                                    </div>
                                    <p className="text-gray-600">Room: {booking.roomNumber}</p>
                                    <p className="text-gray-500 text-sm mt-1">
                                        {formatDate(booking.startDate)} - {formatDate(booking.endDate)}
                                        <span className="ml-2 text-blue-500">
                                            ({booking.durationType.replace('_', ' ')})
                                        </span>
                                    </p>
                                    
                                    {booking.status === 'rejected' && booking.rejectionReason && (
                                        <div className="mt-3 p-3 bg-red-50 rounded-lg">
                                            <p className="text-sm text-red-700">
                                                <span className="font-medium">Rejection Reason:</span> {booking.rejectionReason}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-4 md:mt-0 md:ml-4">
                                    {booking.status === 'approved' && (
                                        <Button
                                            variant="outline"
                                            onClick={() => handleUploadDocument(booking)}
                                        >
                                            Upload Documents
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Upload Document Modal */}
            <Modal
                isOpen={showUploadModal}
                onClose={() => setShowUploadModal(false)}
                title="Upload Document"
            >
                {uploadError && <Alert variant="error" className="mb-4">{uploadError}</Alert>}
                {uploadSuccess && <Alert variant="success" className="mb-4">{uploadSuccess}</Alert>}

                <form onSubmit={handleSubmitUpload}>
                    <div className="mb-4">
                        <label className="label block text-sm font-medium text-gray-700 mb-2">
                            Document Type
                        </label>
                        <select
                            value={uploadType}
                            onChange={(e) => setUploadType(e.target.value)}
                            className="input w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="id_proof">ID Proof</option>
                            <option value="college_id">College ID</option>
                            <option value="address_proof">Address Proof</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="label block text-sm font-medium text-gray-700 mb-2">
                            Select File
                        </label>
                        <input
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) => setUploadFile(e.target.files[0])}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                            Accepted formats: PDF, JPG, PNG (Max 5MB)
                        </p>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            className="flex-1"
                            onClick={() => setShowUploadModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            className="flex-1"
                            loading={uploadLoading}
                        >
                            Upload
                        </Button>
                    </div>
                </form>
            </Modal>
        </Layout>
    );
}
