import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useSocket from '../hooks/useSocket'
import { addNotification } from '../components/Notification'
import { passengerService } from '../services/passenger.service'
import Button from '../components/Button'
import Alert from '../components/Alert'

export default function MyTickets() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const { socket } = useSocket()
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    fetchTickets()
  }, [])

  useEffect(() => {
    if (socket) {
      socket.on('ticket.validated', (data) => {
        addNotification({
          type: data.status === 'ALLOW' ? 'success' : 'warning',
          title: 'Vé được cập nhật',
          message: `Vé ${data.ticketCode} đã được ${data.status}`
        })
        // Refresh tickets
        fetchTickets()
      })
      return () => socket.off('ticket.validated')
    }
  }, [socket])

  const fetchTickets = async () => {
    try {
      setLoading(true)
      const data = await passengerService.getMyTickets()
      setTickets(data.tickets || [])
    } catch (err) {
      setError('Không thể tải danh sách vé')
    } finally {
      setLoading(false)
    }
  }

  // Mock data for demo
  const mockTickets = [
    { id: 'TKT001', type: 'one-way', origin: 'ST01', dest: 'ST03', quantity: 1, purchaseDate: '2024-01-15', expiryDate: '2024-01-15', status: 'active', price: 20000 },
    { id: 'TKT002', type: 'daily', origin: 'ST01', dest: 'ST05', quantity: 1, purchaseDate: '2024-01-14', expiryDate: '2024-01-15', status: 'expired', price: 50000 },
    { id: 'TKT003', type: 'weekly', origin: 'ST02', dest: 'ST04', quantity: 1, purchaseDate: '2024-01-12', expiryDate: '2024-01-19', status: 'active', price: 200000 }
  ]

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    used: 'bg-yellow-100 text-yellow-800',
    expired: 'bg-red-100 text-red-800'
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vé Của Tôi</h1>
          <p className="text-gray-600">Danh sách vé đã mua</p>
        </div>
        <Button onClick={() => navigate('/passenger/purchase')} className="bg-blue-600 hover:bg-blue-700">
          Mua vé mới
        </Button>
      </div>

      {error && <Alert type="error" message={error} />}

      {loading ? (
        <div className="bg-white rounded-lg shadow p-8 text-center">Đang tải vé...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {mockTickets.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p>Chưa có vé nào. <button onClick={() => navigate('/passenger/purchase')} className="text-blue-600 hover:underline font-medium">Mua vé ngay!</button></p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã vé</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loại</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tuyến</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày mua</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">HSD</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Giá</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockTickets.map((ticket) => (
                    <tr key={ticket.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-mono text-sm font-medium text-gray-900">{ticket.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">{ticket.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.origin} → {ticket.dest}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.purchaseDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{ticket.expiryDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[ticket.status]}`}>
                          {ticket.status === 'active' ? 'Hoạt động' : ticket.status === 'used' ? 'Đã dùng' : 'Hết hạn'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{ticket.price.toLocaleString()} VND</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <div className="flex gap-3 pt-4">
        <Button onClick={() => navigate('/dashboard')} variant="outline">
          Về Dashboard
        </Button>
      </div>
    </div>
  )
}

