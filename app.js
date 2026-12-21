const express = require('express');
const math = require('mathjs');
const app = express();
const PORT = 3000;

// FIXED: Using mathjs instead of eval()
app.get('/calculate', (req, res) => {
  const expression = req.query.math;
  try {
    const result = math.evaluate(expression);
    res.send(`Result: ${result}`);
  } catch (err) {
    res.status(400).send(`Invalid expression: ${err.message}`);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
