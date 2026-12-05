const Cliente = require('../models/Cliente')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if (!valores.nome || !valores.cpf || !valores.email || !valores.telefone) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios!' })
    }

    try {
        await Cliente.create(valores)
        res.status(201).json({ message: 'Cliente Cadastrado com sucesso!' })
    } catch (err) {
        console.error('Não foi possível cadastrar o Cliente', err)
        res.status(500).json({ message: 'Não foi possível cadastrar o Cliente' })
    }
}

const listar = async (req, res) => {
    try {
        const dados = await Cliente.findAll()
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível listar os Clientes', err)
        res.status(500).json({ message: 'Não foi possível listar os Clientes' })
    }
}

const buscarPorCod = async (req, res) => {
    const id = req.params.id
    try {
        const dados = await Cliente.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Cliente não encontrado!' })
        } else {
            res.status(200).json(dados)
        }
    } catch (err) {
        console.error('Não foi possível encontrar o Cliente', err)
        res.status(500).json({ message: 'Não foi possível encontrar o Cliente' })
    }
}

const excluir = async (req, res) => {
    const id = req.params.id
    try {
        const dados = await Cliente.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Cliente não encontrado no banco de dados!' })
        } else {
            await Cliente.destroy({ where: { codCliente: id } })
            res.status(200).json({ message: 'Cliente excluído com sucesso!' })
        }
    } catch (err) {
        console.error('Não foi possível excluir o Cliente', err)
        res.status(500).json({ message: 'Não foi possível excluir o Cliente' })
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body
    try {
        let dados = await Cliente.findByPk(id)
        if (!dados) {
            res.status(404).json({ message: 'Cliente não encontrado no banco de dados!' })
        } else {
            await Cliente.update(valores, { where: { codCliente: id } })
            dados = await Cliente.findByPk(id)
            res.status(200).json(dados)
        }
    } catch (err) {
        console.error('Não foi possível atualizar o Cliente', err)
        res.status(500).json({ message: 'Não foi possível atualizar o Cliente' })
    }
}

module.exports = { cadastrar, listar, buscarPorCod, excluir, atualizar }