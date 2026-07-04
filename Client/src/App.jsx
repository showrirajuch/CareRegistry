import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';

// Layouts
import CustomerLayout from './layouts/CustomerLayout';
import AgentLayout from './layouts/AgentLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import Landing from './pages/Landing';
import Login from './pages/Authentication/Login';
import Register from './pages/Authentication/Register';

// Customer Pages
import CustomerDashboard from './pages/Customer/Dashboard';
import RaiseComplaint from './pages/Customer/RaiseComplaint';
import MyComplaints from './pages/Customer/MyComplaints';
import ComplaintDetails from './pages/Customer/ComplaintDetails';
import CustomerProfile from './pages/Customer/Profile';

// Agent Pages
import AgentDashboard from './pages/Agent/Dashboard';
import AssignedComplaints from './pages/Agent/AssignedComplaints';
import AgentProfile from './pages/Agent/Profile';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import ManageUsers from './pages/Admin/ManageUsers';
import ManageAgents from './pages/Admin/ManageAgents';
import ManageComplaints from './pages/Admin/ManageComplaints';
import Reports from './pages/Admin/Reports';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected Customer Routes */}
            <Route 
              path="/customer" 
              element={
                <ProtectedRoute allowedRoles={['Customer']}>
                  <CustomerLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<CustomerDashboard />} />
              <Route path="raise-complaint" element={<RaiseComplaint />} />
              <Route path="complaints" element={<MyComplaints />} />
              <Route path="complaints/:id" element={<ComplaintDetails />} />
              <Route path="profile" element={<CustomerProfile />} />
            </Route>

            {/* Protected Agent Routes */}
            <Route 
              path="/agent" 
              element={
                <ProtectedRoute allowedRoles={['Agent']}>
                  <AgentLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AgentDashboard />} />
              <Route path="complaints" element={<AssignedComplaints />} />
              <Route path="profile" element={<AgentProfile />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute allowedRoles={['Admin']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<AdminDashboard />} />
              <Route path="users" element={<ManageUsers />} />
              <Route path="agents" element={<ManageAgents />} />
              <Route path="complaints" element={<ManageComplaints />} />
              <Route path="reports" element={<Reports />} />
            </Route>

            {/* Redirect all unmatched routes to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
