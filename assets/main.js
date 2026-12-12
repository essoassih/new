// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('menu');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Année du pied de page
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Formulaire de contact : ouvre la messagerie avec la demande pré-remplie (aucun serveur nécessaire)
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = `Demande de devis : ${d.get('service')}`;
    const body = [
      `Nom / société : ${d.get('nom')}`,
      `Email : ${d.get('email')}`,
      `Téléphone : ${d.get('telephone') || '-'}`,
      `Besoin : ${d.get('service')}`,
      '',
      d.get('message'),
    ].join('\n');
    window.location.href =
      `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
