const express = require('express');
const { Transaction, User, Atm, Client, Bank, sequelize } = require('../models'); // Добавлены Client и Bank
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

router.get('/transactions', authenticateToken, async (req, res) => {
  if (req.user.role !== 'client') {
    return res.status(403).json({ error: 'Access denied. Client only.' });
  }

  try {
    const user = await User.findByPk(req.user.id);
    if (!user || !user.client_card_number) {
      return res.status(404).json({ error: 'Client card number not found for this user.' });
    }

    const transactions = await Transaction.findAll({
      where: {
        card_number: user.client_card_number,
      },
      order: [['date', 'DESC'], ['time', 'DESC']],
    });

    res.json({ transactions });
  } catch (err) {
    console.error('Error fetching client transactions:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

router.post('/withdraw', authenticateToken, async (req, res) => {
  if (req.user.role !== 'client') {
    return res.status(403).json({ error: 'Access denied. Client only.' });
  }

  const { amount, atm_id } = req.body; 

  if (!amount || typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ error: 'Amount is required and must be a positive number.' });
  }
  if (!atm_id || typeof atm_id !== 'number' || atm_id <= 0) {
    return res.status(400).json({ error: 'ATM ID is required and must be a positive number.' });
  }

  try {
    const user = await User.findByPk(req.user.id);
    if (!user || !user.client_card_number) {
      return res.status(404).json({ error: 'Client card number not found for this user.' });
    }

    const clientInfo = await Client.findByPk(user.client_card_number);
    if (!clientInfo) {
      return res.status(404).json({ error: 'Client details not found.' });
    }

    const atmInfo = await Atm.findByPk(atm_id);
    if (!atmInfo) {
      return res.status(404).json({ error: 'ATM not found.' });
    }

    const is_commission = clientInfo.bank_code !== atmInfo.bank_code;

    const newTransaction = await Transaction.create({
      card_number: user.client_card_number,
      atm_id: atm_id,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().split(' ')[0], 
      is_commission: is_commission, 
      amount: amount,
    });

    res.status(201).json({ message: 'Withdrawal transaction created successfully', transaction: newTransaction });
  } catch (err) {
    console.error('Error creating withdrawal transaction:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;