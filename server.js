require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pulse_metrics';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Schema matching your data structure
const pulseMetricsSchema = new mongoose.Schema({
  customer_name: { type: String, required: true },
  cluster_name: { type: String, required: true },
  timestamp_insert: { type: Number, required: true },
  total_enabled_alerts: { type: Number, default: 0 },
  total_custom_alerts: { type: Number, default: 0 },
  most_frequently_used_alert: { type: String, default: '' },
  total_actions_running: { type: Number, default: 0 },
  total_actions_created: { type: Number, default: 0 },
  total_yarn_apps_killed_via_actions: { type: Number, default: 0 },
  total_tez_apps_killed_via_actions: { type: Number, default: 0 },
  total_impala_apps_killed_via_actions: { type: Number, default: 0 },
  most_executed_actions: { type: String, default: '' },
  total_incidents_occurred: { type: Number, default: 0 },
  total_incidents_resolved: { type: Number, default: 0 },
  total_yarn_applications: { type: Number, default: 0 },
  total_tez_applications: { type: Number, default: 0 },
  total_spark_applications: { type: Number, default: 0 },
  total_impala_applications: { type: Number, default: 0 },
  total_mr_applications: { type: Number, default: 0 },
  total_hdfs_storage: { type: Number, default: 0 },
  total_active_nodes: { type: Number, default: 0 },
  total_configured_nodes: { type: Number, default: 0 },
  most_visited_pages: { type: String, default: '' },
  total_active_users: { type: Number, default: 0 },
}, { timestamps: true });

const PulseMetrics = mongoose.model('PulseMetrics', pulseMetricsSchema);

// Middleware: require x-pulse-auth header
function requireAuth(req, res, next) {
  const auth = req.headers['x-pulse-auth'];
  if (!auth || typeof auth !== 'string') {
    return res.status(401).json({ error: 'Missing or invalid x-pulse-auth header' });
  }
  req.pulseAuth = auth;
  next();
}

// POST /api/metrics — store metrics (body = your JSON, header: x-pulse-auth)
app.post('/api/metrics', requireAuth, async (req, res) => {
  try {
    const doc = new PulseMetrics(req.body);
    await doc.save();
    res.status(201).json({
      success: true,
      message: 'Metrics stored successfully',
      id: doc._id,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ error: 'Validation failed', details: err.message });
    }
    console.error(err);
    res.status(500).json({ error: 'Failed to store metrics' });
  }
});

// Optional: GET to list recent metrics
app.get('/api/metrics', requireAuth, async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit, 10) || 50, 100);
    const docs = await PulseMetrics.find().sort({ timestamp_insert: -1 }).limit(limit).lean();
    res.json({ count: docs.length, data: docs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
