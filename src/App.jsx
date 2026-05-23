import { Routes, Route } from 'react-router-dom'
import UserLayout from './components/UserLayout'
import AdminLayout from './components/AdminLayout'
import Home from './pages/Home'
import AdminDashboard from './pages/AdminDashboard'

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<UserLayout />}>
          <Route index element={<Home />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
