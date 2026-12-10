let resposta = document.getElementById('resposta')
let btn_cadastrar = document.getElementById('btn_cadastrar')

btn_cadastrar.addEventListener('click', (e) => {
    e.preventDefault()
    
    const valores = { 
        idFornecedor: Number(document.getElementById('idFornecedor').value),
        tipo: document.getElementById('tipo').value,
        peso: Number(document.getElementById('peso').value),
        quantidade: Number(document.getElementById('quantidade').value),
        preco: Number(document.getElementById('preco').value)
    }

    fetch('http://localhost:3000/chocolate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valores)
    })
    .then(res => res.json())
    .then(dados => {
        resposta.innerHTML = ''        
            resposta.innerHTML = `<p>${dados.message}</p>`
            document.querySelector('form').reset()
    })
    .catch((err) => {
        console.error('Erro ao cadastrar chocolate', err)
        resposta.innerHTML = '<p>Erro ao tentar conectar com o servidor.</p>'
    })
})