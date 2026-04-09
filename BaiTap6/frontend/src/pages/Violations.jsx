import { useState, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import Button from '../components/Button';
import Input from '../components/Input';
import Layout from '../components/Layout';
import Notification from '../components/Notification';

export default function Violations() {
  const [violations, setViolations] = useState([
    { id: 'V001', passenger: 'Nguyen Van A', type: 'No ticket', fine: 100000, date: '2024-01-15', status: 'Pending' },
    { id: 'V002', passenger: 'Tran Thi B', type: 'Expired ticket', fine: 50000, date: '2024-01-14', status: 'Paid' },
  ]);
  const [formData, setFormData] = useState({ passenger: '', type: '', fine: '', photo: null });
  const [loading, setLoading] = useState(false);

  const violationTypes = ['No ticket', 'Expired ticket', 'Invalid route', 'Overstay'];

  const socket = useSocket();

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock create + emit event
    setTimeout(() => {
      const newViolation = {
        id: `V${Date.now()}`,
        ...formData,
        date: new Date().toISOString().split('T')[0],
        status: 'Pending',
        fine: parseInt(formData.fine),
      };
      setViolations([newViolation, ...violations]);
      setFormData({ passenger: '', type: '', fine: '', photo: null });
      
      // Emit to backend
      socket.emit('violation.created', newViolation);
      
      setLoading(false);
    }, 1000);
  };

  // Realtime listener
  useEffect(() => {
    const handleViolationCreated = (data) => {
      setViolations(prev => [data, ...prev]);
      Notification.show('New violation created!', 'success');
    };

    socket.on('violation.created', handleViolationCreated);
    return () => socket.off('violation.created', handleViolationCreated);
  }, [socket]);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Biên Bản Vi Phạm</h1>

        {/* Create Violation */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Lập Biên Bản Mới</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Tên hành khách"
              value={formData.passenger}
              onChange={(e) => setFormData({ ...formData, passenger: e.target.value })}
            />
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Loại vi phạm</option>
              {violationTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <Input
              label="Số tiền phạt (VND)"
              type="number"
              value={formData.fine}
              onChange={(e) => setFormData({ ...formData, fine: e.target.value })}
            />
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ảnh chứng cứ</label>
              <input type="file" accept="image/*" onChange={(e) => setFormData({ ...formData, photo: e.target.files[0] })} className="w-full p-3 border border-gray-300 rounded-lg" />
            </div>
            <Button type="submit" loading={loading} className="md:col-span-2">
              Lập Biên Bản
            </Button>
          </form>
        </div>

        {/* Violations List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left">Hành khách</th>
                <th className="px-6 py-3 text-left">Loại</th>
                <th className="px-6 py-3 text-left">Phạt</th>
                <th className="px-6 py-3 text-left">Ngày</th>
                <th className="px-6 py-3 text-left">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {violations.map((v) => (
                <tr key={v.id}>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-sm">{v.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{v.passenger}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{v.type}</td>
                  <td className="px-6 py-4 text-sm font-medium">{v.fine.toLocaleString()} VND</td>
                  <td className="px-6 py-4 text-sm">{v.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      v.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

