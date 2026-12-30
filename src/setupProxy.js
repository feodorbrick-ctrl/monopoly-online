const axios = require('axios');

module.exports = function setupProxy(app) {
    app.get('/api/users', async (req, res) => {
        try {
            const { data } = await axios.get('https://monopoly-server-kty9.onrender.com/users', {
                timeout: 60000
            });
            res.json(data);
        } catch (error) {
            console.error('GET /users failed', error.message);
            res.sendStatus(502);
        }
    });

    app.get('/api/games', async (req, res) => {
        console.error('GET /games');
        try {
            const { data } = await axios.get('https://monopoly-server-kty9.onrender.com/games', {
                timeout: 60000
            });
            res.json(data);
        } catch (error) {
            console.error('GET /games failed', error.message);
            res.sendStatus(502);
        }
    });
};
