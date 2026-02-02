// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Dummy donation data with more realistic transactions
const dummyDonations = [
  {
    id: 1,
    from: "0x7c3E7b9c5d8F9e2A1b4D6E8F9c3B7e9D0a2F5C",
    to: "0xDonation...",
    amount: "0.5",
    timestamp: Math.floor(Date.now() / 1000) - 86400,
    hash: "0x123abc456def789ghi...",
    type: "donation",
    status: "completed"
  },
  {
    id: 2,
    from: "0x9f1a2B8c3D4e5F6A7b8C9d0E1f2A3b4C5d6E7f",
    to: "0xDonation...",
    amount: "1.2",
    timestamp: Math.floor(Date.now() / 1000) - 172800,
    hash: "0x456def789ghi123abc...",
    type: "donation",
    status: "completed"
  },
  {
    id: 3,
    from: "0x5e3c1D7f8A9b2C4d6E8F1A3b5C7d9E1f2a4B6c",
    to: "0xDonation...",
    amount: "0.75",
    timestamp: Math.floor(Date.now() / 1000) - 259200,
    hash: "0x789ghi123abc456def...",
    type: "donation",
    status: "completed"
  },
  {
    id: 4,
    from: "0x2A6b4C8d9E1f3a5B7c9D0e2F4a6B8c9D1e3F5a",
    to: "0xDonation...",
    amount: "2.5",
    timestamp: Math.floor(Date.now() / 1000) - 345600,
    hash: "0xabc456def789ghi123...",
    type: "donation",
    status: "completed"
  }
];

// Store for new donations (temporary)
let allDonations = [...dummyDonations];

// API Routes

/**
 * GET /api/transactions
 * Returns list of all donations
 */
app.get('/api/transactions', (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 10;
    const offset = req.query.offset ? parseInt(req.query.offset) : 0;

    // Get donations in reverse order (newest first)
    const sortedDonations = [...allDonations].reverse();
    const paginatedDonations = sortedDonations.slice(offset, offset + limit);

    res.json({
      success: true,
      data: paginatedDonations,
      total: allDonations.length,
      limit,
      offset
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch transactions'
    });
  }
});

/**
 * GET /api/transactions/:id
 * Returns specific transaction by ID
 */
app.get('/api/transactions/:id', (req, res) => {
  try {
    const { id } = req.params;
    const transaction = allDonations.find(tx => tx.id === parseInt(id));

    if (!transaction) {
      return res.status(404).json({
        success: false,
        error: 'Transaction not found'
      });
    }

    res.json({
      success: true,
      data: transaction
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch transaction'
    });
  }
});

/**
 * GET /api/donations/stats
 * Returns donation statistics
 */
app.get('/api/donations/stats', (req, res) => {
  try {
    const totalAmount = allDonations.reduce((sum, tx) => sum + parseFloat(tx.amount), 0);
    const totalDonations = allDonations.length;
    const uniqueDonors = new Set(allDonations.map(tx => tx.from)).size;
    const averageDonation = totalDonations > 0 ? totalAmount / totalDonations : 0;

    res.json({
      success: true,
      data: {
        totalAmount: totalAmount.toFixed(4),
        totalDonations,
        uniqueDonors,
        averageDonation: averageDonation.toFixed(4),
        topDonation: Math.max(...allDonations.map(tx => parseFloat(tx.amount))).toFixed(4)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch stats'
    });
  }
});

/**
 * GET /api/donors/top
 * Returns top donors
 */
app.get('/api/donors/top', (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : 5;

    // Group donations by donor
    const donorMap = {};
    allDonations.forEach(tx => {
      if (!donorMap[tx.from]) {
        donorMap[tx.from] = {
          address: tx.from,
          totalAmount: 0,
          transactionCount: 0
        };
      }
      donorMap[tx.from].totalAmount += parseFloat(tx.amount);
      donorMap[tx.from].transactionCount += 1;
    });

    // Sort by total amount and get top donors
    const topDonors = Object.values(donorMap)
      .sort((a, b) => b.totalAmount - a.totalAmount)
      .slice(0, limit)
      .map(donor => ({
        ...donor,
        totalAmount: donor.totalAmount.toFixed(4)
      }));

    res.json({
      success: true,
      data: topDonors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch top donors'
    });
  }
});

/**
 * POST /api/donations
 * Create a new donation record (for demo purposes)
 */
app.post('/api/donations', (req, res) => {
  try {
    const { from, amount } = req.body;

    if (!from || !amount) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: from, amount'
      });
    }

    const newDonation = {
      id: Math.max(...allDonations.map(d => d.id), 0) + 1,
      from,
      to: "0xDonation...",
      amount: parseFloat(amount).toString(),
      timestamp: Math.floor(Date.now() / 1000),
      hash: "0x" + Math.random().toString(16).slice(2),
      type: "donation",
      status: "completed"
    };

    allDonations.push(newDonation);

    res.status(201).json({
      success: true,
      message: 'Donation recorded successfully',
      data: newDonation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to record donation'
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Backend is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n✅ Backend running on http://localhost:${PORT}`);
  console.log(`📊 Sepolia Testnet Donation Platform API`);
  console.log(`\n📚 Available Endpoints:`);
  console.log(`   GET  /api/transactions - Get all donations`);
  console.log(`   GET  /api/transactions/:id - Get specific donation`);
  console.log(`   GET  /api/donations/stats - Get donation statistics`);
  console.log(`   GET  /api/donors/top - Get top donors`);
  console.log(`   POST /api/donations - Record new donation`);
  console.log(`   GET  /api/health - Health check\n`);
});
