const DEFAULT_SITES = [
    {
        title: "SuperNova Space Portal",
        url: "https://supernova.galaxy",
        snippet: "Explore stars, nebulae, and the cosmos with SuperNova."
    }
];

function getCustomSites() {
    return JSON.parse(localStorage.getItem('supernova_sites')) || [...DEFAULT_SITES];
}

function saveCustomSites(sites) {
    localStorage.setItem('supernova_sites', JSON.stringify(sites));
}

function getSettings() {
    return JSON.parse(localStorage.getItem('supernova_settings')) || {
        tagline: "Travel the Galaxy!",
        theme: "deep-space",
        useWiki: true
    };
}

function saveSettings(settings) {
    localStorage.setItem('supernova_settings', JSON.stringify(settings));
}

document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('url-input');
    if (urlInput) {
        urlInput.value = window.location.href;
    }

    const backBtn = document.getElementById('back-btn');
    const forwardBtn = document.getElementById('forward-btn');
    const reloadBtn = document.getElementById('reload-btn');

    if (backBtn) backBtn.addEventListener('click', () => window.history.back());
    if (forwardBtn) forwardBtn.addEventListener('click', () => window.history.forward());
    if (reloadBtn) reloadBtn.addEventListener('click', () => window.location.reload());

    const settings = getSettings();
    const homeView = document.querySelector('.homepage-view');
    const homeTagline = document.getElementById('home-tagline');

    if (homeTagline) {
        homeTagline.textContent = settings.tagline;
    }

        if (homeView) {
        const themeBackgrounds = {
            'deep-space': "#030e21 url('Supernova_Browser-Background.jpg') no-repeat center center / cover",
            'nebula-purple': "#0d041a url('Supernova_Nebula-Purple.jpg') no-repeat center center / cover",
            'midnight-void': 'radial-gradient(circle at center, #18181b 0%, #050507 100%)',
            'frutiger-aero': "#0077cc url('SN_Frutiger-Aero_Background.jpg') no-repeat center center / cover",
            'frutiger-metro': "#000000 url('SN_Frutiger-Metro_Background2.jpg') no-repeat center center / cover"
        };
        homeView.style.background = themeBackgrounds[settings.theme] || themeBackgrounds['deep-space'];
    }

});
