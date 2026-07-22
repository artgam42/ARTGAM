/* ============================================
   ART GAM — i18n Translation System
   ============================================ */

let translations = {};

// Load translations from JSON
async function loadTranslations() {
    try {
        const response = await fetch('js/translations.json');
        translations = await response.json();
        
        // Initialize language after loading
        const savedLang = getLanguage();
        setLanguage(savedLang);
    } catch (error) {
        console.error('Error loading translations:', error);
    }
}

// Get saved language or default to FR
function getLanguage() {
    return localStorage.getItem('selectedLang') || 'fr';
}

// Apply language translations to the page
function setLanguage(lang) {
    if (!translations[lang]) return;

    // Save choice
    localStorage.setItem('selectedLang', lang);

    // Update HTML lang attribute for SEO/Accessibility
    document.documentElement.lang = lang;

    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Use innerHTML in case we have tags like <br> in the translation
            element.innerHTML = translations[lang][key];
        }
    });

    // Update language selector active state
    updateActiveLink(lang);
}

// Update the active state in the language selector UI
function updateActiveLink(lang) {
    document.querySelectorAll('.lang-selector a').forEach(link => {
        link.classList.remove('active');
        if (link.textContent.trim().toLowerCase() === lang) {
            link.classList.add('active');
        }
    });
}

// Change language globally (called from HTML onclick)
window.changeLanguage = function(lang, event) {
    if (event) {
        event.preventDefault();
    }
    setLanguage(lang);
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTranslations();
});
