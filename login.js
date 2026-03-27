/* ---- Switcher d'onglets ---- */
function switchTab(tab) {
    const formConnexion   = document.getElementById('form-connexion');
    const formInscription = document.getElementById('form-inscription');
    const tabConnexion    = document.getElementById('tab-connexion');
    const tabInscription  = document.getElementById('tab-inscription');
    const slider          = document.getElementById('tab-slider');

    if (tab === 'connexion') {
        formConnexion.style.display   = 'block';
        formInscription.style.display = 'none';
        tabConnexion.classList.add('active');
        tabInscription.classList.remove('active');
        slider.style.left = '0%';
    } else {
        formConnexion.style.display   = 'none';
        formInscription.style.display = 'block';
        tabConnexion.classList.remove('active');
        tabInscription.classList.add('active');
        slider.style.left = '50%';
    }
}

/* ---- Toggle affichage mot de passe ---- */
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

/* ---- Lecture du paramètre ?tab= dans l'URL ---- */
document.addEventListener('DOMContentLoaded', function () {
    const params = new URLSearchParams(window.location.search);
    const tab    = params.get('tab');

    // Onglet par défaut selon l'URL
    if (tab === 'inscription') {
        switchTab('inscription');
    } else {
        switchTab('connexion');
    }
});