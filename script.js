// 1. NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// 2. FADE-UP SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// 3. CAROUSEL MOCKUP
const track = document.querySelector('.carousel-track');
if (track) {
    const slides = Array.from(track.children);
    const nextButton = document.querySelector('.carousel-button.next');
    const prevButton = document.querySelector('.carousel-button.prev');
    let currentIndex = 0;

    function updateCarousel() {
        if (!slides[0]) return;
        const slideWidth = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    nextButton.addEventListener('click', () => {
        currentIndex = (currentIndex === slides.length - 1) ? 0 : currentIndex + 1;
        updateCarousel();
    });

    prevButton.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? slides.length - 1 : currentIndex - 1;
        updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
}

// 4. CHART.JS (MEMANGGIL 2 GRAFIK DENGAN PELACAK ERROR)
document.addEventListener("DOMContentLoaded", function() {
    const canvas1 = document.getElementById('myChart');
    const canvas2 = document.getElementById('myChart2');
    
    if (canvas1 || canvas2) {
        let myChart1;
        let myChart2;

        Chart.defaults.font.family = "'JetBrains Mono', monospace";
        Chart.defaults.color = '#8A8B9E'; 

        function fetchDataAndUpdateCharts() {
            const targetUrl = window.location.pathname + '?ambil_data=ya';

            fetch(targetUrl)
                .then(async response => {
                    // Trik Pelacak Error: Kita baca jawaban PHP sebagai teks biasa dulu
                    const textData = await response.text(); 
                    try {
                        const jsonData = JSON.parse(textData); // Coba ubah jadi JSON
                        return jsonData;
                    } catch (err) {
                        // Jika gagal, berarti PHP mengirim pesan Error. Kita cetak ke Console!
                        console.error("🚨 PHP MENGIRIM ERROR, BUKAN DATA JSON! Isinya adalah:");
                        console.error(textData); 
                        throw new Error("Gagal membaca data dari Database.");
                    }
                })
                .then(data => {
                    // GRAFIK 1
                    if (canvas1) {
                        const ctx1 = canvas1.getContext('2d');
                        if (!myChart1) {
                            myChart1 = new Chart(ctx1, {
                                type: "line",
                                data: {
                                    labels: data.grafik1.labels,
                                    datasets: [{
                                        label: 'Jumlah Customer',
                                        fill: true,
                                        lineTension: 0.4, 
                                        backgroundColor: "rgba(255, 107, 107, 0.15)", 
                                        borderColor: "#FF6B6B",
                                        borderWidth: 3,
                                        pointBackgroundColor: "#1E1E24",
                                        pointBorderColor: "#FF6B6B",
                                        pointBorderWidth: 2,
                                        pointRadius: 4,
                                        data: data.grafik1.data
                                    }]
                                },
                                options: {
                                    responsive: true,
                                    maintainAspectRatio: false, // Kita buat false agar memenuhi kotak
                                    plugins: { 
                                        legend: { display: false },
                                        title: { display: true, text: 'Customer vs. Year', color: '#EEEEF0', font: {size: 16} }
                                    },
                                    scales: {
                                        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, beginAtZero: true },
                                        x: { grid: { display: false } }
                                    }
                                }
                            });
                        } else {
                            myChart1.data.labels = data.grafik1.labels;
                            myChart1.data.datasets[0].data = data.grafik1.data;
                            myChart1.update();
                        }
                    }

                    // GRAFIK 2
                    if (canvas2) {
                        const ctx2 = canvas2.getContext('2d');
                        if (!myChart2) {
                            myChart2 = new Chart(ctx2, {
                                type: "bar", 
                                data: {
                                    labels: data.grafik2.labels,
                                    datasets: [{
                                        label: 'Value',
                                        backgroundColor: "#FF6B6B", 
                                        borderColor: "#fd4545",
                                        borderWidth: 2,
                                        borderRadius: 6,
                                        data: data.grafik2.data
                                    }]
                                },
                                options: {
                                    responsive: true,
                                    maintainAspectRatio: false, // Kita buat false agar memenuhi kotak
                                    plugins: { 
                                        legend: { display: false },
                                        title: { display: true, text: 'Statistik Perbandingan', color: '#EEEEF0', font: {size: 16} }
                                    },
                                    scales: {
                                        y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, beginAtZero: true },
                                        x: { grid: { display: false } }
                                    }
                                }
                            });
                        } else {
                            myChart2.data.labels = data.grafik2.labels;
                            myChart2.data.datasets[0].data = data.grafik2.data;
                            myChart2.update();
                        }
                    }
                    
                })
                .catch(error => { /* Error sudah dicatat di atas */ });
        }

        fetchDataAndUpdateCharts();
        setInterval(fetchDataAndUpdateCharts, 5000); 
    }
});

document.addEventListener("DOMContentLoaded", function() {
    const formKontak = document.getElementById('formKontak');
    const notifPesan = document.getElementById('notifPesan');

    if (formKontak) {
        formKontak.addEventListener('submit', function(e) {
            e.preventDefault(); // Mencegah halaman berkedip/refresh

            // Mengambil semua isian dari form
            const formData = new FormData(this);
            const tombol = this.querySelector('button');
            const textAsli = tombol.innerText;
            
            // Animasi tombol sedang mengirim
            tombol.innerText = "Sending...";
            tombol.disabled = true;
            tombol.style.opacity = "0.7";

            // Mengirim data ke PHP
            fetch('?kirim_pesan=ya', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                notifPesan.style.display = 'block';
                if (data.status === 'sukses') {
                    notifPesan.style.color = '#22C55E'; // Warna hijau success
                    notifPesan.innerText = data.pesan;
                    formKontak.reset(); // Kosongkan form otomatis
                } else {
                    notifPesan.style.color = '#FF6B6B'; // Warna merah error
                    notifPesan.innerText = data.pesan;
                }
            })
            .catch(error => {
                notifPesan.style.display = 'block';
                notifPesan.style.color = '#FF6B6B';
                notifPesan.innerText = "Gagal memproses data. Cek Console!";
                console.error("Terjadi kesalahan saat fetch:", error);
            })
            .finally(() => {
                // Kembalikan tombol seperti semula
                tombol.innerText = textAsli;
                tombol.disabled = false;
                tombol.style.opacity = "1";
                
                // Hilangkan teks notifikasi setelah 5 detik
                setTimeout(() => { 
                    notifPesan.style.display = 'none'; 
                }, 5000);
            });
        });
    }
});