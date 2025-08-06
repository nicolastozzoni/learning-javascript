// const inputTarefa = document.getElementById("inputTarefa")
// const btnAddTarefa = document.getElementById("addTarefa")
// let listaTarefa = document.getElementById("listaTarefas")


// Aguarda o DOM (Document Object Model) ser completamente carregado antes de executar o código
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona os elementos HTML do formulário
    const form = document.querySelector('form');
    const inputTarefa = document.getElementById('inputTarefa');
    const listaTarefas = document.getElementById('listaTarefas');

    // Adiciona um "ouvinte de evento" para o envio do formulário
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        const textoTarefa = inputTarefa.value.trim(); // Obtém o valor do input, removendo espaços em branco

        // Verifica se a tarefa não está vazia
        if (textoTarefa !== '') {
            adicionarTarefa(textoTarefa); // Chama a função para adicionar a tarefa
            inputTarefa.value = ''; // Limpa o campo de input
        }
    });

    // Função para adicionar uma nova tarefa à lista
    function adicionarTarefa(texto) {
        // Cria um novo item de lista (<li>)
        const itemLista = document.createElement('li');

        // Cria o texto da tarefa (<span>)
        const spanTarefa = document.createElement('span');
        spanTarefa.textContent = texto;

        // Adiciona um "ouvinte de evento" para marcar a tarefa como concluída
        spanTarefa.addEventListener('click', () => {
            spanTarefa.classList.toggle('concluida'); // Adiciona/remove a classe 'concluida'
        });

        // Cria o botão de exclusão (delete)
        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = 'Remover';

        // Adiciona um "ouvinte de evento" para remover a tarefa
        botaoExcluir.addEventListener('click', () => {
            listaTarefas.removeChild(itemLista); // Remove o item da lista
        });

        // Adiciona o texto e o botão ao item da lista
        itemLista.appendChild(spanTarefa);
        itemLista.appendChild(botaoExcluir);

        // Adiciona o item da lista à lista de tarefas
        listaTarefas.appendChild(itemLista);
    }
});