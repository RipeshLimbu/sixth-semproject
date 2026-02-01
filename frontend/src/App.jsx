import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { GuestRoute, AdminRoute, StudentRoute } from './routes/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Hostels from './pages/Hostels';
import HostelDetail from './pages/HostelDetail';
import MyBookings from './pages/MyBookings';
import Favorites from './pages/Favorites';
import AdminHostels from './pages/admin/AdminHostels';
import AdminRooms from './pages/admin/AdminRooms';
import AdminBookings from './pages/admin/AdminBookings';

// App component
function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<Home />} />
                    <Route path="/hostels" element={<Hostels />} />
                    <Route path="/hostels/:id" element={<HostelDetail />} />

                    {/* Guest Routes (only for non-authenticated users) */}
                    <Route
                        path="/login"
                        element={
                            <GuestRoute>
                                <Login />
                            </GuestRoute>
                        }
                    />
                    <Route
                        path="/register"
                        element={
                            <GuestRoute>
                                <Register />
                            </GuestRoute>
                        }
                    />

                    {/* Student Routes */}
                    <Route
                        path="/my-bookings"
                        element={
                            <StudentRoute>
                                <MyBookings />
                            </StudentRoute>
                        }
                    />
                    <Route
                        path="/favorites"
                        element={
                            <StudentRoute>
                                <Favorites />
                            </StudentRoute>
                        }
                    />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/hostels"
                        element={
                            <AdminRoute>
                                <AdminHostels />
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/hostels/:hostelId/rooms"
                        element={
                            <AdminRoute>
                                <AdminRooms />
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/hostels/:hostelId/bookings"
                        element={
                            <AdminRoute>
                                <AdminBookings />
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/bookings"
                        element={
                            <AdminRoute>
                                <AdminHostels />
                            </AdminRoute>
                        }
                    />

                    {/* Fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
