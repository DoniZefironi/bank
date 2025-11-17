import React, { useState } from 'react';
import axios from '../services/api';

const CommissionReport = () => {
  const [year, setYear] = useState('');
  const [month, setMonth] = useState('');
  const [atmId, setAtmId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchReport = async (e) => {
    e.preventDefault();
    if (!year || !month || !atmId) {
      setError('Пожалуйста, заполните все поля');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await axios.get(`/reports/commissions/${year}/${month}/${atmId}/word`, {
        responseType: 'blob',
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report_${year}_${month}_${atmId}.docx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error(err);
      setError('Ошибка при загрузке отчета');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="mb-4">Отчет по комиссиям (Word)</h2>
      <div className="card shadow">
        <div className="card-body">
          <form onSubmit={fetchReport}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label htmlFor="report-year" className="form-label">Год (например, 2025)</label>
                <input
                  type="number"
                  className="form-control"
                  id="report-year"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="report-month" className="form-label">Месяц (1-12)</label>
                <input
                  type="number"
                  className="form-control"
                  id="report-month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="report-atm-id" className="form-label">ID Банкомата</label>
                <input
                  type="number"
                  className="form-control"
                  id="report-atm-id"
                  value={atmId}
                  onChange={(e) => setAtmId(e.target.value)}
                  required
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Загрузка...' : 'Скачать отчет (.docx)'}
            </button>
          </form>
          {error && <div className="alert alert-danger mt-3">{error}</div>}
        </div>
      </div>
    </div>
  );
};

export default CommissionReport;