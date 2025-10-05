document.getElementById('escolher').addEventListener('click', function () {
  const entrada = prompt(
    "Digite o número do seu gênero de livro preferido:\n\n" +
    "1 - Ficção\n" +
    "2 - Fantasia\n" +
    "3 - Mistério\n" +
    "4 - Romance\n" +
    "5 - Não Ficção\n" +
    "6 - Biografia"
  );

  const saida = document.getElementById('resultado');

  if (entrada === null) {
    saida.textContent = "Nenhuma opção selecionada.";
    return;
  }

  const opcao = Number(entrada.trim());
  let genero;

  switch (opcao) {
    case 1: genero = "Ficção"; break;
    case 2: genero = "Fantasia"; break;
    case 3: genero = "Mistério"; break;
    case 4: genero = "Romance"; break;
    case 5: genero = "Não Ficção"; break;
    case 6: genero = "Biografia"; break;
    default:
      saida.textContent = "Opção inválida. Por favor, escolha um número entre 1 e 6.";
      return;
  }

  saida.textContent = `Seu gênero de livro preferido é: ${genero}.`;
});
