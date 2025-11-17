import React, { useState, useEffect } from 'react';
import axios from '../services/api';
import WithdrawForm from './WithdrawForm';

const ClientDashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get('/client/transactions');
        setTransactions(response.data.transactions);
      } catch (err) {
        console.error(err);
        setError('Ошибка при загрузке транзакций');
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Личный кабинет клиента</h2>

      <div className="card shadow mb-4">
        <div className="card-header bg-info text-white">
          <h3 className="mb-0">Снять деньги</h3>
        </div>
        <div className="card-body">
          <WithdrawForm />
        </div>
      </div>

      <div className="card shadow">
        <div className="card-header bg-secondary text-white">
          <h3 className="mb-0">Мои транзакции</h3>
        </div>
        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}
          {loading ? (
            <p>Загрузка...</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Дата</th>
                    <th>Время</th>
                    <th>Банкомат</th>
                    <th>Сумма</th>
                    <th>Комиссия</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length > 0 ? (
                    transactions.map((tx) => (
                      <tr key={tx.transaction_id}>
                        <td>{tx.transaction_id}</td>
                        <td>{tx.date}</td>
                        <td>{tx.time}</td>
                        <td>{tx.atm_id}</td>
                        <td>{(typeof tx.amount === 'number' ? tx.amount : parseFloat(tx.amount) || 0).toFixed(2)}</td>
                        <td>{tx.is_commission ? 'Да' : 'Нет'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">Нет транзакций</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;