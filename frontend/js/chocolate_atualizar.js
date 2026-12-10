let resposta = document.getElementById('resposta')
let btn_atualizar = document.getElementById('btn_atualizar')

btn_atualizar.addEventListener('click', (e) => {
    e.preventDefault()
    
    const codChocolate = Number(document.getElementById('codChocolate').value)

    if (!codChocolate) {
        resposta.innerHTML = '<p>Por favor, informe o Código do Chocolate!</p>'
        return
    }

    const chocolateAtualizado = {
        idFornecedor: Number(document.getElementById('idFornecedor').value),
        tipo: document.getElementById('tipo').value,
        peso: Number(document.getElementById('peso').value),
        quantidade: Number(document.getElementById('quantidade').value),
        preco: Number(document.getElementById('preco').value)
    }

    fetch(`http://localhost:3000/chocolate/${codChocolate}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chocolateAtualizado)
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `
            <div>
                <p><strong>Código:</strong> ${dados.codChocolate}</p>
                <p><strong>Código Fornecedor:</strong> ${dados.idFornecedor}</p>
                <p><strong>Tipo:</strong> ${dados.tipo}</p>
                <p><strong>Peso:</strong> ${dados.peso}</p>
                <p><strong>Quantidade:</strong> ${dados.quantidade}</p>
                <p><strong>Preço:</strong> ${dados.preco}</p>
                <br>
            </div>
        `
        document.querySelector('form').reset()
    })
    .catch((err) => {
        console.error('Erro ao atualizar os dados', err)
        resposta.innerHTML = '<p>Erro ao tentar atualizar o chocolate.</p>'
    })
})