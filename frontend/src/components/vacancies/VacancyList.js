import React from 'react';
import { Row, Col } from 'react-bootstrap';
import VacancyCard from './VacancyCard';
import LoadingSpinner from '../common/LoadingSpinner';

const VacancyList = ({ vacancies, loading, user }) => {
  if (loading) return <LoadingSpinner text="Загружаем вакансии..." />;

  if (vacancies.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '56px 24px', background: 'white',
        borderRadius: 'var(--radius-lg)', border: '1px solid var(--surface-border)' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🤔</div>
        <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
          Вакансии не найдены
        </h4>
        <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
          Попробуйте изменить параметры поиска или проверьте позже.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 20, fontWeight: 500 }}>
        Найдено <strong style={{ color: 'var(--brand-primary)' }}>{vacancies.length}</strong> вакансий
        {user?.role === 'student' && ' — вы можете подать заявку на любую из них'}
      </p>
      <Row>
        {vacancies.map(vacancy => (
          <Col key={vacancy._id} xl={4} lg={6} md={6} className="mb-4">
            <VacancyCard vacancy={vacancy} user={user} />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default VacancyList;
