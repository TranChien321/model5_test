import { Routes, Route, Link } from 'react-router-dom'
import ProductList from './components/ProductList'
import ProductForm from './components/ProductForm'

export default function App() {
  return (
    <div className="container">
      <div className="header">
        <h2>TIT Pharmacy</h2>
        <nav className="actions">
          <Link to="/">Danh sách</Link>
          <Link to="/create">Thêm sản phẩm</Link>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/create" element={<ProductForm />} />
      </Routes>
    </div>
  )
}
