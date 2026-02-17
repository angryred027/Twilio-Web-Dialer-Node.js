const express = require('express');
const twilio = require('twilio');

const app = express();
app.use(express.static('public'));

app.get('/token', (req, res) => {
  const AccessToken = twilio.jwt.AccessToken;
  const VoiceGrant = AccessToken.VoiceGrant;

  const token = new AccessToken(
    process.env.ACCOUNT_SID,
    process.env.ACCOUNT_AUTH_TOKEN,
    process.env.ACCOUNT_AUTH_SECRET,
    { identity: 'browser-user' }
  );

  token.addGrant(new VoiceGrant({
    outgoingApplicationSid: process.env.APPLICATION_SID,
    incomingAllow: true
  }));

  res.send(token.toJwt());
});

app.listen(3000, () => console.log('Web browser dialing server running...'));
