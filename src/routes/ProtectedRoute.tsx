import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../context/useAuth"

import Navbar from "../components/Navbar"

const ProtectedRoute = () => {
  const { user, loading } = useAuth()

  if (loading) return <p>Loading...</p>

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="w-full h-screen bg-[#131517] flex flex-col overflow-hidden relative">
      {/* Background ambient glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#00FF82] rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      {/* Shared Navbar */}
      <div className="shrink-0 relative z-10">
        <Navbar />
      </div>

      {/* Page Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative z-10">
        <Outlet />
      </div>
    </div>
  )
}

export default ProtectedRoute