import React from 'react';

const LoadingSpinner = ({ text = 'Загрузка...' }) => (
  <div className="loading-container">
    <div className="spinner-brand" />
    <span style={{ fontSize: 14, color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>{text}</span>
  </div>
);

export default LoadingSpinner;
