import { COULEURS } from './config.js';

export function getInitiales(nom) {
    const mots = nom.trim().split(/\s+/);
    if (mots.length >= 2) {
        return (mots[0][0] + mots[mots.length - 1][0]).toUpperCase();
    }
    return (nom[0] || '?').toUpperCase();
}

export function getCouleur(nom) {
    let hash = 0;
    for (let i = 0; i < nom.length; i++) hash += nom.charCodeAt(i);
    return COULEURS[hash % COULEURS.length];
}

export function echapper(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(String(str)));
    return div.innerHTML;
}
