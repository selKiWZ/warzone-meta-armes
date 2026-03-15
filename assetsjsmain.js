// Charger le JSON des armes
let armesData = [];

fetch('assets/data/armes.json')
    .then(res => res.json())
    .then(data => {
        armesData = data;
        if(document.getElementById('armes-list')) afficherArmes(armesData);
        if(document.getElementById('arme-detail')) afficherDetailArme();
        if(document.getElementById('compare1')) setupComparateur();
    });

// Afficher toutes les armes
function afficherArmes(armes) {
    const container = document.getElementById('armes-list');
    container.innerHTML = '';
    const searchValue = document.getElementById('search')?.value.toLowerCase() || '';
    const filterJeu = document.getElementById('filter-jeu')?.value || 'all';
    const filterType = document.getElementById('filter-type')?.value || 'all';

    armes.forEach(arme => {
        if((arme.nom.toLowerCase().includes(searchValue)) &&
           (filterJeu === 'all' || arme.jeu === filterJeu) &&
           (filterType === 'all' || arme.type === filterType)) {
            const card = document.createElement('div');
            card.className = 'arme-card';
            card.innerHTML = `
                <img src="${arme.image}" alt="${arme.nom}">
                <h3>${arme.nom}</h3>
                <p>Jeu: ${arme.jeu}</p>
                <p>Type: ${arme.type}</p>
                <p>Dégâts: ${arme.degats}</p>
                <p>Cadence: ${arme.cadence}</p>
                <p>Portée: ${arme.portee}</p>
                <p>Meta: ${arme.meta}</p>
                <a href="arme-detail.html?nom=${encodeURIComponent(arme.nom)}">Voir détails</a>
            `;
            container.appendChild(card);
        }
    });
}

// Filtre et recherche
document.getElementById('search')?.addEventListener('input', () => afficherArmes(armesData));
document.getElementById('filter-jeu')?.addEventListener('change', () => afficherArmes(armesData));
document.getElementById('filter-type')?.addEventListener('change', () => afficherArmes(armesData));

// Afficher détail d'une arme
function afficherDetailArme() {
    const params = new URLSearchParams(window.location.search);
    const nomArme = params.get('nom');
    const arme = armesData.find(a => a.nom === nomArme);
    if(!arme) return;
    const container = document.getElementById('arme-detail');
    container.innerHTML = `
        <h1>${arme.nom}</h1>
        <img src="${arme.image}" alt="${arme.nom}" style="width:300px;">
        <p><strong>Jeu:</strong> ${arme.jeu}</p>
        <p><strong>Type:</strong> ${arme.type}</p>
        <p><strong>Dégâts:</strong> ${arme.degats}</p>
        <p><strong>Cadence:</strong> ${arme.cadence}</p>
        <p><strong>Portée:</strong> ${arme.portee}</p>
        <p><strong>Meta:</strong> ${arme.meta}</p>
        <p><strong>Description:</strong> ${arme.description}</p>
        <p><strong>Accessoires:</strong> ${arme.accessoires.join(', ')}</p>
    `;
}

// Comparateur
function setupComparateur() {
    const sel1 = document.getElementById('compare1');
    const sel2 = document.getElementById('compare2');
    armesData.forEach(a => {
        sel1.innerHTML += `<option value="${a.nom}">${a.nom}</option>`;
        sel2.innerHTML += `<option value="${a.nom}">${a.nom}</option>`;
    });

    sel1.addEventListener('change', showComparison);
    sel2.addEventListener('change', showComparison);
}

function showComparison() {
    const c1 = document.getElementById('compare1').value;
    const c2 = document.getElementById('compare2').value;
    const a1 = armesData.find(a => a.nom === c1);
    const a2 = armesData.find(a => a.nom === c2);
    if(!a1 || !a2) return;

    document.getElementById('compare-result').innerHTML = `
        <table border="1" style="width:100%; color:white; text-align:left;">
            <tr><th>Stat</th><th>${a1.nom}</th><th>${a2.nom}</th></tr>
            <tr><td>Jeu</td><td>${a1.jeu}</td><td>${a2.jeu}</td></tr>
            <tr><td>Type</td><td>${a1.type}</td><td>${a2.type}</td></tr>
            <tr><td>Dégâts</td><td>${a1.degats}</td><td>${a2.degats}</td></tr>
            <tr><td>Cadence</td><td>${a1.cadence}</td><td>${a2.cadence}</td></tr>
            <tr><td>Portée</td><td>${a1.portee}</td><td>${a2.portee}</td></tr>
            <tr><td>Meta</td><td>${a1.meta}</td><td>${a2.meta}</td></tr>
        </table>
    `;
}