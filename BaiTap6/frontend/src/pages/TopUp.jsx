import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { passengerService } from '../services/passenger.service'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

export default function TopUp() {
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [balance, setBalance] = useState(0)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const numAmount = parseInt(amount)
    if (numAmount < 10000 || numAmount > 10000000) {
      setError('Số tiền từ 10,000 - 10,000,000 VND')
      return
    }
    setLoading(true)
    setError('')
    try {
      const response = await passengerService.topUp(numAmount)
      setResult(response)
      setBalance(response.balance)
      setAmount('')
    } catch (err) {
      setError(err.response?.data?.message || 'Nạp tiền thất bại')
    } finally {
      setLoading(false)
    }
  }

  const quickAmounts = [50000, 100000, 200000, 500000]

  return (
    <div className="space-y-6 max-w-md">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">Nạp Tiền Tài Khoản</h1>
        <p className="text-gray-600 mt-1">Số dư hiện tại: <span className="font-semibold text-green-600">{balance.toLocaleString()} VND</span></p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6 space-y-4">
        {error && <Alert type="error" message={error} />}
        {result && <Alert type="success" message={`Nạp thành công! Số dư mới: ${result.balance.toLocaleString()} VND`} />}

        <Input
          label="Số tiền nạp (VND)"
          type="number"
          min="10000"
          max="10000000"
          step="10000"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Nhập số tiền (10,000 - 10,000,000)"
          required
        />

        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Nạp nhanh</p>
          <div className="flex flex-wrap gap-2">
            {quickAmounts.map(qa => (
              <Button
                key={qa}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setAmount(qa.toString())}
                className="px-3 py-1"
              >
                {qa.toLocaleString()}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" loading={loading} className="flex-1 bg-green-600 hover:bg-green-700">
            {loading ? 'Đang nạp...' : 'Nạp Tiền'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate('/dashboard')}>
            Hủy
          </Button>
        </div>
      </form>
    </div>
  )
}

