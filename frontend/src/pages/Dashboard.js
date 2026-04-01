import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const StatCard = ({ label, value, color }) => (
  <div style={{
    background: 'white', border: '1px solid var(--surface-border)',
    borderRadius: 'var(--radius-lg)', padding: '20px 24px',
    boxShadow: 'var(--shadow-sm)',
  }}>
    <div style={{ fontSize: 28, fontFamily: 'var(--font-display)', fontWeight: 800, color: color || 'var(--brand-primary)' }}>
      {value}
    </div>
    <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4, fontWeight: 500 }}>{label}</div>
  </div>
);

const InfoRow = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '10px 0', borderBottom: '1px solid var(--surface-border)' }}>
    <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>{label}</span>
    <span style={{ fontSize: 14, color: 'var(--text-primary)', fontWeight: 600 }}>{value || '—'}</span>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div style={{ padding: '64px 0', textAlign: 'center' }}>
        <Container>
          <div style={{ background: '#FEF3C7', border: '1px solid #FDE68A', borderRadius: 12,
            padding: '20px 24px', color: '#92400E', display: 'inline-block' }}>
            ⚠️ Пожалуйста, войдите в систему для доступа к личному кабинету.
          </div>
        </Container>
      </div>
    );
  }

  const isStudent  = user.role === 'student';
  const isEmployer = user.role === 'employer';
  const name = user.profile?.firstName || user.profile?.companyName || user.email;

  return (
    <>
      {/* Header band */}
      <div className="page-header-band">
        <Container>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-accent))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, fontWeight: 800, color: 'white',
              fontFamily: 'var(--font-display)',
            }}>
              {user.email[0].toUpperCase()}
            </div>
            <div>
              <div className="section-label">Личный кабинет</div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 800,
                color: 'var(--text-primary)', margin: 0, letterSpacing: '-0.025em' }}>
                Добро пожаловать, {name}!
              </h1>
            </div>
          </div>
        </Container>
      </div>

      <Container style={{ paddingBottom: 64 }}>
        <Row className="g-4">
          {/* Left — profile info */}
          <Col lg={8}>
            {/* Stats */}
            <Row className="g-3 mb-4">
              {isStudent ? (
                <>
                  <Col xs={4}><StatCard label="Активных заявок" value="0" color="var(--brand-primary)" /></Col>
                  <Col xs={4}><StatCard label="Принятых" value="0" color="var(--brand-accent)" /></Col>
                  <Col xs={4}><StatCard label="Всего заявок" value="0" color="#F59E0B" /></Col>
                </>
              ) : (
                <>
                  <Col xs={4}><StatCard label="Активных вакансий" value="5" color="var(--brand-primary)" /></Col>
                  <Col xs={4}><StatCard label="Новых заявок" value="0" color="var(--brand-accent)" /></Col>
                  <Col xs={4}><StatCard label="Кандидатов" value="0" color="#F59E0B" /></Col>
                </>
              )}
            </Row>

            {/* Profile card */}
            <div style={{ background: 'white', border: '1px solid var(--surface-border)',
              borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', marginBottom: 24 }}>
              <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--surface-border)',
                display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 16 }}>{isStudent ? '🎓' : '💼'}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>
                  {isStudent ? 'Профиль студента' : 'Профиль работодателя'}
                </span>
              </div>
              <div style={{ padding: '8px 24px 16px' }}>
                <InfoRow label="Email" value={user.email} />
                <InfoRow label="Роль" value={isStudent ? 'Студент' : isEmployer ? 'Работодатель' : 'Преподаватель'} />
                {isStudent && user.profile && (
                  <>
                    <InfoRow label="Имя" value={`${user.profile.firstName} ${user.profile.lastName}`} />
                    <InfoRow label="Факультет" value={user.profile.faculty} />
                    <InfoRow label="Курс" value={user.profile.year ? `${user.profile.year} курс` : null} />
                    <InfoRow label="Телефон" value={user.profile.phone} />
                  </>
                )}
                {isEmployer && user.profile && (
                  <>
                    <InfoRow label="Компания" value={user.profile.companyName} />
                    <InfoRow label="Контакт" value={user.profile.contactPerson} />
                    <InfoRow label="Телефон" value={user.profile.phone} />
                  </>
                )}
                {user.profile?.createdAt && (
                  <InfoRow label="Зарегистрирован" value={new Date(user.profile.createdAt).toLocaleDateString('ru-RU')} />
                )}
                <InfoRow label="Статус" value="✅ Активен" />
              </div>
            </div>

            {/* Quick actions */}
            <div style={{ background: 'white', border: '1px solid var(--surface-border)',
              borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
              <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--surface-border)' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>
                  ⚡ Быстрые действия
                </span>
              </div>
              <div style={{ padding: '20px 24px', display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/vacancies" className="btn-brand">🔍 Смотреть вакансии</Link>
                {isStudent && <Link to="/applications" className="btn-green">📨 Мои заявки</Link>}
                {isEmployer && (
                  <button disabled className="btn-outline-indigo" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                    📊 Управление заявками
                  </button>
                )}
              </div>
            </div>
          </Col>

          {/* Right sidebar */}
          <Col lg={4}>
            <div style={{ background: 'linear-gradient(135deg, var(--brand-dark), #4F46E5)',
              borderRadius: 'var(--radius-lg)', padding: '28px 24px', color: 'white', marginBottom: 20 }}>
              <div style={{ fontSize: 28, marginBottom: 12 }}>{isStudent ? '🎓' : '💼'}</div>
              <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, color: 'white',
                fontSize: 17, marginBottom: 10, letterSpacing: '-0.015em' }}>
                {isStudent ? 'Найдите работу мечты' : 'Найдите лучших кандидатов'}
              </h4>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, marginBottom: 20 }}>
                {isStudent
                  ? 'Просмотрите все доступные вакансии и подайте заявку на подходящие позиции.'
                  : 'Разместите вакансии и получите отклики от студентов.'}
              </p>
              <Link to="/vacancies" className="btn-hero-primary" style={{ fontSize: 13, padding: '10px 20px' }}>
                Перейти к вакансиям →
              </Link>
            </div>

            <div style={{ background: '#ECFDF5', border: '1px solid #A7F3D0',
              borderRadius: 'var(--radius-lg)', padding: '20px 20px' }}>
              <div style={{ fontSize: 22, marginBottom: 8 }}>💡</div>
              <p style={{ fontSize: 13, color: '#065F46', lineHeight: 1.6, margin: 0 }}>
                <strong>Совет:</strong> Заполните профиль полностью, чтобы работодатели могли лучше оценить вашу кандидатуру.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Dashboard;
