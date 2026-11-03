const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById("btnCadastrar")
const btnCancelar = document.getElementById("btnCancelar")
const modal = document.getElementById("modalCadastro")
const form = document.getElementById("formDisco")
const lista = document.getElementById("listarDiscos")
const mensagemVazia = document.getElementById("mensagemVazia")

btnCadastrar.addEventListener("click", () => {
    modal.showModal()
})
btnCancelar.addEventListener("click", () => {
    modal.close();
})

async function carregarJogos() {
    try {
        const resposta = await fetch(API_URL + '/listar')
        const jogos = await resposta.json()
        lista.innerHTML = ""
  

        if (jogos.length === 0) {
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true

        //Renderize os discos encontrados
        jogos.forEach(jogo => {
    
            criarCard(jogo.titulo, jogo.plataforma, jogo.desenvolvedora, jogo.imagem, jogo.preco)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                
        })
    } catch (erro) {
        console.error("Erro ao carregar discos", erro)
        alert("Não fo possivel conectar ao servidor")

    }

}

form.addEventListener("submit", async (evento) => {
    evento.preventDefault()

    const novoDisco = {
        album: document.getElementById("album").value.trim(),
        artista: document.getElementById("artista").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    }
    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoDisco)
        })

        if (resposta.ok) {
            form.reset()
            modal.close()
            carregarDiscos()
        } else {
            alert("Erro ao salvar discos. Verifique BD")
        }
    } catch {
        console.error("Erro na requisição:")
        alert("Erro de conexão com o servidor")
    }

})

function criarCard(titulo, plataforma, desenvolvedora, imagem, preco){
    mensagemVazia.hidden = true;
    const card = document.createElement("article")
    card.classList.add("card-disco")
    const capa = document.createElement("div")
    capa.classList.add("capa")
    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    capa.appendChild(imagemCapa)
    const info = document.createElement("div")
    info.classList.add("info-disco")
    const nomeJogo = document.createElement("h3")
    nomeJogo.textContent = titulo
    const nomePlataforma = document.createElement("p")
    nomePlataforma.textContent = "Plataforma: " + plataforma
    const nomeDesenvolvedora = document.createElement("p")
    nomeDesenvolvedora.textContent = "Desenvolvedora: " + desenvolvedora
    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent = preco.toLocaleString("pt-BR", {style:"currency", currency:"BRL"})
    info.append(nomeJogo, nomePlataforma,nomeDesenvolvedora,valor)
    card.append(capa,info)
    lista.appendChild(card)
}
carregarJogos()