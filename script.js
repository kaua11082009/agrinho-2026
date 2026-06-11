let sementes = 0;

function plantar() {
  const button = document.querySelector('button');
  const jardim = document.getElementById('jardim');
  
  // Animação no botão
  button.classList.add('planting');
  setTimeout(() => {
    button.classList.remove('planting');
  }, 600);

  sementes++;
  jardim.innerHTML += ' 🌱';
  
  if (sementes % 6 === 0) {
    jardim.innerHTML += '<br><strong>🌿 Que lindo! Seu jardim está florescendo com Sementes do Bem! 🌻</strong>';
  }
}