import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <Container style={{ position: 'relative', zIndex: 1 }}>
          <Row className="align-items-center">
            <Col lg={7}>
              <div className="hero-badge">
                <span className="dot" />
                Платформа для студентов университета
              </div>

              <h1 className="hero-title">
                Найди{' '}
                <span className="accent">идеальную работу</span>
                <br />в университете
              </h1>

              <p className="hero-subtitle">
                Стажировки, проектная работа и подработка — всё в одном месте.
                Совмещай учёбу и карьерный рост без лишних усилий.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                {!user ? (
                  <>
                    <Link to="/register" className="btn-hero-primary">
                      🚀 Начать бесплатно
                    </Link>
                    <Link to="/vacancies" className="btn-hero-outline">
                      🔍 Смотреть вакансии
                    </Link>
                  </>
                ) : (
                  <Link to="/vacancies" className="btn-hero-primary">
                    🔍 Найти вакансии
                  </Link>
                )}
              </div>
            </Col>
          </Row>

          {/* Stats */}
          <div className="hero-stats">
            {[
              { num: '50+',  label: 'Активных вакансий' },
              { num: '200+', label: 'Студентов' },
              { num: '30+',  label: 'Работодателей' },
              { num: '95%',  label: 'Трудоустройств' },
            ].map((s) => (
              <div key={s.label} className="hero-stat">
                <div className="hero-stat-number">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: '72px 0', background: 'var(--surface-bg)' }}>
        <Container>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="section-label">Для кого?</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem,3vw,2.4rem)',
              fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.025em' }}>
              Всё, что нужно для карьеры в университете
            </h2>
          </div>

          <Row className="g-4">
            {[
              {
                icon: '🎓',
                color: 'icon-indigo',
                title: 'Для студентов',
                desc: 'Найдите подработку, стажировку или проектную работу прямо в кампусе. Совмещайте учёбу и работу без отрыва от учебного процесса.',
              },
              {
                icon: '💼',
                color: 'icon-green',
                title: 'Для работодателей',
                desc: 'Разместите вакансии и найдите талантливых студентов для ваших проектов. Получите доступ к мотивированным молодым специалистам.',
              },
              {
                icon: '👨‍🏫',
                color: 'icon-purple',
                title: 'Для преподавателей',
                desc: 'Найдите ассистентов для исследовательских проектов и учебных курсов. Привлеките студентов к научной деятельности.',
              },
            ].map((f) => (
              <Col md={4} key={f.title}>
                <div className="feature-card-new">
                  <div className={`feature-icon-box ${f.color}`}>{f.icon}</div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700,
                    color: 'var(--text-primary)', marginBottom: 10 }}>
                    {f.title}
                  </h4>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>
                    {f.desc}
                  </p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ── CTA BAND ── */}
      {!user && (
        <section style={{
          background: 'linear-gradient(135deg, var(--brand-dark), #4F46E5)',
          padding: '64px 0', textAlign: 'center',
        }}>
          <Container>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem,3vw,2.2rem)',
              fontWeight: 800, color: 'white', marginBottom: 14, letterSpacing: '-0.025em' }}>
              Готов начать карьеру?
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 32, fontSize: '1.05rem' }}>
              Зарегистрируйся и получи доступ ко всем вакансиям прямо сейчас.
            </p>
            <Link to="/register" className="btn-hero-primary">
              🎯 Создать аккаунт — бесплатно
            </Link>
          </Container>
        </section>
      )}
    </>
  );
};

export default Home;
