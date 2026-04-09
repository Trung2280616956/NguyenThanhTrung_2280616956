import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { passengerService } from '../services/passenger.service'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

export default function PurchaseTicket() {
  const [formData, setFormData] = useState({
    type: 'one-way',
    origin: '',
    destination: '',
    quantity: 1
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const ticketTypes = [
    { value: 'one-way', label: 'One-way (20,000 VND)' },
    { value: 'daily', label: 'Daily pass (50,000 VND)' },
    { value: 'weekly', label: 'Weekly pass (200,000 VND)' },
    { value: 'monthly', label: 'Monthly pass (500,000 VND)' }
  ]

  const stations = ['ST01', 'ST02', 'ST03', 'ST04', 'ST05']

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.origin || !formData.destination || !stations.includes(formData.origin) || !stations.includes(formData.destination)) {
      setError('Please select valid stations')
      return
    }
    setLoading(true)
    setError('')
    try {
      const ticketData = {
        type: formData.type,
        originStation: formData.origin,
        destinationStation: formData.destination,
        quantity: parseInt(formData.quantity)
      }
      const response = await passengerService.buyTicket(ticketData)
      setResult(response)
      setTimeout(() => navigate('/passenger/tickets'), 2000)
    } catch (err) {
      setError(err.response?.data?.message || 'Purchase failed')
    } finally {
      setLoading(false)
    }
  }

  const priceMap = {
    'one-way': 20000,
    'daily': 50000,
    'weekly': 200000,
    'monthly': 500000
  }
  const totalPrice = priceMap[formData.type] * formData.quantity

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">Mua Vé Metro</h1>
        <p className="text-gray-600 mt-1">Chọn loại vé và tuyến đường</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
        {error && <Alert type="error" message={error} />}
        {result && <Alert type="success" message={`Mua vé thành công! Mã vé: ${result.ticketCode}`} />}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Loại vé</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            required
          >
            {ticketTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Input
              label="Trạm đi (Origin)"
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value.toUpperCase() })}
              placeholder="e.g. ST01"
            />
          </div>
          <div>
            <Input
              label="Trạm đến (Destination)"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value.toUpperCase() })}
              placeholder="e.g. ST03"
            />
          </div>
        </div>

        <Input
          label="Số lượng"
          type="number"
          min="1"
          max="10"
          value={formData.quantity}
          onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
        />

        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-lg font-semibold">Tổng tiền: <span className="text-blue-600">{totalPrice.toLocaleString()} VND</span></p>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" loading={loading} className="flex-1 bg-green-600 hover:bg-green-700">
            {loading ? 'Đang xử lý...' : 'Mua Vé'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
            Hủy
          </Button>
        </div>
      </form>
    </div>
  )
}

