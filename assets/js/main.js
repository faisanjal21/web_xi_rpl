// Fitur pencarian instan nama siswa
function filterSiswa() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.siswa-card');

    cards.forEach(card => {
        const nama = card.getAttribute('data-nama');
        if (nama.includes(input)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

// Set tahun otomatis di footer
document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});