const FAVORITES_KEY = 'contactapp_favorites';

export const state = {
    contacts: [],
    contactCourant: null,
    favorites: new Set(JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]'))
};

export function setContacts(contacts) {
    state.contacts = contacts;
}

export function setContactCourant(contact) {
    state.contactCourant = contact;
}

export function toggleFavorite(id) {
    const strId = String(id);
    if (state.favorites.has(strId)) {
        state.favorites.delete(strId);
    } else {
        state.favorites.add(strId);
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...state.favorites]));
    return state.favorites.has(strId);
}

export function isFavorite(id) {
    return state.favorites.has(String(id));
}
