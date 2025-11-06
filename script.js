document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Logika Dark/Light Mode ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    let isDarkMode = false;
    
    function loadTheme() {
        try {
            const storedTheme = localStorage.getItem('theme');
            if (storedTheme === 'dark') {
                isDarkMode = true;
                document.body.classList.add('dark-mode');
            } else {
                isDarkMode = false;
                document.body.classList.remove('dark-mode');
            }
        } catch (error) {
            console.error("Gagal memuat tema:", error);
        }
    }
    
    function toggleTheme() {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.classList.add('dark-mode');
            try { localStorage.setItem('theme', 'dark'); } catch (e) { console.error(e); }
        } else {
            document.body.classList.remove('dark-mode');
            try { localStorage.setItem('theme', 'light'); } catch (e) { console.error(e); }
        }
    }
    
    themeToggleBtn.addEventListener('click', toggleTheme);
    loadTheme();

    // --- 2. Logika Carousel ---

    // Ambil elemen DOM
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    const dotsContainer = document.getElementById('carousel-dots');
    const carouselContainer = document.getElementById('carousel-container'); // Untuk pause-on-hover

    if (slides.length === 0) return; // Hentikan jika tidak ada slide

    // Atur state awal
    let currentIndex = 0;
    
    // (FITUR BARU) State untuk Autoplay
    let autoplayInterval = null;
    const autoplayDelay = 5000; // 5 detik

    // Buat Dots (Indikator Titik)
    slides.forEach((slide, index) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        
        dot.addEventListener('click', () => {
            goToSlide(index);
            // (FITUR BARU) Reset timer autoplay saat dot diklik
            stopAutoplay();
            startAutoplay();
        });
        
        dotsContainer.appendChild(dot);
    });
    
    const dots = Array.from(dotsContainer.children);

    // Fungsi utama untuk menggerakkan slide
    function goToSlide(targetIndex) {
        
        // (FITUR BARU) Logika Looping
        if (targetIndex < 0) {
            targetIndex = slides.length - 1;
        } else if (targetIndex >= slides.length) {
            targetIndex = 0;
        }

        // Geser track
        track.style.transform = 'translateX(-' + targetIndex * 100 + '%)';
        
        // Update state
        currentIndex = targetIndex;
        
        // Update UI (Tombol dan Dots)
        updateUI();
    }

    // Fungsi untuk memperbarui tampilan dots
    function updateUI() {
        // Update Dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
        
        // (FITUR BARU) Logika disabled dihapus karena looping
        // prevBtn.disabled = (currentIndex === 0);
        // nextBtn.disabled = (currentIndex === slides.length - 1);
    }

    // --- 3. (FITUR BARU) Logika Autoplay ---
    function startAutoplay() {
        // Hentikan dulu jika sudah ada
        clearInterval(autoplayInterval);
        
        autoplayInterval = setInterval(() => {
            goToSlide(currentIndex + 1); // Panggil goToSlide, dia sudah handle looping
        }, autoplayDelay);
    }

    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    // --- 4. (FITUR BARU) Logika Keyboard Nav ---
    function handleKeyNav(e) {
        if (e.key === 'ArrowRight') {
            goToSlide(currentIndex + 1);
            stopAutoplay(); // Reset timer saat user navigasi manual
            startAutoplay();
        } else if (e.key === 'ArrowLeft') {
            goToSlide(currentIndex - 1);
            stopAutoplay(); // Reset timer saat user navigasi manual
            startAutoplay();
        }
    }

    // --- 5. Event Listeners ---
    
    // Tombol Next (dengan reset autoplay)
    nextBtn.addEventListener('click', () => {
        goToSlide(currentIndex + 1);
        stopAutoplay();
        startAutoplay();
    });

    // Tombol Previous (dengan reset autoplay)
    prevBtn.addEventListener('click', () => {
        goToSlide(currentIndex - 1);
        stopAutoplay();
        startAutoplay();
    });
    
    // (FITUR BARU) Listener untuk Autoplay (Pause on Hover)
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', startAutoplay);
    
    // (FITUR BARU) Listener untuk Keyboard
    window.addEventListener('keydown', handleKeyNav);

    // Setel ulang lebar slide jika window di-resize
    window.addEventListener('resize', () => {
        goToSlide(currentIndex);
    });

    // --- 6. Inisialisasi ---
    updateUI(); // Set state awal
    startAutoplay(); // (FITUR BARU) Mulai autoplay saat halaman dimuat

});