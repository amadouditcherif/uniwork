import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/common/Logo';

const faculties = [
  'Факультет компьютерных наук','Механико-математический факультет',
  'Физический факультет','Химический факультет','Биологический факультет',
  'Филологический факультет','Исторический факультет','Экономический факультет',
  'Юридический факультет','Факультет психологии','Факультет иностранных языков',
  'Медицинский факультет','Инженерный факультет','Факультет искусств',
];

const Field = ({ label, children }) => (
  <div style={{ marginBottom: 16 }}>
    <label className="form-label-custom">{label}</label>
    {children}
  </div>
);

const Register = () => {
  const [formData, setFormData] = useState({
    email:'', password:'', confirmPassword:'', role:'student',
    firstName:'', lastName:'', faculty:'', year:'', phone:'',
    companyName:'', contactPerson:'',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) { setError('Пароли не совпадают'); return; }
    if (formData.password.length < 6) { setError('Пароль должен содержать минимум 6 символов'); return; }
    setLoading(true);
    try {
      const data = { email: formData.email, password: formData.password, role: formData.role };
      if (formData.role === 'student') {
        Object.assign(data, { firstName: formData.firstName, lastName: formData.lastName, faculty: formData.faculty, year: formData.year, phone: formData.phone });
      } else {
        Object.assign(data, { companyName: formData.companyName, contactPerson: formData.contactPerson, phone: formData.phone });
      }
      await register(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Ошибка регистрации');
    } finally { setLoading(false); }
  };

  const inp = (type, name, placeholder, required=true, extra={}) => (
    <input type={type} name={name} value={formData[name]}
      onChange={handleChange} required={required} placeholder={placeholder}
      className="form-input-custom" {...extra} />
  );

  return (
    <div style={{ minHeight: '100vh', background: 'var(--surface-bg)', padding: '40px 0' }}>
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={7}>
            <div className="auth-card">
              {/* Logo */}
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
                <div style={{ background: 'linear-gradient(135deg, var(--brand-dark), #4F46E5)', padding: '10px 20px', borderRadius: 14 }}>
                  <Logo size="sm" variant="full" />
                </div>
              </div>

              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 800,
                color: 'var(--text-primary)', textAlign: 'center', marginBottom: 4, letterSpacing: '-0.025em' }}>
                Создать аккаунт
              </h2>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 14, marginBottom: 28 }}>
                Получи доступ ко всем вакансиям университета
              </p>

              {error && (
                <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 10,
                  padding: '12px 16px', color: '#991B1B', marginBottom: 20, fontSize: 14 }}>
                  ⚠️ {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}><Field label="Email *">{inp('email','email','ваш@email.com')}</Field></Col>
                  <Col md={6}>
                    <Field label="Роль *">
                      <select name="role" value={formData.role} onChange={handleChange} className="form-input-custom" style={{ cursor: 'pointer' }}>
                        <option value="student">🎓 Студент</option>
                        <option value="employer">💼 Работодатель</option>
                      </select>
                    </Field>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}><Field label="Пароль *">{inp('password','password','Минимум 6 символов',true,{minLength:6})}</Field></Col>
                  <Col md={6}><Field label="Подтвердите пароль *">{inp('password','confirmPassword','Повторите пароль')}</Field></Col>
                </Row>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '8px 0 20px' }}>
                  <div style={{ flex: 1, height: 1, background: 'var(--surface-border)' }} />
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                    {formData.role === 'student' ? '🎓 Данные студента' : '💼 Данные компании'}
                  </span>
                  <div style={{ flex: 1, height: 1, background: 'var(--surface-border)' }} />
                </div>

                {formData.role === 'student' && (
                  <>
                    <Row>
                      <Col md={6}><Field label="Имя *">{inp('text','firstName','Ваше имя')}</Field></Col>
                      <Col md={6}><Field label="Фамилия *">{inp('text','lastName','Ваша фамилия')}</Field></Col>
                    </Row>
                    <Row>
                      <Col md={7}>
                        <Field label="Факультет *">
                          <select name="faculty" value={formData.faculty} onChange={handleChange} required className="form-input-custom" style={{ cursor: 'pointer' }}>
                            <option value="">Выберите факультет</option>
                            {faculties.map(f => <option key={f} value={f}>{f}</option>)}
                          </select>
                        </Field>
                      </Col>
                      <Col md={5}>
                        <Field label="Курс *">
                          <select name="year" value={formData.year} onChange={handleChange} required className="form-input-custom" style={{ cursor: 'pointer' }}>
                            <option value="">Курс</option>
                            {[1,2,3,4,5,6].map(y => <option key={y} value={y}>{y} курс</option>)}
                          </select>
                        </Field>
                      </Col>
                    </Row>
                    <Field label="Телефон *">{inp('tel','phone','+7 (999) 123-45-67')}</Field>
                  </>
                )}

                {formData.role === 'employer' && (
                  <>
                    <Field label="Название компании *">{inp('text','companyName','Название вашей компании')}</Field>
                    <Field label="Контактное лицо *">{inp('text','contactPerson','Имя контактного лица')}</Field>
                    <Field label="Телефон *">{inp('tel','phone','+7 (999) 123-45-67')}</Field>
                  </>
                )}

                <button type="submit" disabled={loading} className="btn-brand"
                  style={{ width: '100%', justifyContent: 'center', padding: '13px 20px', fontSize: 15, marginTop: 8 }}>
                  {loading ? 'Регистрация...' : '✅ Зарегистрироваться'}
                </button>
              </form>

              <p style={{ textAlign: 'center', marginTop: 24, color: 'var(--text-muted)', fontSize: 14 }}>
                Уже есть аккаунт?{' '}
                <Link to="/login" style={{ color: 'var(--brand-primary)', fontWeight: 700, textDecoration: 'none' }}>
                  Войти
                </Link>
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;
