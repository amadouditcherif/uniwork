import React from 'react';
import { Link } from 'react-router-dom';

const workTypeMap = {
  'full-time':  { label: 'Полный день',       emoji: '🏢' },
  'part-time':  { label: 'Частичная занятость', emoji: '⏱️' },
  'internship': { label: 'Стажировка',         emoji: '🎓' },
  'remote':     { label: 'Удалённо',           emoji: '💻' },
  'seasonal':   { label: 'Сезонная',           emoji: '🌱' },
};

const VacancyCard = ({ vacancy, user }) => {
  const formatSalary = (s) => {
    if (!s || (!s.min && !s.max)) return null;
    if (s.min && s.max) return `${s.min}–${s.max} ${s.currency}`;
    if (s.min) return `от ${s.min} ${s.currency}`;
    return `до ${s.max} ${s.currency}`;
  };

  const wt = workTypeMap[vacancy.workType] || { label: vacancy.workType, emoji: '📋' };
  const isExpired = vacancy.deadline && new Date() > new Date(vacancy.deadline);
  const salary = formatSalary(vacancy.salary);

  return (
    <div className="vacancy-card">
      {/* Top: company logo + header */}
      <div style={{ padding: '20px 20px 0', display: 'flex', gap: 14 }}>
        <div className="company-logo-box">🏛️</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="vacancy-title-text">{vacancy.title}</div>
          <div className="vacancy-company-text">{vacancy.employer?.companyName}</div>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '14px 20px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Dept */}
        <div style={{ marginBottom: 10 }}>
          <span className="meta-chip">🏛️ {vacancy.department}</span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55,
          flex: 1, marginBottom: 14,
          display: '-webkit-box', WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {vacancy.description}
        </p>

        {/* Meta chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          <span className="meta-chip chip-type">{wt.emoji} {wt.label}</span>
          {salary && <span className="meta-chip chip-salary">💰 {salary}</span>}
          {vacancy.location && <span className="meta-chip chip-loc">📍 {vacancy.location}</span>}
          {vacancy.deadline && (
            <span className={`meta-chip ${isExpired ? 'chip-expired' : ''}`}>
              ⏰ {new Date(vacancy.deadline).toLocaleDateString('ru-RU')}
              {isExpired && ' (истёк)'}
            </span>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to={`/vacancies/${vacancy._id}`} className="btn-outline-indigo" style={{ flex: 1, justifyContent: 'center' }}>
            Подробнее
          </Link>
          {user && user.role === 'student' && !isExpired && (
            <Link to={`/vacancies/${vacancy._id}`} className="btn-green" style={{ flex: 1, justifyContent: 'center' }}>
              Подать заявку
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default VacancyCard;
