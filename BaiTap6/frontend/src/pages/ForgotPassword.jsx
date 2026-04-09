import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
import Alert from '../components/Alert';
import Layout from '../components/Layout';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      // Mock backend call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setMessage('Email reset password đã được gửi!');
      setEmail('');
    } catch (err) {
      setError('Gửi thất bại. Thử lại sau.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
              Quên mật khẩu?
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Nhập email để nhận link reset mật khẩu.
            </p>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            {error && <Alert type="error" message={error} />}
            {message && <Alert type="success" message={message} />}

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="your@email.com"
            />

            <div>
              <Button type="submit" loading={loading} className="w-full">
                Gửi link reset
              </Button>
            </div>

            <div className="text-center">
              <Link to="/login" className="text-sm text-blue-600 hover:text-blue-500">
                Quay lại đăng nhập
              </Link>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}

