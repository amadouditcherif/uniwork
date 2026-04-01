import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import VacancyList from '../components/vacancies/VacancyList';
import VacancyFilters from '../components/vacancies/VacancyFilters';
import { vacanciesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Vacancies = () => {
  const [vacancies, setVacancies] = useState([]);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  const loadVacancies = async (params = {}) => {
    try {
      setLoading(true);
      setError('');
      const response = await vacanciesAPI.getAll(params);
      setVacancies(response.data.data);
      setFilters(response.data.filters || {});
    } catch (err) {
      setError('Не удалось загрузить вакансии. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadVacancies(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    loadVacancies({ search: searchTerm });
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    loadVacancies({ [name]: value !== 'all' ? value : '' });
  };

  const handleReset = () => {
    setSearchTerm('');
    loadVacancies();
  };

  return (
    <>
      {/* Page header band */}
      <div className="page-header-band">
        <Container>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="section-label">Все возможности</div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800,
                color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.025em' }}>
                Доступные вакансии
              </h1>
            </div>
            {user && user.role === 'student' && (
              <span className="meta-chip chip-type" style={{ fontSize: 13, padding: '6px 14px' }}>
                🎓 Режим студента
              </span>
            )}
          </div>
        </Container>
      </div>

      <Container style={{ paddingBottom: 64 }}>
        {!user && (
          <div className="alert-info-brand" style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontSize: 22 }}>👋</span>
            <div>
              <strong>Добро пожаловать!</strong> Для подачи заявок необходимо
              {' '}<Link to="/login" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>войти</Link>
              {' '}или{' '}
              <Link to="/register" style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>зарегистрироваться</Link>.
            </div>
          </div>
        )}

        {/* Search box */}
        <div className="search-box">
          <form onSubmit={handleSearch}>
            <div className="search-input-row">
              <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>🔍</span>
              <input
                type="text"
                className="search-input-field"
                placeholder="Поиск по названию, описанию или отделу..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit" className="btn-brand" style={{ whiteSpace: 'nowrap' }}>
                Найти
              </button>
            </div>
          </form>

          {/* Filter row */}
          <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <VacancyFilters filters={filters} onFilterChange={handleFilterChange} onReset={handleReset} />
          </div>
        </div>

        {error && (
          <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 12,
            padding: '14px 20px', color: '#991B1B', marginBottom: 20, fontSize: 14 }}>
            ⚠️ {error}
          </div>
        )}

        <VacancyList vacancies={vacancies} loading={loading} user={user} />
      </Container>
    </>
  );
};

export default Vacancies;
