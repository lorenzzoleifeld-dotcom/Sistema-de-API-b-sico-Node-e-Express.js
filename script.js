const botao = document.querySelector(".btn");
const lista = document.querySelector(".lista");

let carregado = false
let carregando = false
botao.textContent = "Procurar personagens"

botao.addEventListener("click", async () => {
    if (!lista) {
        console.log("O elemento .lista não foi encontrado")
        return;
    }
    if(carregado) {
        lista.classList.toggle("esconder")
    
    if(lista.classList.contains("esconder")) {
    botao.textContent = "Procurar personagens"
    } else {
        botao.textContent = "Esconder personagens"
    }

    return;
}
    if (carregando) return;
    
    carregando = true

    lista.textContent = "Carregando..."

    try {
    const res = await fetch("http://localhost:3000/personages")
    if(!res.ok) {
        throw new Error("Falha na requisição")

    }
    const data = await res.json()
    
    const passados = data.filter(a => a.anime == "DB");
    const carregados = passados.map(a => {
         return `${a.nome.toUpperCase()} - ${a.anime.toUpperCase()}`
    })

    lista.innerHTML = ""

    carregados.forEach(t => {
        const novoItem = document.createElement("li")
        novoItem.textContent = t;
        lista.appendChild(novoItem)
    })

    carregado = true
    botao.textContent = "Esconder personagens"


    } catch (err) {
        console.log(err)
        botao.textContent = "Procurar personagens"
        lista.textContent = "Falha ao carregar dados"
    } finally {
        carregando = false
    }

})