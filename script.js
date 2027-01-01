const noButton = document.querySelector('#no-button');
const yesButton = document.querySelector('#yes-button');
const note = document.querySelector('#tiny-note');
const gate = document.querySelector('#language-gate');
const languageSwitch = document.querySelector('#language-switch');
const invitation = document.querySelector('.invite-card');
const loveDialog = document.querySelector('#love-dialog');
const openLoveDialog = document.querySelector('#love-list-open');
const closeLoveDialog = document.querySelector('#love-list-close');
const safeDistance = 190;
const pointerTriggerDistance = 75;
const screenPadding = 22;

const translations = {
  en: {
    code: 'EN', pageTitle: 'A little question for my future 💗', gateKicker: 'A LITTLE NOTE FOR YOU', gateTitle: 'Choose your language', gateIntro: 'Pick the language that feels like home 💗', gateFootnote: 'You can change it anytime ✨', loveListButton: 'Tap here to get the answer of your tiktok', loveListTitle: 'Things I love about you ❤️', loveListClose: 'Close the love list',
    topline: 'AN INVITATION, JUST FOR YOU', eyebrow: 'TO MY FUTURE ✉', headline: 'My future, will you<br class="desktop-break" /> come with me?',
    question: 'Are you still up for the <strong>Harry Potter café shop</strong> and the <strong>zoo</strong> with me?', planAria: 'Our plan', planLabel: 'OUR LITTLE DATE', date: 'Wednesday, January 6 <span class="plan-dot">·</span> 3:00 PM',
    choosePrompt: 'Pick your answer, future 💌', choiceAria: 'Choose your answer', yes: 'Yes!', no: 'No', noAria: 'No (catch me if you can!)', initialNote: 'P.S. There may be butterflies, raspberries & Hello Kitty-level cuteness ✨', madeWithLove: 'made with a little love', footer: 'A tiny adventure with my favourite person',
    dodges: ['Nice try, future, that little button has places to be! 🦋', 'Nope is feeling shy today. The yes button is right there 💗', 'Even the butterflies know this is going to be fun ✨', 'That raspberry-powered button is too quick for you! 🍓'],
    yayHeadline: 'Yay! It’s a date,<br />my future!', yayQuestion: 'I can’t wait for a magical café, the zoo, and an afternoon with you 💗', dateLabel: 'IT’S A DATE!', yayNote: 'You just made this raspberry-powered heart very happy ✨', yayButton: 'Can’t wait!'
  },
  ro: {
    code: 'RO', pageTitle: 'O întrebare pentru viitorul meu 💗', gateKicker: 'UN MIC BILEȚEL PENTRU TINE', gateTitle: 'Alege limba', gateIntro: 'Alege limba care îți face inima să zâmbească 💗', gateFootnote: 'O poți schimba oricând ✨', loveListButton: 'Apasă aici pentru răspunsul de pe TikTok', loveListTitle: 'Lucrurile pe care le iubesc la tine ❤️', loveListClose: 'Închide lista',
    topline: 'O INVITAȚIE, DOAR PENTRU TINE', eyebrow: 'PENTRU VIITORUL MEU ✉', headline: 'Viitorul meu, vrei<br class="desktop-break" /> să vii cu mine?',
    question: 'Mai vrei să mergem împreună la <strong>cafeneaua Harry Potter</strong> și la <strong>grădina zoologică</strong>?', planAria: 'Planul nostru', planLabel: 'MICA NOASTRĂ ÎNTÂLNIRE', date: 'Miercuri, 6 ianuarie <span class="plan-dot">·</span> 15:00',
    choosePrompt: 'Alege răspunsul, viitorul meu 💌', choiceAria: 'Alege răspunsul', yes: 'Da!', no: 'Nu', noAria: 'Nu (prinde-mă dacă poți!)', initialNote: 'P.S. S-ar putea să apară fluturi, zmeură și multă drăgălășenie Hello Kitty ✨', madeWithLove: 'făcut cu puțină dragoste', footer: 'O mică aventură cu persoana mea preferată',
    dodges: ['Aproape, viitorul meu, butonul ăsta are treabă! 🦋', 'Butonului „nu” îi este rușine azi. „Da” e chiar acolo 💗', 'Până și fluturii știu că va fi minunat ✨', 'Butonul cu energie de zmeură e prea rapid! 🍓'],
    yayHeadline: 'Yeeey! Avem întâlnire,<br />viitorul meu!', yayQuestion: 'Abia aștept cafeneaua magică, grădina zoologică și o după-amiază cu tine 💗', dateLabel: 'AVEM ÎNTÂLNIRE!', yayNote: 'Tocmai ai făcut această inimă cu aromă de zmeură foarte fericită ✨', yayButton: 'Abia aștept!'
  },
  bg: {
    code: 'BG', pageTitle: 'Един въпрос за моето бъдеще 💗', gateKicker: 'МАЛКА БЕЛЕЖКА ЗА ТЕБ', gateTitle: 'Избери език', gateIntro: 'Избери езика, който ти е най-близък 💗', gateFootnote: 'Можеш да го смениш по всяко време ✨', loveListButton: 'Натисни тук за отговора от TikTok', loveListTitle: 'Нещата, които обичам в теб ❤️', loveListClose: 'Затвори списъка',
    topline: 'ПОКАНА, САМО ЗА ТЕБ', eyebrow: 'ЗА МОЕТО БЪДЕЩЕ ✉', headline: 'Бъдеще мое, ще<br class="desktop-break" /> дойдеш ли с мен?',
    question: 'Още ли искаш да отидем заедно в <strong>кафенето на Хари Потър</strong> и в <strong>зоопарка</strong>?', planAria: 'Нашият план', planLabel: 'НАШАТА МАЛКА СРЕЩА', date: 'Сряда, 6 януари <span class="plan-dot">·</span> 15:00 ч.',
    choosePrompt: 'Избери отговора си, мое бъдеще 💌', choiceAria: 'Избери отговор', yes: 'Да!', no: 'Не', noAria: 'Не (хвани ме, ако можеш!)', initialNote: 'P.S. Може да има пеперуди, малини и много сладост като Hello Kitty ✨', madeWithLove: 'направено с мъничко любов', footer: 'Малко приключение с любимия ми човек',
    dodges: ['Ха, почти, бъдеще мое, това копче има работа! 🦋', 'Днес на „не“ му е срамежливо. „Да“ е ей там 💗', 'Дори пеперудите знаят, че ще бъде чудесно ✨', 'Това копче с малинова енергия е прекалено бързо! 🍓'],
    yayHeadline: 'Ура! Имаме среща,<br />бъдеще мое!', yayQuestion: 'Нямам търпение за магическото кафене, зоопарка и един следобед с теб 💗', dateLabel: 'ИМАМЕ СРЕЩА!', yayNote: 'Току-що направи това малиново сърце много щастливо ✨', yayButton: 'Нямам търпение!'
  }
};

