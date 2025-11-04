import { useEffect, useState } from 'react'
import { createProduct, getCategories } from '../api'
import { useNavigate } from 'react-router-dom'
import { toast } from "react-toastify";

const CODE_REGEX = /^PROD[-–]\d{4}$/ // chấp nhận "-" hoặc "–"

export default function ProductForm() {
  const nav = useNavigate()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    code: '',
    name: '',
    description: '',
    categoryId: '',
    price: '',
    quantity: '',
    importDate: '' // yyyy-MM-dd
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]))
  }, [])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function validate(values) {
    const errs = {}
    const required = ['code', 'name', 'description', 'categoryId', 'price', 'quantity', 'importDate']
    required.forEach((k) => {
      if (!values[k] && values[k] !== 0) errs[k] = 'Bắt buộc'
    })

    if (values.code && !CODE_REGEX.test(values.code.trim())) {
      errs.code = 'Định dạng phải là PROD-XXXX (X là số)'
    }

    const qty = Number(values.quantity)
    if (!Number.isInteger(qty) || qty <= 0) {
      errs.quantity = 'Số lượng phải là số nguyên > 0'
    }

    const price = Number(values.price)
    if (!(price >= 0)) {
      errs.price = 'Giá phải là số ≥ 0'
    }

    if (values.importDate) {
      const todayStr = new Date().toISOString().slice(0, 10) // yyyy-MM-dd
      if (values.importDate > todayStr) {
        errs.importDate = 'Ngày nhập không được lớn hơn ngày hiện tại'
      }
    }

    return errs
  }

  async function onSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return

    try {
      setSubmitting(true)
      const payload = {
        code: form.code.trim(),
        name: form.name.trim(),
        description: form.description.trim(),
        categoryId: Number(form.categoryId),
        price: Number(form.price),
        quantity: Number(form.quantity),
        importDate: form.importDate
      }

      await createProduct(payload)

      toast.success("✅ Thêm sản phẩm thành công!")
      setTimeout(() => nav('/'), 1000)

    } catch (err) {
      toast.error("❌ Lỗi khi lưu sản phẩm")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h3>Thêm sản phẩm</h3>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label>Mã sản phẩm</label>
          <input className="input" name="code" value={form.code} onChange={onChange} placeholder="PROD-0001" />
          {errors.code && <div className="error">{errors.code}</div>}
        </div>
        <div style={{ flex: 2 }}>
          <label>Tên sản phẩm</label>
          <input className="input" name="name" value={form.name} onChange={onChange} />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label>Thể loại</label>
          <select name="categoryId" value={form.categoryId} onChange={onChange}>
            <option value="">-- Chọn thể loại --</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          {errors.categoryId && <div className="error">{errors.categoryId}</div>}
        </div>
        <div style={{ flex: 1 }}>
          <label>Số lượng</label>
          <input type="number" className="input" name="quantity" value={form.quantity} onChange={onChange} />
          {errors.quantity && <div className="error">{errors.quantity}</div>}
        </div>
        <div style={{ flex: 1 }}>
          <label>Giá (VNĐ)</label>
          <input type="number" className="input" name="price" value={form.price} onChange={onChange} />
          {errors.price && <div className="error">{errors.price}</div>}
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label>Ngày nhập</label>
          <input type="date" className="input" name="importDate" value={form.importDate} onChange={onChange} />
          {errors.importDate && <div className="error">{errors.importDate}</div>}
        </div>
      </div>

      <div className="row">
        <div style={{ flex: 1 }}>
          <label>Mô tả</label>
          <textarea className="input" name="description" rows={3} value={form.description} onChange={onChange} />
          {errors.description && <div className="error">{errors.description}</div>}
        </div>
      </div>

      <div className="actions">
        <button type="submit" disabled={submitting}>Lưu</button>
      </div>
    </form>
  )
}
