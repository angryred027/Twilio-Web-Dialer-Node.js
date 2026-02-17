const twilio = require('twilio');

const client = twilio(accountSid, authToken);

client.calls.create({
  url:'https://cliquish-unsurfeiting-ela.ngrok-free.dev/hold',
  to: '+17777777777',   
  from: '+17777777777', 
  // twiml: '<Response><Gather timeout="10"><Say>Please stay on the line.</Say></Gather></Response>'
})
.then(call => console.log('Call SID:', call.sid))
.catch(err => console.error(err));