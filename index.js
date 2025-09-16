import { criarItemNaLista } from "./scripts/criarItemNaLista.js";
import { verificarListaVazia } from "./scripts/verificarListaVazia.js";
const listaDeCompras = document.getElementById("lista-de-compras");
const botaoAdicionar = document.getElementById("adicionar-item");


botaoAdicionar.addEventListener("click", (evento) => {
    evento.preventDefault();
    const itenDaLista=criarItemNaLista();
    listaDeCompras.appendChild(itenDaLista);
    verificarListaVazia(listaDeCompras)
})

verificarListaVazia(listaDeCompras);