let speed = 30;

let content = document.getElementById('dialogue-content');
let arrow = document.getElementById('next-indicator');

let pages = content.textContent.trim().split('\n\n');
let i = 0;
let j = 0;
let typing = true;
let timer;

function typeWriter() {
  let currentPage = pages[i];

  if (j < currentPage.length) {
    content.textContent = currentPage.substring(0, j + 1);
    j++;
    timer = setTimeout(typeWriter, speed);
  } else {
    finishPage();
  }
}

function finishPage() {
  clearTimeout(timer);
  typing = false;
  content.textContent = pages[i];

  if (i === pages.length - 1) {
    document.body.classList.remove('typing');
    document.body.classList.remove('more');
  } else {
    document.body.classList.add('more');
  }
}

function goForward() {
  if (typing) {
    finishPage();
  } else if (i < pages.length - 1) {
    i++;
    j = 0;
    typing = true;
    document.body.classList.remove('more');
    content.textContent = '';
    typeWriter();
  } else if (arrow) {
    window.location.href = arrow.href;
  }
}

document.addEventListener('click', function (event) {
  if (event.target.tagName === 'A') {
    if (event.target === arrow && (typing || i < pages.length - 1)) {
      event.preventDefault();
      goForward();
    }
    return;
  }
  goForward();
});

document.addEventListener('keydown', function (event) {
  if (event.key === ' ' || event.key === 'Enter') {
    if (document.activeElement.tagName === 'A' && !typing) {
      return;
    }
    event.preventDefault();
    goForward();
  }
});

document.body.classList.add('typing');
content.textContent = '';
typeWriter();