let resposta = document.getElementById('resposta')
let btn_atualizar = document.getElementById('btn_atualizar')

btn_atualizar.addEventListener('click', (e) => {
    e.preventDefault()
    
    const codFornecedor = Number(document.getElementById('codFornecedor').value)

    if (!codFornecedor) {
        resposta.innerHTML = '<p>Por favor, informe o Código do Fornecedor!</p>'
        return
    }

    const fornecedorAtualizado = {
        nome: document.getElementById('nome').value,
        cpf: document.getElementById('cpf').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value
    }

    fetch(`http://localhost:3000/fornecedor/${codFornecedor}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fornecedorAtualizado)
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `
            <div>
                <p><strong>Código:</strong> ${dados.codFornecedor}</p>
                <p><strong>Nome:</strong> ${dados.nome}</p>
                <p><strong>CPF:</strong> ${dados.cpf}</p>
                <p><strong>E-mail:</strong> ${dados.email}</p>
                <p><strong>Telefone:</strong> ${dados.telefone}</p>
                <br>
            </div>
        `
        document.querySelector('form').reset()
    })
    .catch((err) => {
        console.error('Erro ao atualizar os dados', err)
        resposta.innerHTML = '<p>Erro ao tentar atualizar o fornecedor.</p>'
    })
})