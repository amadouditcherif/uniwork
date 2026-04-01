import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/common/Logo';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Ошибка входа. Проверьте данные.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-bg)', display: 'flex', alignItems: 'center', paddingTop: 40, paddingBottom: 40 }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={5} lg={4}>
            <div className="auth-card">
              {/* Logo centered */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
                <div style={{
                  background: 'linear-gradient(135deg, var(--brand-dark), #4F46E5)',
                  padding: '10px 20px', borderRadius: 14,
                }}>
                  <Logo size="sm" variant="full" />
                </div>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800,
                color: 'var(--text-primary)', textAlign: 'center', marginBottom: 4, letterSpacing: '-0.025em' }}>
                Войти в аккаунт
              </h2>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, marginBottom: 28 }}>
                Введите свои данные для входа
              </p>

              {error && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10,
                  padding: '12px 16px', color: '#991B1B', marginBottom: 20, fontSize: 14 }}>
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label-custom">Email</label>
                  <input type="email" name="email" value={formData.email}
                    onChange={handleChange} required placeholder="ваш@email.com"
                    className="form-input-custom" />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label className="form-label-custom">Пароль</label>
                  <input type="password" name="password" value={formData.password}
                    onChange={handleChange} required placeholder="Введите пароль"
                    className="form-input-custom" />
                </div>

                <button type="submit" disabled={loading} className="btn-brand"
                  style={{ width: '100%', justifyContent: 'center', padding: '13px 20px', fontSize: 15 }}>
                  {loading ? 'Вход...' : '🚀 Войти'}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text-muted)', fontSize: 14 }}>
                Нет аккаунта?{' '}
                <Link to="/register" style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'none' }}>
                  Зарегистрироваться
                </Link>
              </p>

              <div style={{ background: 'var(--surface-bg)', borderRadius: 10, padding: '14px 16px', marginTop: 20 }}>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', margin: 0 }}>
                  <strong style={{ color: 'var(--text-secondary)' }}>Тестовые аккаунты:</strong><br />
                  Студент: student@mail.ru / password123<br />
                  Работодатель: university@mail.ru / password123
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
