let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e) => {
    e.preventDefault()

    const codCliente = document.getElementById('codCliente').value

    if (!codCliente) {
        resposta.innerHTML = '<p>Por favor, informe o Código do Cliente!</p>'
        return
    }

    fetch(`http://localhost:3000/cliente/${codCliente}`)
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''

        if (!dados || dados.message) {
            resposta.innerHTML = `<p>${dados.message || 'Cliente não encontrado!'}</p>`
        } else {
            resposta.innerHTML = `
                <div>
                    <p><strong>Código:</strong> ${dados.codCliente || dados.id}</p>
                    <p><strong>Nome:</strong> ${dados.nome}</p>
                    <p><strong>E-mail:</strong> ${dados.email}</p>
                    <p><strong>CPF:</strong> ${dados.cpf}</p>
                    <p><strong>Telefone:</strong> ${dados.telefone}</p>
                    <br>
                </div>
            `
        }
    })
    .catch((err) => {
        console.error('Erro ao consultar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.</p>'
    })
})