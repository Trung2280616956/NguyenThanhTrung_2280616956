import { useState } from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import Layout from '../components/Layout';

export default function Stations() {
  const [stations, setStations] = useState([
    { id: 'ST01', name: 'Ga Ben Thanh', line: 'Line 1', status: 'Active' },
    { id: 'ST02', name: 'Ga Ba Son', line: 'Line 1', status: 'Active' },
    { id: 'ST03', name: 'Ga Opera House', line: 'Line 1', status: 'Maintenance' },
  ]);
  const [formData, setFormData] = useState({ id: '', name: '', line: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setStations([
        {
          ...formData,
          id: formData.id || `ST${stations.length + 1}`,
          status: 'Active',
        },
        ...stations,
      ]);
      setFormData({ id: '', name: '', line: '' });
      setLoading(false);
    }, 500);
  };

  const handleDelete = (id) => {
    setStations(stations.filter(s => s.id !== id));
  };

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Quản Lý Trạm</h1>

        {/* Add Station */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Thêm Trạm Mới</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Mã trạm"
              value={formData.id}
              onChange={(e) => setFormData({ ...formData, id: e.target.value })}
            />
            <Input
              label="Tên trạm"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="Tuyến"
              value={formData.line}
              onChange={(e) => setFormData({ ...formData, line: e.target.value })}
              required
            />
            <Button type="submit" loading={loading} className="md:col-span-3">
              Thêm Trạm
            </Button>
          </form>
        </div>

        {/* Stations Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mã</th>
                <th className="px-6 py-3 text-left">Tên</th>
                <th className="px-6 py-3 text-left">Tuyến</th>
                <th className="px-6 py-3 text-left">Trạng thái</th>
                <th className="px-6 py-3 text-left">Hành động</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stations.map((station) => (
                <tr key={station.id}>
                  <td className="px-6 py-4 font-mono text-sm">{station.id}</td>
                  <td className="px-6 py-4 text-sm font-medium">{station.name}</td>
                  <td className="px-6 py-4 text-sm">{station.line}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      station.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {station.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <Button variant="danger" size="sm" onClick={() => handleDelete(station.id)}>
                      Xóa
                    </Button>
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

