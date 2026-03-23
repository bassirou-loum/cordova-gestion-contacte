export function showToast(message, type = 'info') {
    const existing = document.getElementById('app-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'app-toast';
    toast.className = `app-toast app-toast--${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Force reflow pour déclencher la transition CSS
    void toast.offsetWidth;
    toast.classList.add('app-toast--visible');

    setTimeout(() => {
        toast.classList.remove('app-toast--visible');
        setTimeout(() => toast.remove(), 350);
    }, 3000);
}
