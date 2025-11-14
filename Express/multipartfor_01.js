const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();


// Configure disk storage for Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Specify the directory
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname); // Use original filename
  }
});

const upload = multer({ storage: storage });

// Serve your static files
app.use(express.static(path.join(__dirname, 'public')));

// Handle single file upload
app.post('/upload', upload.single('myFile'), (req, res) => {
  console.log(req.file); // File info
  console.log(req.body); // Text fields
  res.send('File uploaded successfully!');
});

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});
