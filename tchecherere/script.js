const inputs = document.querySelectorAll('.quadrados input');

//pra veriificar cada input
inputs.forEach((input, index) => {
  input.addEventListener('input', () => {
    if (input.value.length === 1 && index < inputs.length - 1) {
      inputs[index + 1].focus(); // pula pro próximo input
    }
  });

  // permite voltar com backspace
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && index > 0) {
      inputs[index - 1].focus(); // volta pro anterior
    }
  });
});
