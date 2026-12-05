let resposta = document.getElementById('resposta')
let btn_atualizar = document.getElementById('btn_atualizar')

btn_atualizar.addEventListener('click', (e) => {
    e.preventDefault()

    const codCliente = document.getElementById('codCliente').value
    const nome = document.getElementById('nome').value
    const email = document.getElementById('email').value
    const cpf = document.getElementById('cpf').value
    const telefone = document.getElementById('telefone').value

    if (!codCliente) {
        resposta.innerHTML = '<p>Por favor, informe o Código do Cliente!</p>'
        return
    }

    const clienteAtualizado = {
        nome: nome,
        email: email,
        cpf: cpf,
        telefone: telefone
    }

    fetch(`http://localhost:3000/cliente/${codCliente}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(clienteAtualizado)
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''

        if (dados.message) {
            resposta.innerHTML = `<p>${dados.message}</p>`
            document.querySelector('form').reset()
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
            document.querySelector('form').reset()
        }
    })
    .catch((err) => {
        console.error('Erro ao atualizar os dados', err)
        resposta.innerHTML = '<p>Erro ao tentar atualizar o cliente.</p>'
    })
})
