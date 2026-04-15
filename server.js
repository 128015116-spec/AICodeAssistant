const express = require('express');
const cors = require('cors');
const { fetchRepo } = require('./github');
const { analyzeCode } = require('./analyzer');
const { getAISuggestions } = require('./ai');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/analyze', async (req, res) => {
  const { repoUrl } = req.body;

  try {
    // Step 1: Fetch repo files
    const files = await fetchRepo(repoUrl);

    // Step 2: Rule-based analysis
    const issues = analyzeCode(files);

    // Step 3: AI suggestions
    const suggestions = await getAISuggestions(files);

    res.json({ files, issues, suggestions });git
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));