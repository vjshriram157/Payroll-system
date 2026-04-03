const express = require('express');
const router = express.Router();
const { db } = require('../firebase');

const COLLECTION_NAME = 'employees';

// GET all employees
router.get('/', async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION_NAME).get();
    const employees = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET single employee by ID
router.get('/:id', async (req, res) => {
  try {
    const doc = await db.collection(COLLECTION_NAME).doc(req.params.id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST add new employee
router.post('/', async (req, res) => {
  try {
    const newEmployee = req.body;
    // ensure basic calculations are tracked if provided here
    // But mostly frontend or salary processing does it, saving master data as is
    const docRef = await db.collection(COLLECTION_NAME).add(newEmployee);
    res.status(201).json({ id: docRef.id, ...newEmployee });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update employee
router.put('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION_NAME).doc(req.params.id).update(req.body);
    res.status(200).json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE remove employee
router.delete('/:id', async (req, res) => {
  try {
    await db.collection(COLLECTION_NAME).doc(req.params.id).delete();
    res.status(200).json({ message: 'Employee deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
