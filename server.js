const express = require('express');
const app = express();

app.post('/hold', (req, res) => {
  res.type('text/xml');
  res.send(`
    <Response>
      <Say>Simulated human caller connected.</Say>
      <Pause length="10"/>
    </Response>
  `);
});

app.get('/', (req, res) => {
  res.send('Twilio Call Forwarding Server is running.');
});

app.listen(3000, () => console.log('Server running'));
