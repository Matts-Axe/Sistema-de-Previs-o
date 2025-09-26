// Acessibilidade - Controles
const root = document.documentElement;

// Alto contraste
document.getElementById('btn-contrast').addEventListener('click', () => {
    const isHighContrast = root.getAttribute('data-high-contrast') === 'true';
    root.setAttribute('data-high-contrast', !isHighContrast);
    document.getElementById('btn-contrast').setAttribute('aria-pressed', !isHighContrast);
});

// Fonte maior
document.getElementById('btn-font').addEventListener('click', () => {
    const isLargeFont = root.getAttribute('data-large-font') === 'true';
    root.setAttribute('data-large-font', !isLargeFont);
    document.getElementById('btn-font').setAttribute('aria-pressed', !isLargeFont);
});

// Espaçamento maior
document.getElementById('btn-spacing').addEventListener('click', () => {
    const isWideSpacing = root.getAttribute('data-wide-spacing') === 'true';
    root.setAttribute('data-wide-spacing', !isWideSpacing);
    document.getElementById('btn-spacing').setAttribute('aria-pressed', !isWideSpacing);
});

// Leitura de voz
let speech = null;
let speaking = false;
const btnSpeak = document.getElementById('btn-speak');
const btnPause = document.getElementById('btn-pause');

btnSpeak.addEventListener('click', () => {
    if (speaking) return;
    
    const content = document.getElementById('maincontent').innerText;
    speech = new SpeechSynthesisUtterance(content);
    speech.lang = 'pt-BR';
    speech.rate = 0.9;
    
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
    speaking = true;
    
    btnPause.style.display = 'inline-flex';
    
    speech.onend = () => {
        speaking = false;
        btnPause.style.display = 'none';
    };
    
    speech.onerror = () => {
        speaking = false;
        btnPause.style.display = 'none';
        alert('Erro na leitura de voz. Verifique se seu navegador suporta esta funcionalidade.');
    };
});

btnPause.addEventListener('click', () => {
    if (!speech) return;
    
    if (window.speechSynthesis.speaking) {
        if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
            btnPause.innerHTML = '<span class="icon">⏸️</span> Pausar';
        } else {
            window.speechSynthesis.pause();
            btnPause.innerHTML = '<span class="icon">▶️</span> Retomar';
        }
    }
});

// Atualizar valor do range de drenagem
const drainageInput = document.getElementById('drainage');
const drainageValue = document.getElementById('drainage-value');

drainageInput.addEventListener('input', () => {
    drainageValue.textContent = drainageInput.value;
});

// Cálculo de risco
const form = document.getElementById('forecast-form');
const alertsList = document.getElementById('alerts');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const rain = parseFloat(document.getElementById('rain').value) || 0;
    const river = parseFloat(document.getElementById('river').value) || 0;
    const drainage = parseInt(document.getElementById('drainage').value) || 5;
    
    // Cálculo do índice de risco
    const score = (rain * 1.5) + (river * 20) - (drainage * 5);
    
    let message = '';
    let alertClass = '';
    
    if (score > 60) {
        message = '🚨 RISCO ALTO DE ENCHENTE - Tome medidas preventivas imediatamente!';
        alertClass = 'alert-danger';
    } else if (score > 30) {
        message = '⚠️ RISCO MODERADO - Monitore a situação e esteja preparado.';
        alertClass = 'alert-warning';
    } else {
        message = '✅ RISCO BAIXO - Situação sob controle.';
        alertClass = 'alert-info';
    }
    
    alertsList.innerHTML = `<li class="alert-item ${alertClass}">${message} (Índice: ${Math.round(score)})</li>`;
});

// Mapbox
mapboxgl.accessToken = 'pk.eyJ1IjoiZGVtb3VzZXIiLCJhIjoiY2t2cG42d3BhMGFrcDJ2cGFjd3k0eXF0ayJ9.xZVY3Qz7aRfi6cL4Dc0XYA';

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [-46.6333, -23.5505],
    zoom: 12,
    attributionControl: false
});

map.addControl(new mapboxgl.NavigationControl());
map.addControl(new mapboxgl.AttributionControl({
    compact: true
}));

// Marcador no mapa
new mapboxgl.Marker({ color: 'red' })
    .setLngLat([-46.6333, -23.5505])
    .setPopup(new mapboxgl.Popup().setText("Centro de São Paulo - Área de monitoramento"))
    .addTo(map);

// Melhorar acessibilidade do mapa
map.on('load', () => {
    const mapContainer = document.getElementById('map');
    mapContainer.setAttribute('role', 'application');
    mapContainer.setAttribute('aria-label', 'Mapa interativo da região do centro de São Paulo');
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar estados dos botões
    document.getElementById('btn-contrast').setAttribute('aria-pressed', 'false');
    document.getElementById('btn-font').setAttribute('aria-pressed', 'false');
    document.getElementById('btn-spacing').setAttribute('aria-pressed', 'false');
    
    // Focar no primeiro elemento interativo após skip link
    const firstFocusable = document.querySelector('header h1');
    if (firstFocusable) {
        firstFocusable.setAttribute('tabindex', '-1');
        firstFocusable.focus();
    }
});