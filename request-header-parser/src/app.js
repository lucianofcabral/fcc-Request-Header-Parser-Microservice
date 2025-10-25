const express = require('express');
const whoamiRouter = require('./routes/whoami');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/whoami', whoamiRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});