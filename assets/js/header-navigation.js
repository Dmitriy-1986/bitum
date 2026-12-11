'use strict';

const header = document.querySelector('.header');
const headerTop = header ? header.getBoundingClientRect().top : 0;

if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle(
            'is-sticky',
            window.scrollY > headerTop + header.offsetHeight
        );
    });
}

// Burger Menu
const burgerMenu = document.querySelector('#burgerMenu');
const nav = document.querySelector('.nav');

function setMenuState(isOpen) {
    if (!burgerMenu || !nav) return;

    nav.classList.toggle('menu-show', isOpen);
    burgerMenu.classList.toggle('menu-show', isOpen);
    document.documentElement.classList.toggle('menu-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    burgerMenu.setAttribute('aria-expanded', String(isOpen));
    burgerMenu.setAttribute('aria-label', isOpen ? 'Закрити меню' : 'Відкрити меню');
}

if (burgerMenu && nav) {
    burgerMenu.addEventListener('click', () => {
        const isOpen = !nav.classList.contains('menu-show');
        setMenuState(isOpen);
    });
}

// Header Navigation
const navigationMenu = {
    home: {
        title: 'Головна',
        link: 'index.html'
    },
    aboutUs: {
        title: 'Про Нас',
        link: 'about-us.html'
    },
    music: {
        title: 'Музика',
        link: 'music.html'
    },
    gallery: {
        title: 'Фото',
        link: 'gallery.html'
    },
    archive: {
        title: 'Архів',
        link: 'archive.html'
    },
    contacts: {
        title: 'Контакти',
        link: 'contacts.html'
    }
};

const logo = document.querySelector('.logo');
if (logo) {
    logo.innerHTML = `
        <a href="./index.html">
            <img src="./assets/img/2-new-bitum-logotype.png" alt="Логотип творчого об'єднання «Бітум»" class="img-logotype" fetchpriority="high">
        </a>
        <img src="./assets/img/stop-war-in-ukraine.png" alt="Stop War" class="stop-war">
    `;
}

const navList = document.querySelector('#navList');
if (navList) {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const items = [
        { id: 'titleHome', ...navigationMenu.home },
        { id: 'titleAboutUs', ...navigationMenu.aboutUs },
        { id: 'titleMusic', ...navigationMenu.music },
        { id: 'titleGallery', ...navigationMenu.gallery },
        { id: 'titleArchive', ...navigationMenu.archive },
        { id: 'titleContacts', ...navigationMenu.contacts }
    ];

    navList.innerHTML = items.map((item) => {
        const isActive = currentPage === item.link ? ' class="active-nav"' : '';
        return `<li><a id="${item.id}" href="${item.link}"${isActive}>${item.title}</a></li>`;
    }).join('');

    navList.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
            setMenuState(false);
        }
    });
}
