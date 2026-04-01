import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import EleveDashboard from './pages/dashboard/EleveDashboard'
import EnseignantDashboard from './pages/dashboard/EnseignantDashboard'
import SurveillantDashboard from './pages/dashboard/SurveillantDashboard'
import DirectionDashboard from './pages/dashboard/DirectionDashboard'
import ProtectedRoute from './routes/ProtectedRoute'

function RoleRouter() {
  const { user, role, loading } = useAuth()

  if (loading) return <p>Chargement...</p>
  if (!user) return <Navigate to="/login" />

  if (role === 'eleve') return <Navigate to="/eleve" />
  if (role === 'enseignant') return <Navigate to="/enseignant" />
  if (role === 'surveillant') return <Navigate to="/surveillant" />
  if (role === 'direction') return <Navigate to="/direction" />

  return <Navigate to="/login" />
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<RoleRouter />} />

          <Route path="/eleve" element={
            <ProtectedRoute allowedRoles={['eleve']}>
              <EleveDashboard />
            </ProtectedRoute>
          } />

          <Route path="/enseignant" element={
            <ProtectedRoute allowedRoles={['enseignant']}>
              <EnseignantDashboard />
            </ProtectedRoute>
          } />

          <Route path="/surveillant" element={
            <ProtectedRoute allowedRoles={['surveillant']}>
              <SurveillantDashboard />
            </ProtectedRoute>
          } />

          <Route path="/direction" element={
            <ProtectedRoute allowedRoles={['direction']}>
              <DirectionDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
