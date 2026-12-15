const express = require('express');
const app = express();
app.use(express.json());
app.get('/webhook', (req, res) => {
const mode = req.query['hub.mode'];
const token = req.query['hub.verify_token'];
const challenge = req.query['hub.challenge'];
if (mode && token) {
if (mode === 'subscribe' && token === 'My verification123455') {
res.status(200).send(challenge);
} else {
res.sendStatus(403);
}
}
});
app.listen(process.env.PORT || 3000, () => console.log('Server running'));
