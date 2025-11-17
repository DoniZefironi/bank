const express = require('express');
const { Transaction, sequelize } = require('../models');
const { authenticateToken, authorizeDirector } = require('../middleware/auth');
const { Document, Paragraph, Table, TableRow, TableCell, TextRun, HeadingLevel } = require('docx');
const { Packer } = require('docx'); 

const router = express.Router();

router.get('/commissions/:year/:month/:atmId', authenticateToken, authorizeDirector, async (req, res) => {
  const { year, month, atmId } = req.params;

  try {
    const transactions = await Transaction.findAll({
      where: sequelize.literal(
        `EXTRACT(YEAR FROM "date") = ${parseInt(year, 10)}
         AND EXTRACT(MONTH FROM "date") = ${parseInt(month, 10)}
         AND "atm_id" = ${parseInt(atmId, 10)}
         AND "is_commission" = true`
      ),
    });

    let totalByAtm = 0;
    const report = transactions.map(row => {
      const commission = parseFloat(row.amount) * 0.012;
      totalByAtm += commission;
      return {
        card_number: row.card_number,
        date: row.date,
        time: row.time,
        amount: parseFloat(row.amount),
        commission_amount: parseFloat(commission.toFixed(2)),
      };
    });

    res.json({
      atmId: parseInt(atmId, 10),
      report,
      totalByAtm: parseFloat(totalByAtm.toFixed(2)),
      totalOverall: parseFloat(totalByAtm.toFixed(2)),
    });
  } catch (err) {
    console.error(err);
    if (err.name === 'SequelizeDatabaseError') {
      res.status(500).json({ error: 'Database query error', details: err.message });
    } else {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
});

router.get('/commissions/:year/:month/:atmId/word', authenticateToken, authorizeDirector, async (req, res) => {
  const { year, month, atmId } = req.params;

  try {
    const transactions = await Transaction.findAll({
      where: sequelize.literal(
        `EXTRACT(YEAR FROM "date") = ${parseInt(year, 10)}
         AND EXTRACT(MONTH FROM "date") = ${parseInt(month, 10)}
         AND "atm_id" = ${parseInt(atmId, 10)}
         AND "is_commission" = true`
      ),
    });

    let totalByAtm = 0;
    const report = transactions.map(row => {
      const commission = parseFloat(row.amount) * 0.012;
      totalByAtm += commission;
      return {
        card_number: row.card_number,
        date: row.date,
        time: row.time,
        amount: parseFloat(row.amount),
        commission_amount: parseFloat(commission.toFixed(2)),
      };
    });

    const doc = new Document({
      sections: [{
        properties: {},
        children: [
          new Paragraph({
            text: `Отчет по комиссиям за ${month}.${year} для банкомата ${atmId}`,
            heading: HeadingLevel.HEADING_1,
          }),
          new Table({
            rows: [
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph('Номер карты')] }),
                  new TableCell({ children: [new Paragraph('Дата')] }),
                  new TableCell({ children: [new Paragraph('Время')] }),
                  new TableCell({ children: [new Paragraph('Сумма выдачи')] }),
                  new TableCell({ children: [new Paragraph('Сумма комиссии')] }),
                ],
              }),
              ...report.map(row => new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph(row.card_number)] }),
                  new TableCell({ children: [new Paragraph(row.date)] }),
                  new TableCell({ children: [new Paragraph(row.time)] }),
                  new TableCell({ children: [new Paragraph(row.amount.toFixed(2))] }),
                  new TableCell({ children: [new Paragraph(row.commission_amount.toFixed(2))] }),
                ],
              })),
              new TableRow({
                children: [
                  new TableCell({ children: [new Paragraph('Итого по банкомату:')] }),
                  new TableCell({ children: [] }),
                  new TableCell({ children: [] }),
                  new TableCell({ children: [] }),
                  new TableCell({ children: [new Paragraph(totalByAtm.toFixed(2))] }),
                ],
              }),
            ],
          }),
        ],
      }],
    });

    const buffer = await Packer.toBuffer(doc);
    res.setHeader('Content-Disposition', `attachment; filename=report_${year}_${month}_${atmId}.docx`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.send(buffer);
  } catch (err) {
    console.error(err);
    if (err.name === 'SequelizeDatabaseError') {
      res.status(500).json({ error: 'Database query error', details: err.message });
    } else {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
});

module.exports = router;