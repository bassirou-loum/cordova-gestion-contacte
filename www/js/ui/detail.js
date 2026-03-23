import { getInitiales, getCouleur, echapper } from '../utils.js';
import { isFavorite } from '../store.js';

export function renderContactDetail(contact) {
    const nom        = contact.nom        || 'Sans nom';
    const tel        = contact.telephone  || '';
    const email      = contact.email      || '';
    const adresse    = contact.adresse    || '';
    const entreprise = contact.entreprise || '';

    const initiales = getInitiales(nom);
    const couleur   = getCouleur(nom);
    const fav       = isFavorite(contact.id);

    // Split button : lien principal (tel:) + bouton copier à droite
    const telLi = tel ? `
        <li data-role="list-divider">Téléphone</li>
        <li>
            <a href="tel:${echapper(tel)}">${echapper(tel)}</a>
            <a href="#" class="copy-btn" data-copy="${echapper(tel)}"
               data-icon="grid" data-iconpos="notext" title="Copier le numéro">Copier</a>
        </li>` : '';

    const emailLi = email ? `
        <li data-role="list-divider">Email</li>
        <li><a href="mailto:${echapper(email)}">${echapper(email)}</a></li>` : '';

    const adresseLi = adresse ? `
        <li data-role="list-divider">Adresse</li>
        <li><p>${echapper(adresse)}</p></li>` : '';

    const entrepriseLi = entreprise ? `
        <li data-role="list-divider">Entreprise</li>
        <li><p>${echapper(entreprise)}</p></li>` : '';

    return `
        <div class="profile-header">
            <div class="avatar-jqm avatar-large"
                 style="background:${couleur}; width:80px; height:80px; font-size:2rem; margin:0 auto;">
                ${initiales}
            </div>
            <h2>${echapper(nom)}</h2>
            <button class="fav-btn${fav ? ' fav-btn--active' : ''}" data-contact-id="${contact.id}">
                ${fav ? '★ Favori' : '☆ Ajouter aux favoris'}
            </button>
        </div>

        <ul data-role="listview" data-inset="true">
            ${telLi}
            ${emailLi}
            ${adresseLi}
            ${entrepriseLi}
        </ul>

        <div class="profile-actions">
            <a href="#" class="delete-btn ui-btn ui-btn-b ui-icon-delete ui-btn-icon-left"
               data-contact-id="${contact.id}">
                Supprimer ce contact
            </a>
        </div>`;
}
