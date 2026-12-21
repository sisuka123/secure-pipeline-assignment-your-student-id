const express = require('express');
const app = express();
const PORT = 3000;

// VULNERABILITY: Using eval() to calculate a user's input
app.get('/calculate', (req, res) => {
  const expression = req.query.math;
  try {
    // DANGER: eval executes arbitrary code!
    const result = eval(expression);
    res.send(`Result: ${result}`);
  } catch (error) {
    res.status(400).send("Invalid expression");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
