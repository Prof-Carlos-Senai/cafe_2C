const Cafe = require('../models/Cafe')
const Cliente = require('../models/Cliente')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if (!valores.tipo || !valores.peso || !valores.quantidade || !valores.preco || !valores.idCliente) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios!' })
    }

    try {
        const clienteExiste = await Cliente.findByPk(valores.idCliente)
        if (!clienteExiste) {
            return res.status(404).json({ message: 'Cliente informado não encontrado!' })
        }

        await Cafe.create(valores)
        res.status(201).json({ message: 'Cafe Cadastrado com sucesso!' })
    } catch (err) {
        console.error('Não foi possível cadastrar o Cafe', err)
        res.status(500).json({ message: 'Não foi possível cadastrar o Cafe' })
    }
}

module.exports = { cadastrar }