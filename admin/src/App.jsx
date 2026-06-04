import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import PortfolioList from './pages/portfolio/PortfolioList'
import PortfolioForm from './pages/portfolio/PortfolioForm'
import Categories from './pages/Categories'
import Quotes from './pages/Quotes'
import ServiceList from './pages/services/ServiceList'
import ServiceForm from './pages/services/ServiceForm'

function PrivateRoute({ children }) {
  return localStorage.getItem('adminToken') ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="portfolio" element={<PortfolioList />} />
        <Route path="portfolio/add" element={<PortfolioForm />} />
        <Route path="portfolio/edit/:id" element={<PortfolioForm />} />
        <Route path="services" element={<ServiceList />} />
        <Route path="services/add" element={<ServiceForm />} />
        <Route path="services/edit/:id" element={<ServiceForm />} />
        <Route path="categories" element={<Categories />} />
        <Route path="quotes" element={<Quotes />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
