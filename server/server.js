const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

// In-memory store for demo
const submissions = [];

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Contact form endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name is required' });
  }
  if (!email || !email.trim()) {
    return res.status(400).json({ error: 'Email is required' });
  }
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  // Store submission
  const submission = {
    id: submissions.length + 1,
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    timestamp: new Date().toISOString(),
  };
  submissions.push(submission);

  console.log('\n========================================');
  console.log('  NEW CONTACT FORM SUBMISSION');
  console.log('========================================');
  console.log(`  Name:    ${submission.name}`);
  console.log(`  Email:   ${submission.email}`);
  console.log(`  Message: ${submission.message}`);
  console.log(`  Time:    ${submission.timestamp}`);
  console.log('========================================\n');

  res.status(200).json({
    success: true,
    message: 'Thank you! We will get back to you soon.',
    id: submission.id,
  });
});

// Get all submissions (admin endpoint)
app.get('/api/submissions', (req, res) => {
  res.json({ submissions, total: submissions.length });
});

app.listen(PORT, () => {
  console.log(`\n  Veducate API Server running on http://localhost:${PORT}`);
  console.log(`  Health check: http://localhost:${PORT}/api/health\n`);
});
