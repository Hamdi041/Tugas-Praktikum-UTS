function switchView(viewName) {
    // Sembunyikan semua kontainer halaman
    document.getElementById('view-home-container').classList.remove('active-view');
    document.getElementById('view-tulis-container').classList.remove('active-view');
    document.getElementById('view-placeholder-container').classList.remove('active-view');
    
    // Tampilkan halaman berdasarkan tab yang dipilih
    if (viewName === 'home') {
        document.getElementById('view-home-container').classList.add('active-view');
    } else if (viewName === 'tulis') {
        document.getElementById('view-tulis-container').classList.add('active-view');
    } else {
        document.getElementById('view-placeholder-container').classList.add('active-view');
        
        if (viewName === 'kampus') {
            document.getElementById('placeholder-title').innerText = "Peta Zonasi Radius Kampus";
            document.getElementById('placeholder-desc').innerText = "Menampilkan list filter kos terdekat berdasarkan radius gerbang kampus utama pilihan mahasiswa.";
            document.getElementById('placeholder-icon').className = "bi bi-mortarboard display-1 text-info";
        }
    }
    window.scrollTo(0, 0);
}
// Otomatis cek parameter URL jika diakses dari luar halaman index
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view');
    if (viewParam) {
        switchView(viewParam);
    }
});