import React, { useState } from 'react';
import axios from '../services/api';

const WithdrawForm = () => {
  const [amount, setAmount] = useState('');
  const [atmId, setAtmId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!amount || !atmId) {
      setError('Пожалуйста, заполните все поля');
      return;
    }

    if (parseFloat(amount) <= 0) {
      setError('Сумма должна быть положительной');
      return;
    }

    if (parseInt(atmId) <= 0) {
      setError('ID банкомата должен быть положительным числом');
      return;
    }

    setLoading(true);

    try {
      await axios.post('/client/withdraw', {
        amount: parseFloat(amount),
        atm_id: parseInt(atmId),
      });

      setSuccess('Снятие денег успешно оформлено!');
      setAmount('');
      setAtmId('');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Ошибка при оформлении снятия');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3">
            <label htmlFor="withdraw-amount" className="form-label">Сумма (руб)</label>
            <input
              type="number"
              step="0.01"
              className="form-control"
              id="withdraw-amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label htmlFor="withdraw-atm-id" className="form-label">ID Банкомата</label>
            <input
              type="number"
              className="form-control"
              id="withdraw-atm-id"
              value={atmId}
              onChange={(e) => setAtmId(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn btn-info w-100" disabled={loading}>
          {loading ? 'Обработка...' : 'Снять'}
        </button>
      </form>
    </>
  );
};

export default WithdrawForm;