let messageIndex = 0;
let lastPointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let currentLanguage = '';
let accepted = false;
let pointerReady = false;

function applyLanguage(language) {
  const text = translations[language];
  if (!text) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = text.pageTitle;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (text[key]) element.innerHTML = text[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    const key = element.dataset.i18nAria;
    if (text[key]) element.setAttribute('aria-label', text[key]);
  });
  document.querySelector('.language-options').setAttribute('aria-label', text.gateTitle);
  languageSwitch.querySelector('span').textContent = text.code;
  languageSwitch.setAttribute('aria-label', text.gateTitle);
  yesButton.innerHTML = `${accepted ? text.yayButton : text.yes} <span aria-hidden="true">♡</span>`;
  noButton.innerHTML = `${text.no} <span aria-hidden="true">↗</span>`;
  if (accepted) {
    document.querySelector('h1[data-i18n="headline"]').innerHTML = text.yayHeadline;
    document.querySelector('.question').textContent = text.yayQuestion;
    document.querySelector('.plan-label').textContent = text.dateLabel;
    note.textContent = text.yayNote;
    noButton.hidden = true;
  } else {
    note.textContent = text.initialNote;
    noButton.hidden = false;
  }
}

function chooseLanguage(language) {
  applyLanguage(language);
  resetNoButton();
  pointerReady = false;
  localStorage.setItem('invitation-language', language);
  gate.hidden = true;
  invitation.inert = false;
  noButton.inert = false;
  document.body.classList.remove('language-pending');
  yesButton.focus({ preventScroll: true });
}

function resetNoButton() {
  document.querySelector('#choice-stage').append(noButton);
  noButton.classList.remove('is-dodging');
  noButton.style.left = '';
  noButton.style.top = '';
  noButton.style.transform = '';
}

document.body.classList.add('language-pending');
const savedLanguage = localStorage.getItem('invitation-language');
if (savedLanguage && translations[savedLanguage]) {
  applyLanguage(savedLanguage);
  gate.hidden = true;
  invitation.inert = false;
  document.body.classList.remove('language-pending');
} else {
  gate.hidden = false;
  invitation.inert = true;
  noButton.inert = true;
  applyLanguage('en');
}
document.querySelectorAll('.language-option').forEach((button) => {
  button.addEventListener('click', () => chooseLanguage(button.dataset.language));
});
languageSwitch.addEventListener('click', () => {
  resetNoButton();
  gate.hidden = false;
  invitation.inert = true;
  noButton.inert = true;
  document.body.classList.add('language-pending');
  document.querySelector(`.language-option[data-language="${currentLanguage}"]`).focus({ preventScroll: true });
});

openLoveDialog.addEventListener('click', () => loveDialog.showModal());
closeLoveDialog.addEventListener('click', () => loveDialog.close());
loveDialog.addEventListener('click', (event) => {
  if (event.target === loveDialog) loveDialog.close();
});

