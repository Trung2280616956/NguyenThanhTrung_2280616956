import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { SocketProvider } from './contexts/SocketContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import TicketValidation from './pages/TicketValidation'
import ManualInspection from './pages/ManualInspection'
import AdminUsers from './pages/AdminUsers'
import PurchaseTicket from './pages/PurchaseTicket'
import MyTickets from './pages/MyTickets'
import TopUp from './pages/TopUp'
import TransactionHistory from './pages/TransactionHistory'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import Notification from './components/Notification'
import Violations from './pages/Violations'
import Stations from './pages/Stations'
import ReportsDashboard from './pages/ReportsDashboard'

function App() {
  return (
    <ErrorBoundary>
      <SocketProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route path="/" element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                
                {/* Passenger */}
                <Route
                  path="passenger/purchase"
                  element={
                    <ProtectedRoute allowedRoles={['passenger', 'admin']}>
                      <PurchaseTicket />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="passenger/tickets"
                  element={
                    <ProtectedRoute allowedRoles={['passenger', 'admin']}>
                      <MyTickets />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="passenger/topup"
                  element={
                    <ProtectedRoute allowedRoles={['passenger', 'admin']}>
                      <TopUp />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="passenger/transactions"
                  element={
                    <ProtectedRoute allowedRoles={['passenger', 'admin']}>
                      <TransactionHistory />
                    </ProtectedRoute>
                  }
                />
                
                {/* Staff */}
                <Route
                  path="metro/validate"
                  element={
                    <ProtectedRoute allowedRoles={['staff', 'admin']}>
                      <TicketValidation />
                    </ProtectedRoute>
                  }
                />
                
                {/* Inspector */}
                <Route
                  path="metro/inspection"
                  element={
                    <ProtectedRoute allowedRoles={['inspector', 'admin']}>
                      <ManualInspection />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="inspector/violations"
                  element={
                    <ProtectedRoute allowedRoles={['inspector', 'admin']}>
                      <Violations />
                    </ProtectedRoute>
                  }
                />
                
                {/* Admin */}
                <Route
                  path="admin/users"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <AdminUsers />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="admin/stations"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <Stations />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="admin/reports"
                  element={
                    <ProtectedRoute allowedRoles={['admin']}>
                      <ReportsDashboard />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
            <Notification />
          </BrowserRouter>
        </AuthProvider>
      </SocketProvider>
    </ErrorBoundary>
  )
}

export default App
