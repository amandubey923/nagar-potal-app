const express = require('express');
const router = express.Router();
const Report = require('../models/Report');

// POST /api/reports - Save a new report
router.post('/', async (req, res) => {
  try {
    console.log('Received report submission request:', req.body);
    const { description, problemType, location, locationn, imageBase64, userId } = req.body;

    const newReport = new Report({
      description,
      problemType,
      location,
      locationn,
      imageBase64,
      userId,
    });

    const savedReport = await newReport.save();
    res.status(201).json(savedReport);
  } catch (error) {
    console.error('Error saving report:', error);
    res.status(500).json({ error: 'Failed to save report' });
  }
});

// GET /api/reports - Fetch reports for a user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'User ID is required' });
    }

    const reports = await Report.find({ userId }).sort({ timestamp: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

module.exports = router;
