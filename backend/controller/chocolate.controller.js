const Chocolate = require('../model/Chocolate')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.tipo ||!valores.peso ||!valores.quantidade ||!valores.preco ||!valores.idFornecedor){
        return res.status(400).json({message: 'Todos os campos são obrigatórios!'})
    }
    try{
        await Chocolate.create(valores)
        res.status(200).json({message: 'Chocolate cadastrado com sucesso!'})
    }catch(err){
        console.error('Não foi possivel cadastrar o Chocolate!',err)
        res.status(500).json({message: 'Não foi possivel cadastrar o Chocolate'})
    }
}

const consultar = async(req,res)=>{
    const id = req.params.id
    try{
        const dados = await Chocolate.findByPk(id)
        if(!dados){
            res.status(400).json({message:'Chocolate não encontrado!'})
        }else{
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possivel encontrar o Chocolate!',err)
        res.status(500).json({message: 'Não foi possivel encontrar o Chocolate!'})
    }
}

const listar = async (req,res)=>{
    try{
        const dados = await Chocolate.findAll()
        res.status(200).json(dados)
    }catch(err){
        console.error('Não foi possível listar os Chocolates',err)
        res.status(500).json({message: 'Não foi possível listar os Chocolates'})
    }
}

const excluir = async (req,res)=>{
    const id = req.params.id
    try{
        const dados = await Chocolate.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Chocolate não encontrado no banco de dados!'})
        }else{
            await Chocolate.destroy({where: { codChocolate: id}})
            res.status(200).json({message: 'Chocolate excluído com sucesso!'})
        }
    }catch(err){
        console.error('Não foi possível excluir o Chocolate',err)
        res.status(500).json({message: 'Não foi possível excluir o Chocolate'})
    }
}

const atualizar = async (req,res)=>{
    const id = req.params.id
    const valores = req.body
    try{
        let dados = await Chocolate.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Chocolate não encontrado no banco de dados!'})
        }else{
            await Chocolate.update(valores, { where: { codChocolate: id}})
            dados = await Chocolate.findByPk(id)
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possível atualizar o Chocolate',err)
        res.status(500).json({message: 'Não foi possível atualizar o Chocolate'})
    }
}

module.exports = {cadastrar, consultar, listar, excluir, atualizar}