// Variables globales
let currentProductTitle = '';
let currentProductPrice = '';

// Fonction pour rediriger vers PayDunya
function redirectToPayDunya(title) {
    const links = {
        "Planificateur Quotidien Pro": "https://paydunya.com/checkout/TON_LIEN_PLANIFICATEUR",
        "Portfolio Créatif Premium": "https://paydunya.com/checkout/TON_LIEN_PORTFOLIO",
        "Business Dashboard Complet": "https://paydunya.com/checkout/TON_LIEN_BUSINESS"
    };
    const url = links[title] || "https://paydunya.com/checkout/TON_LIEN_GENERIQUE";
    window.open(url, '_blank');
}

// Ouvrir le modal
function openModal(title, price) {
    currentProductTitle = title;
    currentProductPrice = price;
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalPrice').textContent = price;
    document.getElementById('productModal').classList.add('active');
}

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    // EMAIL POPUP
    setTimeout(() => {
        const popup = document.getElementById('emailPopup');
        const hasSeenPopup = sessionStorage.getItem('emailPopupShown');
        if (!hasSeenPopup) {
            popup.classList.add('show');
        }
    }, 15000);

    document.getElementById('popupClose').addEventListener('click', () => {
        document.getElementById('emailPopup').classList.remove('show');
        sessionStorage.setItem('emailPopupShown', 'true');
    });

    document.getElementById('getFreeTemplate').addEventListener('click', () => {
        document.getElementById('emailPopup').classList.add('show');
    });

    // NAVBAR MOBILE
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
        const navList = document.getElementById('navList');
        navList.classList.toggle('active');
        document.getElementById('mobileMenuBtn').textContent = navList.classList.contains('active') ? '✕' : '☰';
    });

    // THEME TOGGLE
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const savedTheme = sessionStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        sessionStorage.setItem('theme', newTheme);
        themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });

    // FILTRES TEMPLATES
    document.querySelectorAll('.filters button').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            document.querySelectorAll('.card').forEach(card => {
                if (filter === 'all' || card.dataset.type === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // FAQ ACCORDEON
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // BOUTONS ACHETER
    document.querySelectorAll('.buy-btn').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.card');
            const title = card.querySelector('h3').textContent;
            const price = card.querySelector('.price').textContent;
            openModal(title, price);
        });
    });

    // FERMETURE MODAL
    document.getElementById('modalClose').addEventListener('click', () => {
        document.getElementById('productModal').classList.remove('active');
    });

    document.getElementById('productModal').addEventListener('click', (e) => {
        if (e.target.id === 'productModal') {
            document.getElementById('productModal').classList.remove('active');
        }
    });

    // BOUTON PAYDUNYA
    document.getElementById('paymentPaydunya').addEventListener('click', (e) => {
        e.preventDefault();
        redirectToPayDunya(currentProductTitle);
    });

    // CONTACT FORM
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const success = document.getElementById('contactSuccess');
            success.classList.add('show');
            contactForm.reset();
            setTimeout(() => success.classList.remove('show'), 5000);
        });
    }

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});