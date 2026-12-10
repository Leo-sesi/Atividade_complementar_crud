const Fornecedor = require('../model/Fornecedor')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    if(!valores.nome ||!valores.email ||!valores.cpf ||!valores.telefone){
        return res.status(400).json({message: 'Todos os campos são obrigatórios!'})
    }
    try{
        await Fornecedor.create(valores)
        res.status(200).json({message: 'Fornecedor cadastrado com sucesso!'})
    }catch(err){
        console.error('Não foi possivel cadastrar o Fornecedor!',err)
        res.status(500).json({message: 'Não foi possivel cadastrar o Fornecedor'})
    }
}

const consultar = async(req,res)=>{
    const id = req.params.id
    try{
        const dados = await Fornecedor.findByPk(id)
        if(!dados){
            res.status(400).json({message:'Fornecedor não encontrado!'})
        }else{
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possivel encontrar o Fornecedor!',err)
        res.status(500).json({message: 'Não foi possivel encontrar o Fornecedor!'})
    }
}

const listar = async (req,res)=>{
    try{
        const dados = await Fornecedor.findAll()
        res.status(200).json(dados)
    }catch(err){
        console.error('Não foi possível listar os Fornecedores',err)
        res.status(500).json({message: 'Não foi possível listar os Fornecedores'})
    }
}

const excluir = async (req,res)=>{
    const id = req.params.id
    try{
        const dados = await Fornecedor.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Fornecedor não encontrado no banco de dados!'})
        }else{
            await Fornecedor.destroy({where: { codFornecedor: id}})
            res.status(200).json({message: 'Fornecedor excluído com sucesso!'})
        }
    }catch(err){
        console.error('Não foi possível excluir o Fornecedor',err)
        res.status(500).json({message: 'Não foi possível excluir o Fornecedor'})
    }
}

const atualizar = async (req,res)=>{
    const id = req.params.id
    const valores = req.body
    try{
        let dados = await Fornecedor.findByPk(id)
        if(!dados){
            res.status(404).json({message: 'Fornecedor não encontrado no banco de dados!'})
        }else{
            await Fornecedor.update(valores, { where: { codFornecedor: id}})
            dados = await Fornecedor.findByPk(id)
            res.status(200).json(dados)
        }
    }catch(err){
        console.error('Não foi possível atualizar o Fornecedor',err)
        res.status(500).json({message: 'Não foi possível atualizar o Fornecedor'})
    }
}

module.exports = {cadastrar, consultar, listar, excluir, atualizar}