// const express = require('express');
// const router = express.Router();

// router.get('/', (req, res) => {
//   res.render('index'); // Assumes views/index.ejs exists
// });

// module.exports = router;
const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// Set up storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Render upload form
router.get('/', (req, res) => {
  res.render('index');
});

// Handle file upload
router.post('/upload', upload.single('myFile'), (req, res) => {
  console.log('Uploaded file:', req.file);
  res.send(`<h3>File uploaded: ${req.file.originalname}</h3>`);
});

module.exports = router;