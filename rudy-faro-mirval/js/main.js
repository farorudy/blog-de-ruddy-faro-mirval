/**
 * Script principal pour le site de Rudy FARO Mirval
 * Gestion du menu mobile, formulaire newsletter et interactions
 */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // MENU MOBILE
    // ========================================
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Changement de l'icône du menu
            if (navMenu.classList.contains('active')) {
                navToggle.textContent = '✕';
                navToggle.setAttribute('aria-expanded', 'true');
            } else {
                navToggle.textContent = '☰';
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Fermer le menu quand on clique sur un lien
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.textContent = '☰';
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
    
    // ========================================
    // FORMULAIRE NEWSLETTER
    // ========================================
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const name = this.querySelector('input[type="text"]').value;
            
            // Validation simple
            if (!email || !name) {
                alert('Veuillez remplir tous les champs.');
                return;
            }
            
            // Simulation d'envoi (à remplacer par un vrai backend)
            console.log('Inscription newsletter:', { email, name });
            
            // Feedback utilisateur
            alert(`Merci ${name} ! Vous êtes maintenant inscrit à la newsletter de Rudy FARO Mirval. Vous recevrez l'actualité de la campagne à ${email}.`);
            
            // Reset du formulaire
            this.reset();
            
            // Ici, vous pourrez intégrer un vrai service d'emailing (Mailchimp, Sendinblue, etc.)
            // Exemple avec fetch :
            /*
            fetch('/api/newsletter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, name }),
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Merci pour votre inscription !');
                    this.reset();
                } else {
                    alert('Une erreur est survenue. Veuillez réessayer.');
                }
            })
            .catch(error => {
                console.error('Erreur:', error);
                alert('Une erreur est survenue. Veuillez réessayer.');
            });
            */
        });
    }
    
    // ========================================
    // SCROLL DOUX POUR LES LIENS D'ANCRAGE
    // ========================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorer les liens vides ou # seul
            if (href === '#' || !href) return;
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ========================================
    // HEADER QUI CHANGE DE STYLE AU SCROLL
    // ========================================
    const header = document.querySelector('.header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
            } else {
                header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            }
        });
    }
    
    // ========================================
    // ANIMATION DES ÉLÉMENTS AU SCROLL (Intersection Observer)
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Appliquer l'animation aux cartes
    const cards = document.querySelectorAll('.video-card, .blog-card, .portfolio-item, .cta-card, .stat-card');
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // ========================================
    // GESTION DES VIDÉOS (Simulation)
    // ========================================
    const videoThumbnails = document.querySelectorAll('.video-thumbnail');
    
    videoThumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const videoTitle = this.parentElement.querySelector('h3').textContent;
            alert(`Lecture de la vidéo : "${videoTitle}"\n\nDans la version finale, cette action ouvrira le lecteur vidéo (YouTube, Vimeo, ou lecteur personnalisé).`);
            
            // Intégration future avec une API vidéo :
            // - YouTube API
            // - Vimeo API
            // - Lecteur HTML5 personnalisé
        });
    });
    
    // ========================================
    // COMPLÉMENT: CHARGEMENT DIFFÉRÉ DES IMAGES (Lazy Loading)
    // ========================================
    // Note: Les navigateurs modernes supportent loading="lazy" nativement
    // Ce code est un fallback pour les anciens navigateurs
    
    if ('loading' in HTMLImageElement.prototype === false) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // ========================================
    // ACCESSIBILITÉ: FOCUS MANAGEMENT
    // ========================================
    // S'assurer que le focus est visible pour la navigation au clavier
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // ========================================
    // PARTAGE RÉSEAUX SOCIAUX (Fonctions utilitaires)
    // ========================================
    window.shareOnSocial = {
        facebook: function(url, title) {
            const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(title)}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        },
        
        twitter: function(url, title, hashtags) {
            const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}&hashtags=${encodeURIComponent(hashtags)}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        },
        
        linkedin: function(url, title) {
            const shareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;
            window.open(shareUrl, '_blank', 'width=600,height=400');
        },
        
        whatsapp: function(url, title) {
            const shareUrl = `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`;
            window.open(shareUrl, '_blank');
        }
    };
    
    // ========================================
    // STATISTIQUES ET ANALYTICS (À configurer)
    // ========================================
    // Exemple: Google Analytics, Matomo, etc.
    /*
    if (typeof gtag !== 'undefined') {
        // Tracker les clics sur les boutons d'adhésion
        document.querySelectorAll('.btn-adherer, .cta-card.adherer a').forEach(button => {
            button.addEventListener('click', function() {
                gtag('event', 'click', {
                    event_category: 'Adhésion',
                    event_label: 'Bouton Adhérer',
                });
            });
        });
    }
    */
    
    console.log('✅ Site de Rudy FARO Mirval chargé avec succès!');
    console.log('🎯 Ensemble, redonnons force à notre Fédération!');
});

// ========================================
// FONCTIONS GLOBALES UTILES
// ========================================

/**
 * Compteur animé pour les statistiques
 * @param {HTMLElement} element - L'élément contenant le nombre
 * @param {number} target - La valeur cible
 * @param {number} duration - Durée de l'animation en ms
 */
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60 FPS
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

/**
 * Formatage des dates en français
 * @param {Date|string} date - La date à formater
 * @returns {string} Date formatée
 */
function formatDateFR(date) {
    const d = new Date(date);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return d.toLocaleDateString('fr-FR', options);
}

/**
 * Vérification du support des fonctionnalités
 */
function checkFeatureSupport() {
    const features = {
        cssGrid: 'CSSGrid' in window || 'grid' in document.createElement('div').style,
        cssFlexbox: 'flex' in document.createElement('div').style,
        intersectionObserver: 'IntersectionObserver' in window,
        fetch: 'fetch' in window,
        localStorage: 'localStorage' in window
    };
    
    console.log('🔍 Support des fonctionnalités:', features);
    return features;
}

// Exécution au chargement
checkFeatureSupport();
