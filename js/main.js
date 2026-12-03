/**
 * Digital Gardens Logbook - Interatividade e Comportamentos
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Switch de Privacidade (Tela Nova Anotação)
  const privacySwitch = document.getElementById('privacySwitch');
  const privacyLabel = document.getElementById('privacyLabel');

  if (privacySwitch && privacyLabel) {
    privacySwitch.addEventListener('change', (e) => {
      if (e.target.checked) {
        privacyLabel.textContent = 'Pública';
        privacyLabel.classList.remove('text-muted');
        privacyLabel.classList.add('text-forest', 'fw-semibold');
      } else {
        privacyLabel.textContent = 'Privada';
        privacyLabel.classList.remove('text-forest', 'fw-semibold');
        privacyLabel.classList.add('text-muted');
      }
    });
  }

  // 2. Validação nativa de formulários com Bootstrap
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      'submit',
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        }
        form.classList.add('was-validated');
      },
      false
    );
  });

  // 3. Alternar ícones de favoritos nos cards (Área de Convivência)
  const bookmarkButtons = document.querySelectorAll('.btn-bookmark');
  bookmarkButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-bookmark');
        icon.classList.toggle('bi-bookmark-fill');
        icon.classList.toggle('text-forest');
      }
    });
  });
});
