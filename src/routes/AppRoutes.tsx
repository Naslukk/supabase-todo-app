import { Routes, Route } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoute"
import PublicRoute from "./PublicRoute"

import Login from "../pages/Login"
import Signup from "../pages/Signup"
import Home from "../pages/Home"
import Tasks from "../pages/Tasks"

const AppRoutes = () => {
  return (
    <Routes>

      {/* Public */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* Protected */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<Home />} />
        <Route path="/tasks" element={<Tasks />} />
      </Route>

    </Routes>
  )
}

export default AppRoutes