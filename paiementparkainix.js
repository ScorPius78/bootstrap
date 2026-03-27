/* ---- Switcher onglets Carte / PayPal ---- */
function switchPayTab(tab) {
    const formCarte   = document.getElementById('form-carte');
    const formPaypal  = document.getElementById('form-paypal');
    const tabCarte    = document.getElementById('tab-carte');
    const tabPaypal   = document.getElementById('tab-paypal');
    const slider      = document.getElementById('pay-slider');

    if (tab === 'carte') {
        formCarte.style.display   = 'block';
        formPaypal.style.display  = 'none';
        tabCarte.classList.add('active');
        tabPaypal.classList.remove('active');
        slider.style.left = '0%';
    } else {
        formCarte.style.display   = 'none';
        formPaypal.style.display  = 'block';
        tabCarte.classList.remove('active');
        tabPaypal.classList.add('active');
        slider.style.left = '50%';
    }
}

/* ---- Formatage automatique du numéro de carte ---- */
function formatCard(input) {
    let val = input.value.replace(/\D/g, '').substring(0, 16);
    input.value = val.replace(/(.{4})/g, '$1 ').trim();

    // Détection basique du réseau
    const brand = document.getElementById('card-brand');
    if (!brand) return;
    const first = val.charAt(0);
    if (first === '4')      brand.textContent = '💳 Visa';
    else if (first === '5') brand.textContent = '💳 MC';
    else if (first === '3') brand.textContent = '💳 Amex';
    else                    brand.textContent = '💳';
}

/* ---- Formatage automatique de la date d'expiration ---- */
function formatExpiry(input) {
    let val = input.value.replace(/\D/g, '').substring(0, 4);
    if (val.length >= 3) {
        input.value = val.substring(0, 2) + '/' + val.substring(2);
    } else {
        input.value = val;
    }
}

/* ---- Toggle affichage CVV ---- */
function togglePwd(inputId, btn) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
        btn.style.opacity = '1';
    } else {
        input.type = 'password';
        btn.textContent = '👁';
        btn.style.opacity = '0.5';
    }
}

/* ---- Simulation du paiement ---- */
function handlePayment() {
    // Petite animation de chargement sur le bouton
    const btn = document.querySelector('.pay-form:not([style*="none"]) .btn-submit');
    if (!btn) return;

    const originalText = btn.textContent;
    btn.textContent = '⏳ Traitement en cours...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        btn.style.opacity = '1';

        // Afficher la modale de confirmation
        const modal = document.getElementById('pay-modal');
        modal.style.display = 'flex';
    }, 2000);
}

/* ---- Fermeture modale au clic en dehors ---- */
document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('pay-modal');
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }

    // Onglet carte actif par défaut
    switchPayTab('carte');
});