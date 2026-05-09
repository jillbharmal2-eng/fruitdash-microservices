import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import { inventoryApi, orderApi } from '../services/api'

/**
 * Fruits Page
 *
 * ADMIN: Can add, edit, delete fruits
 * USER:  Can view fruits and place orders
 */
export default function FruitsPage() {
  const { isAdmin } = useAuth()

  const [fruits, setFruits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Modal state for add/edit
  const [showModal, setShowModal] = useState(false)
  const [editingFruit, setEditingFruit] = useState(null)
  const [form, setForm] = useState({ name: '', price: '', quantity: '', imageUrl: '' })

  // Order modal state
  const [orderModal, setOrderModal] = useState(null)
  const [orderQty, setOrderQty] = useState(1)

  useEffect(() => {
    loadFruits()
  }, [])

  async function loadFruits() {
    try {
      const res = await inventoryApi.getAll()
      setFruits(res.data)
    } catch (err) {
      setError('Failed to load fruits.')
    } finally {
      setLoading(false)
    }
  }

  function showMessage(msg, isError = false) {
    if (isError) { setError(msg); setTimeout(() => setError(''), 4000) }
    else { setSuccess(msg); setTimeout(() => setSuccess(''), 3000) }
  }

  // ── Admin CRUD Handlers ──────────────────────────────────────────────────

  function openAddModal() {
    setEditingFruit(null)
    setForm({ name: '', price: '', quantity: '', imageUrl: '' })
    setShowModal(true)
  }

  function openEditModal(fruit) {
    setEditingFruit(fruit)
    setForm({ name: fruit.name, price: fruit.price, quantity: fruit.quantity, imageUrl: fruit.imageUrl || '' })
    setShowModal(true)
  }

  async function handleSaveFruit(e) {
    e.preventDefault()
    try {
      if (editingFruit) {
        await inventoryApi.update(editingFruit.id, form)
        showMessage('Fruit updated successfully!')
      } else {
        await inventoryApi.add(form)
        showMessage('Fruit added successfully!')
      }
      setShowModal(false)
      loadFruits()
    } catch (err) {
      showMessage(err.response?.data?.error || 'Failed to save fruit.', true)
    }
  }

  async function handleDelete(fruit) {
    if (!window.confirm(`Delete "${fruit.name}"?`)) return
    try {
      await inventoryApi.delete(fruit.id)
      showMessage('Fruit deleted.')
      loadFruits()
    } catch (err) {
      showMessage('Failed to delete fruit.', true)
    }
  }

  // ── User Order Handler ───────────────────────────────────────────────────

  async function handlePlaceOrder() {
    try {
      await orderApi.placeOrder({ fruitId: orderModal.id, quantity: Number(orderQty) })
      showMessage(`Order placed for ${orderModal.name}! 🎉`)
      setOrderModal(null)
      loadFruits()
    } catch (err) {
      showMessage(err.response?.data?.error || 'Order failed.', true)
    }
  }

  // ── Fruit emoji helper ───────────────────────────────────────────────────
  const fruitEmojis = { mango: '🥭', apple: '🍎', banana: '🍌', orange: '🍊', grape: '🍇', strawberry: '🍓', watermelon: '🍉', pineapple: '🍍', cherry: '🍒', lemon: '🍋', default: '🍑' }
  function getFruitEmoji(name) {
    const key = name?.toLowerCase()
    return fruitEmojis[key] || fruitEmojis.default
  }

  return (
    <Layout title={isAdmin ? 'Manage Fruits' : 'Browse Fruits'}>
      {/* Alerts */}
      {error && <div className="mb-4 p-3 rounded-lg text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171' }}>⚠️ {error}</div>}
      {success && <div className="mb-4 p-3 rounded-lg text-sm" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#34d399' }}>✓ {success}</div>}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <p style={{ color: '#64748b', fontSize: '14px' }}>
          {fruits.length} fruit{fruits.length !== 1 ? 's' : ''} available
        </p>
        {isAdmin && (
          <button className="btn-primary" onClick={openAddModal}>
            + Add Fruit
          </button>
        )}
      </div>

      {/* Fruits Grid */}
      {loading ? (
        <div className="text-center py-16" style={{ color: '#64748b' }}>Loading fruits...</div>
      ) : fruits.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">🛒</p>
          <p style={{ color: '#64748b' }}>No fruits in inventory yet.</p>
          {isAdmin && <button className="btn-primary mt-4" onClick={openAddModal}>Add First Fruit</button>}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {fruits.map(fruit => (
            <div key={fruit.id} className="glass-card p-5 flex flex-col">
              {/* Fruit image / emoji */}
              <div className="text-5xl mb-4 text-center py-3 rounded-lg"
                style={{ background: 'rgba(124,58,237,0.06)' }}>
                {getFruitEmoji(fruit.name)}
              </div>

              <h3 className="text-base font-semibold text-white mb-1">{fruit.name}</h3>
              <p className="text-xl font-bold mb-1" style={{ color: '#a855f7' }}>
                ₹{Number(fruit.price).toFixed(2)}
              </p>

              {/* Stock badge */}
              <div className="mb-4">
                <span className="text-xs px-2 py-1 rounded-full" style={{
                  background: fruit.quantity > 10 ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                  color: fruit.quantity > 10 ? '#34d399' : '#fbbf24',
                  border: `1px solid ${fruit.quantity > 10 ? 'rgba(16,185,129,0.25)' : 'rgba(245,158,11,0.25)'}`
                }}>
                  {fruit.quantity > 0 ? `${fruit.quantity} in stock` : 'Out of stock'}
                </span>
              </div>

              {/* Actions */}
              <div className="mt-auto flex gap-2">
                {isAdmin ? (
                  <>
                    <button
                      onClick={() => openEditModal(fruit)}
                      className="flex-1 text-sm py-2 px-3 rounded-lg font-medium"
                      style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.25)', color: '#60a5fa', cursor: 'pointer' }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(fruit)}
                      className="flex-1 text-sm py-2 px-3 rounded-lg font-medium"
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)', color: '#f87171', cursor: 'pointer' }}
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => { setOrderModal(fruit); setOrderQty(1) }}
                    disabled={fruit.quantity === 0}
                    className="w-full text-sm py-2 px-3 rounded-lg font-medium"
                    style={{
                      background: fruit.quantity > 0 ? 'linear-gradient(135deg, #7c3aed, #5b21b6)' : 'rgba(75,85,99,0.3)',
                      color: fruit.quantity > 0 ? 'white' : '#6b7280',
                      border: 'none',
                      cursor: fruit.quantity > 0 ? 'pointer' : 'not-allowed'
                    }}
                  >
                    {fruit.quantity > 0 ? 'Order Now' : 'Out of Stock'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Add/Edit Fruit Modal (Admin) ─────────────────────────────── */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="glass-card w-full max-w-md p-6">
            <h3 className="text-lg font-semibold text-white mb-5">
              {editingFruit ? 'Edit Fruit' : 'Add New Fruit'}
            </h3>
            <form onSubmit={handleSaveFruit}>
              {['name', 'price', 'quantity', 'imageUrl'].map(field => (
                <div key={field} className="mb-4">
                  <label className="block text-sm font-medium mb-1 capitalize" style={{ color: '#94a3b8' }}>
                    {field === 'imageUrl' ? 'Image URL (optional)' : field}
                  </label>
                  <input
                    type={field === 'price' || field === 'quantity' ? 'number' : 'text'}
                    value={form[field]}
                    onChange={e => setForm({ ...form, [field]: e.target.value })}
                    className="input-dark"
                    placeholder={field === 'imageUrl' ? 'https://...' : ''}
                    required={field !== 'imageUrl'}
                    min={field === 'quantity' ? 0 : field === 'price' ? 0.01 : undefined}
                    step={field === 'price' ? '0.01' : undefined}
                  />
                </div>
              ))}
              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-2 rounded-lg text-sm font-medium"
                  style={{ background: 'rgba(75,85,99,0.3)', color: '#9ca3af', border: '1px solid rgba(75,85,99,0.4)', cursor: 'pointer' }}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex-1 py-2 text-sm">
                  {editingFruit ? 'Save Changes' : 'Add Fruit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Place Order Modal (User) ─────────────────────────────────── */}
      {orderModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4"
          style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="glass-card w-full max-w-sm p-6">
            <div className="text-center mb-5">
              <div className="text-5xl mb-3">{getFruitEmoji(orderModal.name)}</div>
              <h3 className="text-lg font-semibold text-white">{orderModal.name}</h3>
              <p style={{ color: '#a855f7', fontWeight: 600 }}>₹{Number(orderModal.price).toFixed(2)} / unit</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2" style={{ color: '#94a3b8' }}>
                Quantity (max: {orderModal.quantity})
              </label>
              <input
                type="number"
                value={orderQty}
                onChange={e => setOrderQty(Math.max(1, Math.min(orderModal.quantity, Number(e.target.value))))}
                className="input-dark"
                min={1}
                max={orderModal.quantity}
              />
            </div>

            <div className="p-3 rounded-lg mb-5" style={{ background: 'rgba(124,58,237,0.08)', border: '1px solid rgba(124,58,237,0.15)' }}>
              <div className="flex justify-between text-sm">
                <span style={{ color: '#94a3b8' }}>Total</span>
                <span className="font-bold text-white">₹{(orderModal.price * orderQty).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setOrderModal(null)}
                className="flex-1 py-2 rounded-lg text-sm font-medium"
                style={{ background: 'rgba(75,85,99,0.3)', color: '#9ca3af', border: '1px solid rgba(75,85,99,0.4)', cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={handlePlaceOrder} className="btn-primary flex-1 py-2 text-sm">
                Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}
