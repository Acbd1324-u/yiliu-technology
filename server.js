const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'submissions.json');

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Endpoint to handle form submissions
app.post('/api/submit', (req, res) => {
  const submission = {
    id: Date.now(),
    timestamp: new Date().toISOString(),
    ...req.body
  };

  fs.readFile(DATA_FILE, 'utf8', (err, data) => {
    let submissions = [];
    if (!err && data) {
      try {
        submissions = JSON.parse(data);
      } catch (e) {
        console.error('Error parsing JSON:', e);
      }
    }

    submissions.push(submission);

    fs.writeFile(DATA_FILE, JSON.stringify(submissions, null, 2), (err) => {
      if (err) {
        console.error('Error writing to file:', err);
        return res.status(500).json({ error: 'Failed to save submission' });
      }
      console.log('Submission saved:', submission);
      res.status(200).json({ message: 'Submission successful', submission });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
