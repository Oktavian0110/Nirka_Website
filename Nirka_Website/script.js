// 1. MENCARI ELEMEN
// Kita menyuruh JS mencari elemen HTML yang punya ID 'tombol-sapa' 
// lalu menyimpannya ke dalam wadah (variabel) bernama 'tombol'
const tombol = document.getElementById('tombol-sapa');

// 2. MEMBERIKAN PERINTAH (EVENT LISTENER)
// Kita memasang "telinga" ke tombol tersebut untuk mendengarkan kejadian 'click'
tombol.addEventListener('click', function() {
    
    // 3. AKSI YANG TERJADI SAAT DIKLIK
    // Memunculkan kotak pesan (alert) di browser
    alert('Halo! Terima kasih sudah mampir di Nirka Creative Studio. Mari ciptakan sesuatu yang luar biasa bersama!');
    
    // Mengubah teks di dalam tombol itu sendiri
    tombol.textContent = 'Pesan Terkirim ✨';
    
    // (Opsional) Mengubah warna tombol secara langsung lewat JS
    tombol.style.backgroundColor = '#555';
    tombol.style.color = '#fff';
});

// --- ANIMASI SCROLL ---

// 1. Membuat "CCTV" pemantau (Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // Jika elemen sudah masuk ke layar (intersecting)
        if (entry.isIntersecting) {
            // Tambahkan class 'muncul' agar CSS memicu animasinya
            entry.target.classList.add('muncul');
        }
    });
});

// 2. Mencari semua elemen yang punya class 'fade-in'
const elemenTersembunyi = document.querySelectorAll('.fade-in');

// 3. Menyuruh observer memantau setiap elemen tersebut
elemenTersembunyi.forEach((el) => observer.observe(el));