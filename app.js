// Données des établissements (chargées depuis data.js)
let etablissements = [];
let filteredEtablissements = [];

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    // Charger les établissements depuis data.js
    if (typeof etablissementsData !== 'undefined') {
        etablissements = etablissementsData;
        filteredEtablissements = [...etablissements];
        displayEtablissements();
        updateStats();
    }

    // Écouter les changements dans la recherche
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
});

// Fonction de recherche
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredEtablissements = [...etablissements];
    } else {
        filteredEtablissements = etablissements.filter(etab => {
            const nom = etab.nom.toLowerCase();
            const email = etab.email ? etab.email.toLowerCase() : '';
            
            return nom.includes(searchTerm) || 
                   email.includes(searchTerm);
        });
    }
    
    displayEtablissements();
    updateStats();
}

// Afficher les établissements
function displayEtablissements() {
    const container = document.getElementById('etablissementsList');
    const noResults = document.getElementById('noResults');
    
    if (filteredEtablissements.length === 0) {
        container.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    container.style.display = 'grid';
    noResults.style.display = 'none';
    
    container.innerHTML = filteredEtablissements.map(etab => createCard(etab)).join('');
}

// Créer une carte d'établissement
function createCard(etab) {
    const emailLink = etab.email ? 
        `<a href="mailto:${etab.email}" target="_blank">${etab.email}</a>` : 
        '<span class="text-muted">Non disponible</span>';
    
    const pronoteLink = etab.pronote ? 
        `<a href="${etab.pronote}" target="_blank">Accéder à Pronote</a>` : 
        '<span class="text-muted">Non disponible</span>';
    
    const siteLink = etab.site ? 
        `<a href="${etab.site}" target="_blank">${etab.site}</a>` : 
        '<span class="text-muted">Non disponible</span>';
    
    const siteStatus = etab.site ? 
        `<span class="badge badge-online">En ligne</span>` : 
        `<span class="badge badge-offline">Hors ligne</span>`;
    
    return `
        <div class="etablissement-card">
            <h2>${etab.nom}${siteStatus}</h2>
            <div class="info-item">
                <span class="info-label">Email</span>
                <span class="info-value">${emailLink}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Pronote</span>
                <span class="info-value">${pronoteLink}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Site web</span>
                <span class="info-value">${siteLink}</span>
            </div>
        </div>
    `;
}

// Mettre à jour les statistiques
function updateStats() {
    const statsText = document.getElementById('statsText');
    const total = etablissements.length;
    const filtered = filteredEtablissements.length;
    
    if (filtered === total) {
        statsText.textContent = `${total} établissement${total > 1 ? 's' : ''} dans l'académie`;
    } else {
        statsText.textContent = `${filtered} établissement${filtered > 1 ? 's' : ''} trouvé${filtered > 1 ? 's' : ''} sur ${total}`;
    }
}

