import { getInitiales, getCouleur, echapper } from '../utils.js';
import { isFavorite } from '../store.js';

export function renderContactList(contacts) {
    if (!contacts || contacts.length === 0) {
        return '<li><p style="text-align:center">Aucun contact trouvé.</p></li>';
    }

    // Favoris en tête, puis tri alphabétique
    const sorted = [...contacts].sort((a, b) => {
        const aFav = isFavorite(a.id) ? 0 : 1;
        const bFav = isFavorite(b.id) ? 0 : 1;
        if (aFav !== bFav) return aFav - bFav;
        return (a.nom || '').localeCompare(b.nom || '');
    });

    return sorted.map(renderContactItem).join('');
}

function renderContactItem(contact) {
    const nom      = contact.nom || 'Sans nom';
    const initiales = getInitiales(nom);
    const couleur   = getCouleur(nom);
    const fav       = isFavorite(contact.id);

    return `
        <li>
            <a href="#" class="contact-link" data-contact-id="${contact.id}">
                <div class="avatar-jqm" style="background:${couleur}">${initiales}</div>
                <h2>${echapper(nom)}${fav ? ' <span class="fav-star">★</span>' : ''}</h2>
                <p>${echapper(contact.telephone || '')}</p>
            </a>
        </li>`;
}
