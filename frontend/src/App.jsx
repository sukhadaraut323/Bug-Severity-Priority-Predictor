// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// import { AuthProvider, useAuth } from './context/AuthContext'
// import Landing from './pages/Landing'
// import Login from './pages/Login'
// import SubmitBug from './pages/SubmitBug'
// import BugResult from './pages/BugResult'
// import Dashboard from './pages/Dashboard'
// import BugDetail from './pages/BugDetail'
// import Navbar from './components/Navbar'

// function ProtectedRoute({ children, allowedRole }) {
//   const { user } = useAuth()
//   if (!user) return <Navigate to="/" />
//   if (allowedRole && user.role !== allowedRole) return <Navigate to="/" />
//   return children
// }

// function AppRoutes() {
//   return (
//     <>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Landing />} />
//         <Route path="/login/:role" element={<Login />} />
//         <Route path="/submit" element={
//           <ProtectedRoute allowedRole="tester">
//             <SubmitBug />
//           </ProtectedRoute>
//         } />
//         <Route path="/result/:id" element={
//           <ProtectedRoute allowedRole="tester">
//             <BugResult />
//           </ProtectedRoute>
//         } />
//         <Route path="/dashboard" element={
//           <ProtectedRoute allowedRole="project_manager">
//             <Dashboard />
//           </ProtectedRoute>
//         } />
//         <Route path="/bug/:id" element={
//           <ProtectedRoute allowedRole="project_manager">
//             <BugDetail />
//           </ProtectedRoute>
//         } />
//       </Routes>
//     </>
//   )
// }

// export default function App() {
//   return (
//     <AuthProvider>
//       <BrowserRouter>
//         <AppRoutes />
//       </BrowserRouter>
//     </AuthProvider>
//   )
// }

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import SubmitBug from './pages/SubmitBug'
import BugResult from './pages/BugResult'
import Dashboard from './pages/Dashboard'
import BugDetail from './pages/BugDetail'
import DevPortal from './pages/DevPortal'
import RetestPortal from './pages/RetestPortal'
import Navbar from './components/Navbar'

function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/" />
  if (allowedRoles && !allowedRoles.includes(user.role))
    return <Navigate to="/" />
  return children
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login/:role" element={<Login />} />

        {/* TESTER routes */}
        <Route path="/submit" element={
          <ProtectedRoute allowedRoles={['tester']}>
            <SubmitBug />
          </ProtectedRoute>
        } />
        <Route path="/result/:id" element={
          <ProtectedRoute allowedRoles={['tester']}>
            <BugResult />
          </ProtectedRoute>
        } />
        <Route path="/retest" element={
          <ProtectedRoute allowedRoles={['tester']}>
            <RetestPortal />
          </ProtectedRoute>
        } />

        {/* PM routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute allowedRoles={['project_manager']}>
            <Dashboard />
          </ProtectedRoute>
        } />
        <Route path="/bug/:id" element={
          <ProtectedRoute allowedRoles={['project_manager', 'tester', 'developer']}>
            <BugDetail />
          </ProtectedRoute>
        } />

        {/* DEVELOPER routes */}
        <Route path="/dev-portal" element={
          <ProtectedRoute allowedRoles={['developer']}>
            <DevPortal />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}