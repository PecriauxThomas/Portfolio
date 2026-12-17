// Page Contacts : vérification du message avant l'envoi
const formulaire = document.querySelector('form');
const retour = document.querySelector('#retour');

formulaire.addEventListener('submit', function (event) {
  event.preventDefault(); // pas de serveur pour l'instant : on bloque l'envoi
  const message = document.querySelector('#message').value;

  if (message.length < 10) {
    retour.textContent = 'Message trop court (10 caractères minimum).';
    retour.style.color = 'crimson';
  } else {
    retour.textContent = 'Merci pour votre message !';
    retour.style.color = 'green';
  }
});
