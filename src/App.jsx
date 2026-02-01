import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { ROLES } from './utils/constants';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Public Pages
import Home from './pages/Home';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import Login from './pages/Login';
import Register from './pages/Register';

// Attendee Pages
import AttendeeDashboard from './pages/attendee/Dashboard';
import MyTickets from './pages/attendee/MyTickets';
import SavedEvents from './pages/attendee/SavedEvents';

// Organizer Pages
import OrganizerDashboard from './pages/organizer/Dashboard';
import CreateEvent from './pages/organizer/CreateEvent';
import EditEvent from './pages/organizer/EditEvent';
import MyEvents from './pages/organizer/MyEvents';
import EventAnalytics from './pages/organizer/EventAnalytics';
import AttendeeList from './pages/organizer/AttendeeList';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import UserManagement from './pages/admin/UserManagement';
import EventModeration from './pages/admin/EventModeration';
import PlatformAnalytics from './pages/admin/PlatformAnalytics';
import Reports from './pages/admin/Reports';

import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen flex flex-col bg-[#F8F7FA]">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Attendee Routes */}
              <Route
                path="/attendee"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ATTENDEE, ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <AttendeeDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/attendee/tickets"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ATTENDEE, ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <MyTickets />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/attendee/saved"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ATTENDEE, ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <SavedEvents />
                  </ProtectedRoute>
                }
              />

              {/* Organizer Routes - Only Organizers and Admins */}
              <Route
                path="/organizer"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <OrganizerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/create-event"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <CreateEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/edit-event/:id"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <EditEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/my-events"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <MyEvents />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/analytics/:id"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <EventAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/organizer/attendees/:id"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ORGANIZER, ROLES.ADMIN]}>
                    <AttendeeList />
                  </ProtectedRoute>
                }
              />

              {/* Admin Routes - Only Admins */}
              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/users"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                    <UserManagement />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/events"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                    <EventModeration />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/analytics"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                    <PlatformAnalytics />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                    <Reports />
                  </ProtectedRoute>
                }
              />

              {/* Legacy Dashboard Redirect */}
              <Route path="/dashboard/*" element={<Navigate to="/attendee" replace />} />

              {/* 404 - Catch All */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </Provider>
  );
}

export default App;