function distanceFromButton(x, y, left, top, width, height) {
  const dx = Math.max(left - x, 0, x - (left + width));
  const dy = Math.max(top - y, 0, y - (top + height));
  return Math.hypot(dx, dy);
}

function dodgeNoButton(pointer = lastPointer) {
  if (!gate.hidden || invitation.inert || noButton.hidden || noButton.inert) return;

  const current = noButton.getBoundingClientRect();
  if (!noButton.classList.contains('is-dodging')) {
    document.body.insertBefore(noButton, document.querySelector('.footer-note'));
  }

  const buttonWidth = noButton.offsetWidth;
  const buttonHeight = noButton.offsetHeight;
  const minX = Math.min(screenPadding, Math.max(0, window.innerWidth - buttonWidth));
  const maxX = Math.max(minX, window.innerWidth - buttonWidth - screenPadding);
  const minY = Math.min(screenPadding, Math.max(0, window.innerHeight - buttonHeight));
  const maxY = Math.max(minY, window.innerHeight - buttonHeight - screenPadding);
  const protectedBounds = [
    yesButton.getBoundingClientRect(),
    openLoveDialog.getBoundingClientRect(),
    languageSwitch.getBoundingClientRect(),
  ];
  let destinations = [];
  let safestDestination = null;

  // Sample the whole viewport and reject any landing spot within the pointer's safety zone.
  for (let attempt = 0; attempt < 180; attempt += 1) {
    const left = minX + Math.random() * (maxX - minX);
    const top = minY + Math.random() * (maxY - minY);
    const distance = distanceFromButton(pointer.x, pointer.y, left, top, buttonWidth, buttonHeight);
    const hop = Math.hypot(left - current.left, top - current.top);
    const overlapsProtected = protectedBounds.some((bounds) => (
      left < bounds.right && left + buttonWidth > bounds.left
      && top < bounds.bottom && top + buttonHeight > bounds.top
    ));

    if (overlapsProtected) continue;
    if (!safestDestination || distance > safestDestination.distance) safestDestination = { left, top, distance };
    if (distance >= safeDistance && hop >= 150) destinations.push({ left, top });
  }

  const destination = destinations.length
    ? destinations[Math.floor(Math.random() * destinations.length)]
    : safestDestination || { left: minX, top: minY };

  noButton.classList.add('is-dodging');
  noButton.style.left = `${destination.left}px`;
  noButton.style.top = `${destination.top}px`;
  noButton.style.transform = `rotate(${Math.random() > 0.5 ? 7 : -7}deg)`;
  note.textContent = translations[currentLanguage].dodges[messageIndex % translations[currentLanguage].dodges.length];
  messageIndex += 1;
}

// Dodge as the pointer approaches from anywhere, not just when it reaches the button.
document.addEventListener('pointermove', (event) => {
  if (!gate.hidden || invitation.inert || noButton.hidden) return;
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  pointerReady = true;
  lastPointer = { x: event.clientX, y: event.clientY };
  const bounds = noButton.getBoundingClientRect();
  if (distanceFromButton(lastPointer.x, lastPointer.y, bounds.left, bounds.top, bounds.width, bounds.height) <= pointerTriggerDistance) {
    dodgeNoButton(lastPointer);
  }
});

noButton.addEventListener('pointerenter', (event) => {
  if (!pointerReady) return;
  lastPointer = { x: event.clientX, y: event.clientY };
  dodgeNoButton(lastPointer);
});
noButton.addEventListener('pointerdown', (event) => {
  event.preventDefault();
  lastPointer = { x: event.clientX, y: event.clientY };
  dodgeNoButton(lastPointer);
});
noButton.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  dodgeNoButton(lastPointer);
});
noButton.addEventListener('click', (event) => {
  event.preventDefault();
  dodgeNoButton(lastPointer);
});

yesButton.addEventListener('click', () => {
  accepted = true;
  const text = translations[currentLanguage];
  document.querySelector('h1[data-i18n="headline"]').innerHTML = text.yayHeadline;
  document.querySelector('.question').textContent = text.yayQuestion;
  document.querySelector('.plan-label').textContent = text.dateLabel;
  note.textContent = text.yayNote;
  yesButton.innerHTML = `${text.yayButton} <span aria-hidden="true">♡</span>`;
  noButton.hidden = true;
});

window.addEventListener('resize', () => {
  if (!noButton.classList.contains('is-dodging')) return;
  const maxX = Math.max(screenPadding, window.innerWidth - noButton.offsetWidth - screenPadding);
  const maxY = Math.max(screenPadding, window.innerHeight - noButton.offsetHeight - screenPadding);
  noButton.style.left = `${Math.min(parseFloat(noButton.style.left) || screenPadding, maxX)}px`;
  noButton.style.top = `${Math.min(parseFloat(noButton.style.top) || screenPadding, maxY)}px`;
});
