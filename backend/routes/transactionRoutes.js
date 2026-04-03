const express = require('express');
const router = express.Router();
const { db } = require('../firebase');

const COLLECTION_NAME = 'transactions';

// GET all transactions
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION_NAME).get();
    const transactions = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST new transaction
router.post('/', async (req, res) => {
  try {
    const newTransaction = req.body;
    const docRef = await db.collection(COLLECTION_NAME).add(newTransaction);
    res.status(201).json({ id: docRef.id, ...newTransaction });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update transaction
router.put('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION_NAME).doc(req.params.id).update(req.body);
    res.status(200).json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
