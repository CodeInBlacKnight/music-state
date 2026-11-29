// Petit script pour lisser le défilement lors du clic sur les ancres
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Animation simple d'apparition au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('.artist-card, .release-card, .who-text, .who-images, .cta-text, .cta-videos').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
});

// Ouverture des fiches artistes et préparation d'un e-mail de réservation.
const artistModal = document.querySelector('#artist-modal');
const artistModalName = document.querySelector('#artist-modal-name');
const artistModalGenre = document.querySelector('#artist-modal-genre');
const artistModalDescription = document.querySelector('#artist-modal-description');
const artistBookingLink = document.querySelector('#artist-booking-link');

function closeArtistModal() {
    if (!artistModal) return;
    artistModal.classList.remove('is-open');
    artistModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

document.querySelectorAll('.artist-card').forEach(card => {
    const arrow = card.querySelector('.artist-arrow');
    if (!arrow) return;

    arrow.setAttribute('role', 'button');
    arrow.setAttribute('tabindex', '0');
    arrow.setAttribute('aria-label', `Découvrir ${card.dataset.artist}`);

    const openDetails = () => {
        const name = card.dataset.artist || 'Artiste Music State';
        const genre = card.dataset.genre || '';
        artistModalName.textContent = name;
        artistModalGenre.textContent = genre;
        artistModalDescription.textContent = card.dataset.description || 'Découvrez cet artiste de Music State.';
        const subject = encodeURIComponent(`Réservation de l’artiste ${name}`);
        const body = encodeURIComponent(`Bonjour Music State,

Je souhaite obtenir des informations concernant la réservation de l’artiste ${name}.

Merci !`);
        artistBookingLink.href = `mailto:${'statemusic501@gmail.com'}?subject=${subject}&body=${body}`;
        artistModal.classList.add('is-open');
        artistModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    arrow.addEventListener('click', openDetails);
    arrow.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openDetails();
        }
    });
});

document.querySelectorAll('[data-close-modal]').forEach(element => {
    element.addEventListener('click', closeArtistModal);
});
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeArtistModal();
});

// Ajoute un message prérempli aux liens WhatsApp concernés.
document.querySelectorAll('.whatsapp-link').forEach(link => {
    const message = link.dataset.message;
    if (message) link.href = `https://wa.me/261346925735?text=${encodeURIComponent(message)}`;
});
