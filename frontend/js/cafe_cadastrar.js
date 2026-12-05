let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e) => {
    e.preventDefault()

    const tipo = document.getElementById('tipo').value
    const peso = document.getElementById('peso').value
    const quantidade = document.getElementById('quantidade').value
    const preco = document.getElementById('preco').value
    const idCliente = document.getElementById('idCliente').value

    const cafe = {
        tipo: tipo,
        peso: parseFloat(peso),
        quantidade: parseInt(quantidade),
        preco: parseFloat(preco),
        idCliente: parseInt(idCliente)
    }

    fetch('http://localhost:3000/cafe', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(cafe)
    })
        .then(res => res.json())
        .then(dados => {
            resposta.innerHTML = ''

            resposta.innerHTML = `<p>${dados.message}</p>`
            document.querySelector('form').reset()
        })
        .catch((err) => {
            console.error('Erro ao cadastrar café', err)
            resposta.innerHTML = '<p>Erro ao tentar conectar com o servidor.</p>'
        })
})