const express = require('express')
const app = express()

const cors = require('cors')
const conn = require('./db/conn')

const fornecedorController = require('./controller/fornecedor.controller')
const chocolateController = require('./controller/chocolate.controller')


const PORT = 3000
const hostname = 'localhost'
// ------ middleware ------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
// ------------------------
// ------ Rotas ------
app.post('/fornecedor',fornecedorController.cadastrar)
app.get('/fornecedor/:id',fornecedorController.consultar)
app.get('/fornecedores', fornecedorController.listar)
app.delete('/fornecedor/:id',fornecedorController.excluir)
app.put('/fornecedor/:id',fornecedorController.atualizar)

app.post('/chocolate',chocolateController.cadastrar)
app.get('/chocolate/:id',chocolateController.consultar)
app.get('/chocolates', chocolateController.listar)
app.delete('/chocolate/:id',chocolateController.excluir)
app.put('/chocolate/:id',chocolateController.atualizar)

app.get('/',(req,res)=>{
    res.status(200).json({message: 'Aplicação rodando!!!'})
})
// -------------------
// ------ Server ------
require('./model/rel')
conn.sync()
.then(()=>{
    app.listen(PORT,hostname,()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.error('Erro ao sincronizar com o Banco de dados!',err)
})