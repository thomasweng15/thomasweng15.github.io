document.querySelectorAll('.pubdesc').forEach((publication) => {
  const buttons = publication.querySelectorAll('.pub-toggle');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const opening = button.getAttribute('aria-expanded') !== 'true';
      buttons.forEach((control) => {
        const expanded = opening && control === button;
        control.setAttribute('aria-expanded', String(expanded));
        document.getElementById(control.getAttribute('aria-controls')).hidden = !expanded;
      });
    });
  });
});
