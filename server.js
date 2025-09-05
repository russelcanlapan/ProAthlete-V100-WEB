const express = require('express');
const path = require('path');

const app = express();
const PORT = 5000;

// Serve static files from the current directory
app.use(express.static('.'));

// Set cache control headers to prevent caching issues in Replit
app.use((req, res, next) => {
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  next();
});

// Route for the homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'homepage.html'));
});

// Catch-all route for HTML files
app.get('*.html', (req, res) => {
  const fileName = req.params[0] + '.html';
  res.sendFile(path.join(__dirname, fileName));
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`ProAthlete website running at http://0.0.0.0:${PORT}`);
  console.log('Server configured for Replit environment');
});