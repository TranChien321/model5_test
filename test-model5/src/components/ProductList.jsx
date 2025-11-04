import { useEffect, useMemo, useState } from 'react'
import { getCategories, getProducts } from '../api'
import { formatDateDDMMYYYY, formatCurrency } from '../utils/format'
import { Link } from 'react-router-dom'

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [q, setQ] = useState('')
  const [categoryId, setCategoryId] = useState('')

  useEffect(() => {
    Promise.all([getProducts(), getCategories()])
      .then(([ps, cats]) => {
        setProducts(ps)
        setCategories(cats)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  // Mapping tên thể loại
  const mapCatName = (id) =>
    categories.find((c) => Number(c.id) === Number(id))?.name || ''

  // Sắp xếp theo tên A-Z
  const sorted = useMemo(() => {
    return [...products].sort((a, b) => a.name.localeCompare(b.name, 'vi'))
  }, [products])

  // Lọc dữ liệu theo tên + thể loại
  const filtered = useMemo(() => {
    const keyword = q.trim().toLowerCase()

    return sorted.filter((p) => {
      const matchName = keyword ? p.name.toLowerCase().includes(keyword) : true
      const matchCat = categoryId ? String(p.categoryId) === String(categoryId) : true
      return matchName && matchCat
    })
  }, [sorted, q, categoryId])

  if (loading) return <p>Đang tải...</p>
  if (error) return <p className="error">{error}</p>

  return (
    <div>
      <h3>Danh sách sản phẩm</h3>

      <div className="toolbar">
        <input
          className="input"
          placeholder="Tìm kiếm theo tên..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
          <option value="">Tất cả thể loại</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      {/* Không có kết quả */}
      {filtered.length === 0 ? (
        <p style={{ marginTop: "20px", fontWeight: "bold", color: "red" }}>
          Không có kết quả
        </p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>STT</th>
              <th>Mã SP</th>
              <th>Tên SP</th>
              <th>Thể loại</th>
              <th>Số lượng</th>
              <th>Giá</th>
              <th>Ngày nhập</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, idx) => (
              <tr key={p.id}>
                <td>{idx + 1}</td>
                <td>{p.code}</td>
                <td>{p.name}</td>
                <td>{mapCatName(p.categoryId)}</td>
                <td>{p.quantity}</td>
                <td>{formatCurrency(p.price)}</td>
                <td>{formatDateDDMMYYYY(p.importDate)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
