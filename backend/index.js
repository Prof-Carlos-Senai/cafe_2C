const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')
require('./models/rel')
const clienteController = require('./controller/cliente.controller')
const cafeController = require('./controller/cafe.controller')

const hostname = 'localhost' // 127.0.0.1
const PORT = 3000

// ------------ Middleware ----------
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

//--------------- Rotas --------------
app.post('/cliente', clienteController.cadastrar)
app.get('/clientes', clienteController.listar)
app.get('/cliente/:id', clienteController.buscarPorCod)
app.delete('/cliente/:id', clienteController.excluir)
app.put('/cliente/:id', clienteController.atualizar)

app.post('/cafe', cafeController.cadastrar)

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Aplicação rodando!!!' })
})

// -------------- Server -------------
conn.sync()
    .then(() => {
        app.listen(PORT, hostname, () => {
            console.log(`Servidor rodando em http://${hostname}:${PORT}`)
        })
    })
    .catch((err) => {
        console.error('Erro de conexão com o banco de dados!', err)
    })