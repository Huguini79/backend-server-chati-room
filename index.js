const express = require('express')
const { createServer } = require('node:http')
const { Server } = require('socket.io')

const app = express()
const server = createServer(app)
const io = new Server(server,
    {
        cors: {origin: '*'}
    }
)

const PORT = 3000

app.get('/', (req, res) =>
{
    res.send('<h1>ESTE SERVIDOR USA TECNOLOGÍA DE EXPRESS Y SOCKET.IO</h1>');
})

io.on('connection', (socket) =>
{
    console.log("Usuario conectado");
    socket.on('disconnect', () =>
    {
        console.log("Usuario desconectado");
    })

    socket.on('message', (msg) =>
    {
        console.log(`NUEVO MENSAJE: ${msg}`);
        io.emit('message', msg);
    })
})
server.listen(PORT, () =>
{
    console.log(`Servidor que usa tecnología de express y socket.io inicializado en el puerto ${PORT}`);
})