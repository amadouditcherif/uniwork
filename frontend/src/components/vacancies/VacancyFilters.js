import React from 'react';

const VacancyFilters = ({ filters, onFilterChange, onReset }) => {
  const { categories = [], departments = [], workTypes = [] } = filters;

  const workTypeLabels = {
    'full-time':  'Полный день',
    'part-time':  'Частичная',
    'internship': 'Стажировка',
    'remote':     'Удалённо',
    'seasonal':   'Сезонная',
  };

  const categoryLabels = {
    'teaching':       'Преподавание',
    'research':       'Исследования',
    'administrative': 'Административная',
    'technical':      'Техническая',
    'scientific':     'Научная',
    'cultural':       'Культурная',
    'sports':         'Спортивная',
    'other':          'Другая',
  };

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginRight: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        Фильтры:
      </span>

      <select name="workType" onChange={onFilterChange} className="filter-select-custom">
        <option value="all">Все типы</option>
        {workTypes.map(t => (
          <option key={t} value={t}>{workTypeLabels[t] || t}</option>
        ))}
      </select>

      <select name="category" onChange={onFilterChange} className="filter-select-custom">
        <option value="all">Все категории</option>
        {categories.map(c => (
          <option key={c} value={c}>{categoryLabels[c] || c}</option>
        ))}
      </select>

      <select name="department" onChange={onFilterChange} className="filter-select-custom">
        <option value="all">Все кафедры</option>
        {departments.map(d => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>

      <button onClick={onReset} className="btn-outline-indigo" style={{ padding: '8px 16px' }}>
        ↺ Сброс
      </button>
    </div>
  );
};

export default VacancyFilters;
