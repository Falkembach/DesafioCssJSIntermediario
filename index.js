const form = document.querySelector('form');
const campos = document.querySelectorAll('.campo');

form.addEventListener('submit', function(e) {
  e.preventDefault(); 

  campos.forEach(function(campo) {
    const input = campo.querySelector('input');
    const erro = campo.querySelector('.erro'); 

    if (input.value === '') {
      input.classList.add('red');
      erro.style.display = 'block';
    } else {
      input.classList.add('green');
      erro.style.display = 'none';
    }
  });
});

// pedi ajuda a ia,  por isso o e.prenventDefault, pq meu codigo n salvava, ficava atualizando e sumia tudo dps do submit. A primieira ideia era colocar um classList.add para a classe .erro, porem n tava dando certo e a ia me indicou esse erro.style.disaplay q funcionou.