"use strict";

// Declarando variáveis dos 4 tipos
const nome = "Camiseta Azul"; // String
const codigo = 12345; // int 
const preco = 49.9; // float
const disponivel = true; // boolean

// Criando objeto produto e exibindo no DOM
const produto = { nome, codigo, preco, disponivel };

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

const container = document.getElementById('produto');
container.innerHTML = `
  <p><strong>Nome:</strong> ${produto.nome}</p>
  <p><strong>Código:</strong> ${produto.codigo}</p>
  <p><strong>Preço:</strong> ${formatarPreco(produto.preco)}</p>
  <p><strong>Disponível:</strong> ${produto.disponivel ? 'Sim' : 'Não'}</p>
`;

// Também log no console
console.log('Produto:', produto);
