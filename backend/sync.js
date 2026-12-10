const {Chocolate, Fornecedor} = require('./model/rel')
const conn = require('./db/conn')

async function syncDataBase() {
    try{
        await conn.sync({force: true})
        console.log('Banco de dados sincronizado com sucesso!')
    }catch(err){
        console.error('Erro ao sincronizar o Banco de dados!',err)
    }finally{
        await conn.close()
        console.log('Fechando conexão com o Banco de dados!')
    }
}syncDataBase()