function bindChoices(selector, select) {
  const buttons = document.querySelectorAll(selector + ' button');
  function activate(index) {
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    select(index, buttons);
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => activate(i)));
  activate(0);
  return activate;
}
bindChoices('#surface', index => {
  document.querySelector('#surface').dataset.mode = index;
});
const moveFolder = bindChoices('#screens', (index, buttons) => {
  buttons.forEach((button, i) => {
    const folder = button.querySelector('span');
    folder.textContent = i === index ? '📁' : '';
    folder.draggable = i === index;
  });
  document.querySelector('#status b').textContent = ['macOS','Windows'][index];
});
let dragging = false;
document.querySelectorAll('#screens button').forEach((screen, index) => {
  screen.addEventListener('dragstart', event => {
    dragging = true;
    event.dataTransfer.setData('text/plain', '📁');
    event.dataTransfer.effectAllowed = 'move';
  });
  screen.addEventListener('dragover', event => {
    if (!dragging || screen.getAttribute('aria-pressed') === 'true') return;
    event.preventDefault();
    screen.classList.add('target');
  });
  screen.addEventListener('dragleave', () => screen.classList.remove('target'));
  screen.addEventListener('drop', event => {
    event.preventDefault();
    if (dragging) moveFolder(index);
    screen.classList.remove('target');
    dragging = false;
  });
  screen.addEventListener('dragend', () => {
    dragging = false;
    document.querySelectorAll('#screens .target').forEach(el => el.classList.remove('target'));
  });
});
function showPanel(selector, index) {
  document.querySelectorAll(selector + ' p').forEach((p, i) => p.hidden = i !== index);
}
bindChoices('#controls', i => showPanel('#action', i));
bindChoices('#colors', i => {
  document.querySelector('#surface img').src = i ? 'grey.webp' : 'graphite.webp';
});
bindChoices('#views', i => {
  document.querySelector('#stage img').src = ['graphite.webp','side.webp','hero.webp'][i];
  document.querySelector('#pins').hidden = i !== 0;
  showPanel('#caption', i ? i + 2 : [...document.querySelectorAll('#pins button')].findIndex(button => button.getAttribute('aria-pressed') === 'true'));
  document.querySelector('#gallery p').style.visibility = i ? 'hidden' : 'visible';
});
bindChoices('#pins', i => showPanel('#caption', i));

const language = document.querySelector('#lang');
const labels = document.querySelectorAll('[data-uk]');
labels.forEach(label => label.dataset.ru = label.textContent);
function translate() {
  const lang = language.value;
  document.documentElement.lang = lang;
  labels.forEach(label => label.textContent = label.dataset[lang]);
  document.title = 'Logitech MX Master 3 — ' + {
    ru:'интерактивный обзор',uk:'інтерактивний огляд',en:'interactive review'
  }[lang];
  document.querySelectorAll('#pins button').forEach((button,i) => {
    button.setAttribute('aria-label', document.querySelectorAll('#caption b')[i].textContent);
  });
  try { localStorage.setItem('mx-language',lang); } catch {}
}
try {
  const saved = localStorage.getItem('mx-language');
  if (['ru','uk','en'].includes(saved)) language.value = saved;
} catch {}
language.addEventListener('change',translate);
translate();

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate([{opacity:0.5,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('section:not(#intro)>div').forEach(el => observer.observe(el));
  document.querySelector('#screens').addEventListener('click', () => {
    document.querySelector('#screens [draggable=true]').animate([{transform:'translateY(-12px)',opacity:0},{transform:'none',opacity:1}],300);
  });
}
