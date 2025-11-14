const express = require('express');
const app = express();
const port = 5001;

// Set view engine
app.set('view engine', 'ejs');

// Serve static files
app.use(express.static('public'));

// Import and use routes
const routess = require('./routes/testroutes');
app.use('/my', routess); // Mount router at /my

// Basic route
app.get('/', (req, res) => {
  console.log("hello");
  res.send("<h3>HELO WORLD OF ENEMIES</h3>");
});

// Param route
app.get('/param/:id', (req, res) => {
  res.send(`<h1>The user id is ${req.params.id}</h1>`);
});

// Start server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});