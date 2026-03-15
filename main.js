// =============================================
// main.js - JavaScript do Portfólio
// Cícero Bomfim do Nascimento
// Disciplina: Fundamentos da Programação Web
// UNINTER - 2025
// =============================================


// =============================================
// 1. MENU HAMBURGUER (para celular)
// Mostra e esconde o menu ao clicar no botão ☰
// =============================================

// Função chamada pelo botão do menu no HTML
function abrirMenu() {
  // Pega o elemento da lista do menu
  var listaMenu = document.querySelector('#menu ul');

  // Se o menu está fechado, abre. Se está aberto, fecha.
  if (listaMenu.classList.contains('aberto')) {
    listaMenu.classList.remove('aberto');
  } else {
    listaMenu.classList.add('aberto');
  }
}


// =============================================
// 2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// Só executa se o formulário existir na página
// =============================================

// Verifica se o formulário existe (só está na página contato.html)
var formulario = document.getElementById('formContato');

if (formulario) {

  // Evento de envio do formulário
  formulario.addEventListener('submit', function(evento) {

    // Impede o formulário de recarregar a página
    evento.preventDefault();

    // Pega os valores dos campos
    var nome     = document.getElementById('nome').value;
    var email    = document.getElementById('email').value;
    var mensagem = document.getElementById('mensagem').value;

    // Pega os parágrafos de erro
    var erroNome     = document.getElementById('erroNome');
    var erroEmail    = document.getElementById('erroEmail');
    var erroMensagem = document.getElementById('erroMensagem');

    // Variável para controlar se o formulário está correto
    var formularioValido = true;

    // --- Limpa os erros anteriores antes de validar ---
    erroNome.textContent     = '';
    erroEmail.textContent    = '';
    erroMensagem.textContent = '';

    document.getElementById('nome').classList.remove('erro-campo');
    document.getElementById('email').classList.remove('erro-campo');
    document.getElementById('mensagem').classList.remove('erro-campo');


    // --- Validação do campo Nome ---
    // Remove espaços extras antes de verificar
    if (nome.trim() === '') {
      erroNome.textContent = 'Por favor, preencha o seu nome.';
      document.getElementById('nome').classList.add('erro-campo');
      formularioValido = false;
    }


    // --- Validação do campo E-mail ---
    if (email.trim() === '') {
      erroEmail.textContent = 'Por favor, preencha o seu e-mail.';
      document.getElementById('email').classList.add('erro-campo');
      formularioValido = false;

    } else {
      // Verifica se o e-mail tem @ e ponto (formato básico)
      // A expressão regular abaixo testa se o formato é: texto@texto.texto
      var formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!formatoEmail.test(email)) {
        erroEmail.textContent = 'E-mail inválido. Ex: nome@email.com';
        document.getElementById('email').classList.add('erro-campo');
        formularioValido = false;
      }
    }


    // --- Validação do campo Mensagem ---
    if (mensagem.trim() === '') {
      erroMensagem.textContent = 'Por favor, escreva uma mensagem.';
      document.getElementById('mensagem').classList.add('erro-campo');
      formularioValido = false;
    }


    // --- Se tudo estiver correto, simula o envio ---
    if (formularioValido) {

      // Limpa os campos do formulário
      document.getElementById('nome').value     = '';
      document.getElementById('email').value    = '';
      document.getElementById('mensagem').value = '';

      // Esconde o formulário
      formulario.style.display = 'none';

      // Exibe a mensagem de sucesso
      document.getElementById('msgSucesso').style.display = 'block';
    }

  }); // fim do evento submit

} // fim do if (formulario)
