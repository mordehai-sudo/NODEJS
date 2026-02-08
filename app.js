const express = require('express');
const app = express();
const port = 3000;

// הגדרת נתיב ראשי (Root Route)
app.get('/', (req, res) => {
  res.send('שלום! השרת שלכם באוויר 🚀');
});

// הפעלת השרת
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});