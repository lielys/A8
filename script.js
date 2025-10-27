const numeros = [1,2,3,4,5,6,7,8,9,10];
const maioresQue5 = numeros.filter(n => n > 5);
const aoQuadrado = numeros.map(n => n ** 2);
const soma = numeros.reduce((acc, n) => acc + n, 0);
console.log(maioresQue5, aoQuadrado, soma);

const paragrafos = document.querySelectorAll('.texto');
paragrafos.forEach(p => console.log(p.textContent));

const titulo = document.querySelector('h1');
titulo.textContent = 'Bem-vindo ao JavaScript';
titulo.style.color = 'red'; 

const botaoAdicionar = document.getElementById('adicionar');
const lista = document.getElementById('lista');

botaoAdicionar.addEventListener('click', () => {
  const item = document.createElement('li');
  item.textContent = 'Novo item';
  lista.appendChild(item);
});

window.addEventListener('load', () => {
  console.log('Página carregada com sucesso!');
});

const botaoClique = document.getElementById('clique');
botaoClique.addEventListener('click', () => {
  alert('Você clicou no botão!');
});

const campoTexto = document.getElementById('campoTexto');
campoTexto.addEventListener('keydown', () => console.log('Tecla pressionada'));
campoTexto.addEventListener('keyup', () => console.log('Tecla liberada'));

const formulario = document.getElementById('formulario');
formulario.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value;
  alert('Olá, ${nome}!');
});