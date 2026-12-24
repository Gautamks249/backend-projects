import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import MyImages from './pages/my-images.jsx'
import UploadImage from './pages/upload-image.jsx'
import './App.css'

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/upload" aria-label="Image Upload App home">
          <span className="brand-mark">I</span>
          <span>Image Upload App</span>
        </NavLink>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            to="/upload"
          >
            Upload image
          </NavLink>
          <NavLink
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            to="/my-images"
          >
            My images
          </NavLink>
        </nav>
      </header>

      <main className="page-content">
        <Routes>
          <Route path="/" element={<Navigate to="/upload" replace />} />
          <Route path="/upload" element={<UploadImage />} />
          <Route path="/my-images" element={<MyImages />} />
          <Route path="*" element={<Navigate to="/upload" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
