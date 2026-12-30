const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
function translate(en) {
  document.documentElement.lang = en ? 'en' : 'es';
  language.textContent = en ? 'SPN' : 'ENG';
  language.ariaLabel = en ? 'Español' : 'English';
  theme.ariaLabel = en ? 'Switch theme' : 'Cambiar tema';
  const heading = en ? 'Page not found' : 'Página no encontrada';
  document.title = '404 · ' + heading + ' | EBCODE';
  document.querySelector('h1').textContent = heading;
  document.querySelector('p').textContent = en
    ? 'The link may have changed or the page no longer exists.'
    : 'El enlace puede haber cambiado o la página ya no existe.';
  document.querySelector('section a').textContent = en
    ? '← Back to portfolio' : '← Volver al portafolio';
}
language.onclick = () => translate(document.documentElement.lang === 'es');
theme.onclick = () => {
  theme.textContent = document.body.classList.toggle('dark') ? '☀' : '☾';
};
translate(navigator.language.startsWith('en'));
