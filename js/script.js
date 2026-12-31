import { AmbientAudio } from './ambientAudio.js?v=20261231-audio1';

const root = document.documentElement;
const themeButtons = Array.prototype.slice.call(document.querySelectorAll('[data-theme]'));
const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
const storedTheme = 'auto';

function applyTheme(theme) {
    let resolvedTheme = theme;
    if (theme === 'auto') {
        resolvedTheme = mediaQuery.matches ? 'dark' : 'light';
    }
    root.setAttribute('data-bs-theme', resolvedTheme);
    const themeIcon = document.querySelector('.theme-menu-icon');
    if (themeIcon) {
        themeIcon.className = 'theme-menu-icon fa-solid ' +
            (theme === 'light' ? 'fa-sun' : theme === 'dark' ? 'fa-moon' : 'fa-circle-half-stroke');
    }
    themeButtons.forEach(function (button) {
        const isActive = button.getAttribute('data-theme') === theme;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
}

themeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        const theme = button.getAttribute('data-theme');
        localStorage.setItem('portfolio-theme', theme);
        applyTheme(theme);
        const themeControl = document.querySelector('.theme-control');
        const themeToggle = document.querySelector('.theme-menu-toggle');
        if (themeControl) {
            themeControl.classList.remove('open');
        }
        if (themeToggle) {
            themeToggle.setAttribute('aria-expanded', 'false');
        }
    });
});

const themeControl = document.querySelector('.theme-control');
const themeToggle = document.querySelector('.theme-menu-toggle');

if (themeToggle && themeControl) {
    themeToggle.addEventListener('click', function () {
        const isOpen = themeControl.classList.toggle('open');
        themeToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (event) {
        if (!themeControl.contains(event.target)) {
            themeControl.classList.remove('open');
            themeToggle.setAttribute('aria-expanded', 'false');
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            themeControl.classList.remove('open');
            themeToggle.setAttribute('aria-expanded', 'false');
            themeToggle.focus();
        }
    });
}

mediaQuery.addEventListener('change', function () {
    if ((localStorage.getItem('portfolio-theme') || 'auto') === 'auto') {
        applyTheme('auto');
    }
});

applyTheme(storedTheme);

const goTopButton = document.querySelector('#btnGoTop');

function updateScrollElements() {
    if (goTopButton) {
        goTopButton.classList.toggle('visible', window.scrollY > 320);
    }
    const sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    let currentId = 'home';
    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 180) {
            currentId = section.id;
        }
    });
    Array.prototype.slice.call(document.querySelectorAll('.navbar a[href^="#"]')).forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
}

window.addEventListener('scroll', updateScrollElements, { passive: true });
updateScrollElements();

if (goTopButton) {
    goTopButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

const drawer = document.querySelector('#navbarDrawer');
const drawerToggle = document.querySelector('[data-bs-toggle="drawer"]');
const drawerClose = document.querySelector('[data-bs-dismiss="drawer"]');

if (drawerToggle) {
    drawerToggle.addEventListener('click', function () {
        if (drawer && !drawer.open) {
            drawer.showModal();
            drawerToggle.setAttribute('aria-expanded', 'true');
        }
    });
}

if (drawerClose) {
    drawerClose.addEventListener('click', function () {
        if (drawer) {
            drawer.close();
        }
        drawerToggle.setAttribute('aria-expanded', 'false');
    });
}

if (drawer) {
    drawer.addEventListener('close', function () {
        if (drawerToggle) {
            drawerToggle.setAttribute('aria-expanded', 'false');
        }
    });
    Array.prototype.slice.call(drawer.querySelectorAll('a[href^="#"]')).forEach(function (link) {
        link.addEventListener('click', function () {
            drawer.close();
        });
    });
}

const ambientAudioButton = document.querySelector('#ambientAudioToggle');
if (ambientAudioButton) {
    const ambientAudio = new AmbientAudio(ambientAudioButton);
    ambientAudioButton.addEventListener('click', function () {
        ambientAudio.toggle();
    });
}
