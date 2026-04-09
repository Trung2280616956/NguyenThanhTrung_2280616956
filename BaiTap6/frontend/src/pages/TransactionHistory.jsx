import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { passengerService } from '../services/passenger.service'
import Input from '../components/Input'
import Button from '../components/Button'
import Alert from '../components/Alert'

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({ type: '', dateFrom: '', dateTo: '' })
  const navigate = useNavigate()

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const data = await passengerService.getTransactions(filters)
      setTransactions(data.transactions || [])
    } catch (err) {
      setError('Không thể tải lịch sử giao dịch')
    } finally {
      setLoading(false)
    }
  }

  // Mock data
  const mockTransactions = [
    { id: 'TXN001', type: 'ticket', description: 'One-way ST01→ST03', amount: -20000, date: '2024-01-15 10:30', balance: 48000 },
    { id: 'TXN002', type: 'topup', description: 'Nạp tiền', amount: 100000, date: '2024-01-14 15:45', balance: 50000 },
    { id: 'TXN003', type: 'ticket', description: 'Daily pass', amount: -50000, date: '2024-01-14 09:20', balance: 40000 },
    { id: 'TXN004', type: 'topup', description: 'Nạp tiền', amount: 50000, date: '2024-01-13 20:10', balance: 45000 }
  ]

  const typeColors = {
    ticket: 'bg-red-100 text-red-800',
    topup: 'bg-green-100 text-green-800'
  }

  const handleFilter = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  const applyFilters = () => {
    fetchTransactions()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Lịch Sử Giao Dịch</h1>
          <p className="text-gray-600">Tất cả giao dịch mua vé và nạp tiền</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            label="Loại giao dịch"
            name="type"
            value={filters.type}
            onChange={handleFilter}
            placeholder="ticket/topup"
          />
          <Input
            label="Từ ngày"
            type="date"
            name="dateFrom"
            value={filters.dateFrom}
            onChange={handleFilter}
          />
          <Input
            label="Đến ngày"
            type="date"
            name="dateTo"
            value={filters.dateTo}
            onChange={handleFilter}
          />
        </div>
        <Button onClick={applyFilters} className="mb-6">Lọc</Button>
      </div>

      {error && <Alert type="error" message={error} />}

      {loading ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">Đang tải...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {mockTransactions.length === 0 ? (
            <div className="p-8 text-center text-gray-500">Không có giao dịch nào</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Loại</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mô tả</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số tiền</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thời gian</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số dư</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockTransactions.map((tx) => (
                    <tr key={tx.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-900">{tx.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${typeColors[tx.type]}`}>
                          {tx.type === 'topup' ? 'Nạp tiền' : 'Mua vé'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{tx.description}</td>
                      <td className={`px-6 py-4 text-sm font-medium ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} VND
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{tx.date}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{tx.balance.toLocaleString()} VND</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <Button onClick={() => navigate('/dashboard')} className="mt-6">
        Về Dashboard
      </Button>
    </div>
  )
}

