const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

//adding some comments here for good luck

app.get('/', (req, res) => {
	res.json({ status: 'ok', message: 'Hello from Express!' });
});

app.get('/health', (req, res) => res.send('OK'));

app.post('/echo', (req, res) => {
	res.json({ youSent: req.body });
});

app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
});

