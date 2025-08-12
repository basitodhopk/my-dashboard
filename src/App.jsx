import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Register from './pages/Register'
import Typography from './pages/Typography'
import Colors from './pages/Colors'
import Medical from './pages/Medical'
import Medication from './pages/Medication'
import Users from './pages/Users' // Added Users page


export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="typography" element={<Typography />} />
        <Route path="colors" element={<Colors />} />
        <Route path="medical" element={<Medical />} />
        <Route path="medication" element={<Medication />} />
        <Route path="users" element={<Users />} /> {/* Added Users route */}
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
