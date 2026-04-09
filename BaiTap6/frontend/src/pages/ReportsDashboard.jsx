import { useState, useEffect } from 'react';
import { useSocket } from '../hooks/useSocket';
import Layout from '../components/Layout';
import Notification from '../components/Notification';

const mockData = [
  { month: 'Jan', revenue: 1200000, validations: 450, violations: 12 },
  { month: 'Feb', revenue: 1500000, validations: 520, violations: 8 },
  { month: 'Mar', revenue: 1800000, validations: 610, violations: 15 },
];

export default function ReportsDashboard() {
  const [data, setData] = useState(mockData);
  const socket = useSocket();

  useEffect(() => {
    // Mock API fetch
    setData(mockData);

    // Realtime report updates
    const handleReportGenerated = () => {
      setData(prev => prev.map(item => ({ ...item, revenue: item.revenue * 1.02 })));
      Notification.show('New report generated!', 'info');
    };

    socket.on('report.generated', handleReportGenerated);
    return () => socket.off('report.generated', handleReportGenerated);
  }, [socket]);

  return (
    <Layout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Báo Cáo & Thống Kê</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Doanh Thu</h3>
            <p className="text-3xl font-bold text-green-600">4.5T VND</p>
            <p className="text-sm text-gray-500">+20% so với tháng trước</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Lượt Validate</h3>
            <p className="text-3xl font-bold text-blue-600">1,580</p>
            <p className="text-sm text-gray-500">Avg 52/ngày</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Vi Phạm</h3>
            <p className="text-3xl font-bold text-orange-600">35</p>
            <p className="text-sm text-gray-500">Phạt 8.5M VND</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <h2 className="p-6 text-xl font-semibold border-b">Biểu Đồ Thống Kê</h2>
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold mb-4">Doanh Thu Theo Tháng</h3>
                <div className="h-64 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 flex items-center justify-center">
                  <p className="text-gray-500">Recharts chart here (npm i recharts)</p>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Validate & Vi Phạm</h3>
                <div className="h-64 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 flex items-center justify-center">
                  <p className="text-gray-500">Bar chart data={data}</p>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold mb-2">Export Báo Cáo</h4>
              <div className="flex gap-3">
                <Button>PDF</Button>
                <Button variant="outline">Excel</Button>
                <Button variant="outline">CSV</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

