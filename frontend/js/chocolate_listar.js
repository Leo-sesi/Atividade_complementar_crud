let resposta = document.getElementById('resposta')
let btn_listar = document.getElementById('btn_listar')

btn_listar.addEventListener('click', (e) => {
    e.preventDefault()

    fetch('http://localhost:3000/chocolates')
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''
        let conteudo = ''
        dados.forEach(el => {
            conteudo += `
                <div">
                    <p><strong>Código:</strong> ${el.codChocolate}</p>
                    <p><strong>Código Fornecedor:</strong> ${el.idFornecedor}</p>
                    <p><strong>Tipo:</strong> ${el.tipo}</p>
                    <p><strong>Peso:</strong> ${el.peso}</p>
                    <p><strong>Quantidade:</strong> ${el.quantidade}</p>
                    <p><strong>Preço:</strong> ${el.preco}</p>
                    <br>
                </div>
            `
        })
        resposta.innerHTML = conteudo
    })
    .catch((err) => {
        console.error('Erro ao listar os dados', err)
        resposta.innerHTML = '<p>Erro ao conectar com o servidor.</p>'
    })
})