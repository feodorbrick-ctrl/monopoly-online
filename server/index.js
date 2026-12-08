const http = require('http')
const EventEmitter = require('events')

const emitter = new EventEmitter()

const PORT = process.env.PORT || 8080;

emitter.on('answer', (req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('this is working');
    console.log('hm.....')
});

const server = http.createServer((req, res) => {
    req.on('data', () => {})
    req.on('end', () => {
        emitter.emit('answer', req, res);
    })
})

server.listen(PORT, () => console.log(`Server running on port ${PORT}!`))