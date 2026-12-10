let resposta = document.getElementById('resposta')
let btn_consultar = document.getElementById('btn_consultar')

btn_consultar.addEventListener('click', (e) => {
    e.preventDefault()
    
    const codChocolate = Number(document.getElementById('codChocolate').value)

    fetch(`http://localhost:3000/chocolate/${codChocolate}`)
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        resposta.innerHTML = `
            <div>
                <p><strong>Código:</strong> ${dados.codChocolate}</p>
                <p><strong>Tipo:</strong> ${dados.tipo}</p>
                <p><strong>Peso:</strong> ${dados.peso}</p>
                <p><strong>Quantidade:</strong> ${dados.quantidade}</p>
                <p><strong>Preço:</strong> ${dados.preco}</p>
                <p><strong>Código Fornecedor:</strong> ${dados.idFornecedor}</p>
                <br>
            </div>
        `
    })
    .catch((err) => {
        console.error('Erro ao consultar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.</p>'
    })
})