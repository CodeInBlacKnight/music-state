// Défilement fluide des liens d'ancrage.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', event => {
        const selector = anchor.getAttribute('href');
        const target = selector && selector.length > 1 ? document.querySelector(selector) : null;
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// Animation d'apparition au défilement (avec solution de secours si non supportée).
const animatedElements = document.querySelectorAll(
    '.artist-card, .release-card, .who-text, .who-images, .cta-text, .cta-videos'
);

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                currentObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Fiches artistes et préparation de l'e-mail de réservation.
const artistModal = document.querySelector('#artist-modal');
const artistModalName = document.querySelector('#artist-modal-name');
const artistModalGenre = document.querySelector('#artist-modal-genre');
const artistModalDescription = document.querySelector('#artist-modal-description');
const artistBookingLink = document.querySelector('#artist-booking-link');
let lastFocusedElement = null;

function closeArtistModal() {
    if (!artistModal) return;
    artistModal.classList.remove('is-open');
    artistModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement) lastFocusedElement.focus();
}

function openArtistModal(card, trigger) {
    if (!artistModal || !artistModalName || !artistModalGenre || !artistModalDescription || !artistBookingLink) return;

    const name = card.dataset.artist || 'Artiste Music State';
    artistModalName.textContent = name;
    artistModalGenre.textContent = card.dataset.genre || '';
    artistModalDescription.textContent = card.dataset.description || 'Découvrez cet artiste de Music State.';

    const subject = encodeURIComponent(`Réservation de l’artiste ${name}`);
    const body = encodeURIComponent(`Bonjour Music State,

Je souhaite obtenir des informations concernant la réservation de l’artiste ${name}.

Merci !`);
    artistBookingLink.href = `mailto:statemusic501@gmail.com?subject=${subject}&body=${body}`;

    lastFocusedElement = trigger;
    artistModal.classList.add('is-open');
    artistModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const closeButton = artistModal.querySelector('.artist-modal-close');
    if (closeButton) closeButton.focus();
}

document.querySelectorAll('.artist-card').forEach(card => {
    const arrow = card.querySelector('.artist-arrow');
    if (!arrow) return;
    arrow.setAttribute('aria-label', `Découvrir ${card.dataset.artist || 'cet artiste'}`);
    arrow.addEventListener('click', () => openArtistModal(card, arrow));
});

document.querySelectorAll('[data-close-modal]').forEach(element => {
    element.addEventListener('click', closeArtistModal);
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeArtistModal();
});

// Préremplissage des messages WhatsApp.
document.querySelectorAll('.whatsapp-link').forEach(link => {
    const message = link.dataset.message;
    if (message) {
        link.href = `https://wa.me/261346925735?text=${encodeURIComponent(message)}`;
    }
});


// Menu mobile : ouverture/fermeture du panneau de navigation.
const navToggle = document.querySelector('.nav-toggle');
const mainNavigation = document.querySelector('#main-navigation');

if (navToggle && mainNavigation) {
    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!isOpen));
        navToggle.setAttribute('aria-label', isOpen ? 'Ouvrir le menu' : 'Fermer le menu');
        mainNavigation.classList.toggle('is-open', !isOpen);
    });

    mainNavigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', 'Ouvrir le menu');
            mainNavigation.classList.remove('is-open');
        });
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', 'Ouvrir le menu');
            mainNavigation.classList.remove('is-open');
        }
    });
}
