import { fetchContacts, createContact, deleteContact } from './api.js';
import { state, setContacts, setContactCourant, toggleFavorite, isFavorite } from './store.js';
import { renderContactList } from './ui/list.js';
import { renderContactDetail } from './ui/detail.js';
import { showToast } from './ui/toast.js';

// ─── Initialisation ───────────────────────────────────────────────────────────

$(document).on('pagecreate', '#homePage', () => loadContacts());

// ─── Chargement des contacts ──────────────────────────────────────────────────

async function loadContacts() {
    $('#contactList').html(
        '<li id="loading-item"><p style="text-align:center">Chargement…</p></li>'
    );
    try {
        const contacts = await fetchContacts();
        setContacts(contacts);
        refreshList();
    } catch {
        $('#contactList')
            .html('<li><p>&#9888; Serveur inaccessible. Lancez json-server.</p></li>')
            .listview('refresh');
        showToast('Impossible de charger les contacts.', 'error');
    }
}

function refreshList() {
    $('#contactList').html(renderContactList(state.contacts)).listview('refresh');
    const n = state.contacts.length;
    $('#contact-count').text(n > 0 ? `${n} contact${n > 1 ? 's' : ''}` : '');
}

// ─── Détail d'un contact ──────────────────────────────────────────────────────

function openDetail(contactId) {
    const contact = state.contacts.find(c => String(c.id) === String(contactId));
    if (!contact) { showToast('Contact introuvable.', 'error'); return; }
    setContactCourant(contact);
    $('#profilePage .ui-content').html(renderContactDetail(contact)).trigger('create');
    $.mobile.changePage('#profilePage');
}

// ─── Ajout d'un contact ───────────────────────────────────────────────────────

$(document).on('pagecreate', '#addPage', () => {
    $('#addForm').on('submit', async function (e) {
        e.preventDefault();
        const data = {
            nom:        $('#input-nom').val().trim(),
            telephone:  $('#input-tel').val().trim(),
            email:      $('#input-email').val().trim(),
            adresse:    $('#input-adresse').val().trim(),
            entreprise: $('#input-entreprise').val().trim()
        };
        if (!data.nom) { showToast('Le nom est requis.', 'error'); return; }
        try {
            const newContact = await createContact(data);
            state.contacts.push(newContact);
            refreshList();
            this.reset();
            $.mobile.changePage('#homePage');
            showToast(`${data.nom} ajouté !`, 'success');
        } catch {
            showToast("Erreur lors de l'ajout.", 'error');
        }
    });
});

// ─── Popup de confirmation ────────────────────────────────────────────────────

function confirmDelete(nom) {
    return new Promise(resolve => {
        let answered = false;

        function answer(result) {
            if (answered) return;
            answered = true;
            $('#confirm-delete-yes').off('click.confirm');
            $('#confirm-delete-no').off('click.confirm');
            $('#confirm-delete-popup').off('popupafterclose.confirm');
            resolve(result);
        }

        $('#confirm-delete-name').text(nom);

        $('#confirm-delete-yes').on('click.confirm', (e) => {
            e.preventDefault();
            answer(true);
            $('#confirm-delete-popup').popup('close');
        });

        $('#confirm-delete-no').on('click.confirm', (e) => {
            e.preventDefault();
            answer(false);
            $('#confirm-delete-popup').popup('close');
        });

        // Fermeture via le fond sombre = annulation
        $('#confirm-delete-popup').on('popupafterclose.confirm', () => answer(false));

        $('#confirm-delete-popup').popup('open', { positionTo: 'window' });
    });
}

// ─── Suppression d'un contact ─────────────────────────────────────────────────

async function removeContact(contactId) {
    const contact = state.contacts.find(c => String(c.id) === String(contactId));
    if (!contact) return;
    const confirmed = await confirmDelete(contact.nom);
    if (!confirmed) return;
    try {
        await deleteContact(contactId);
        setContacts(state.contacts.filter(c => String(c.id) !== String(contactId)));
        refreshList();
        $.mobile.changePage('#homePage');
        showToast(`${contact.nom} supprimé.`, 'success');
    } catch {
        showToast('Erreur lors de la suppression.', 'error');
    }
}

// ─── Délégation d'événements ──────────────────────────────────────────────────

$(document).on('click', '.contact-link', function (e) {
    e.preventDefault();
    openDetail($(this).data('contact-id'));
});

$(document).on('click', '.fav-btn', function (e) {
    e.preventDefault();
    const id = $(this).data('contact-id');
    const isNowFav = toggleFavorite(id);
    if (state.contactCourant) {
        $('#profilePage .ui-content').html(renderContactDetail(state.contactCourant)).trigger('create');
    }
    // Rafraîchir la liste pour mettre à jour l'ordre et l'étoile
    refreshList();
    showToast(isNowFav ? '★ Ajouté aux favoris' : '☆ Retiré des favoris', 'success');
});

$(document).on('click', '.copy-btn', function (e) {
    e.preventDefault();
    const text = $(this).data('copy');
    navigator.clipboard.writeText(text)
        .then(() => showToast('Numéro copié !', 'success'))
        .catch(() => showToast('Impossible de copier.', 'error'));
});

$(document).on('click', '#btn-refresh', function (e) {
    e.preventDefault();
    loadContacts();
});

$(document).on('click', '.delete-btn', function (e) {
    e.preventDefault();
    removeContact($(this).data('contact-id'));
});
