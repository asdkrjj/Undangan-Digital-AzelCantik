// =========================================================================
// 1. LOGIKA UTAMA FORM RSVP (POP-UP DENGAN FLEXBOX DISPLAY)
// =========================================================================
document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const attendance = document.getElementById('attendance').value;

    if (attendance === '') {
        alert('Silakan pilih apakah Anda akan hadir atau tidak.');
        return;
    }

    const modal = document.getElementById('thankYouModal');
    modal.style.display = 'flex'; // Menggunakan flex agar mengikuti layout centering baru di CSS

    document.getElementById('closeModal').onclick = function() {
        modal.style.display = 'none';
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
    
    document.getElementById('rsvpForm').reset();
});

// =========================================================================
// 2. FITUR ANIMASI SCROLL OPTIMIZED (UNOBSERVE AFTER INTERSECT)
// =========================================================================
const observerOptions = { threshold: 0.05 };
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.event-details, .rsvp, .couple').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(15px)';
    el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    observer.observe(el);
});

// =========================================================================
// 3. LOGIKA HITUNG MUNDUR (COUNTDOWN)
// =========================================================================
function updateCountdown() {
    // Perbaikan: 'Maret' diubah menjadi 'March' (Bahasa Inggris) agar kompatibel di semua browser/HP
    const targetDate = new Date('March 18, 2026 08:00:00').getTime();
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
        document.getElementById('countdown').innerHTML = "<h4>Acara Dimulai!</h4>";
        return;
    }

    const msInSecond = 1000;
    const msInMinute = 60 * msInSecond;
    const msInHour = 60 * msInMinute;
    const msInDay = 24 * msInHour;
    const msInMonth = 30.44 * msInDay;

    const months = Math.floor(diff / msInMonth);
    const days = Math.floor((diff % msInMonth) / msInDay);
    const hours = Math.floor((diff % msInDay) / msInHour);
    const minutes = Math.floor((diff % msInHour) / msInMinute);
    const seconds = Math.floor((diff % msInMinute) / msInSecond);

    document.getElementById('months').innerText = months;
    document.getElementById('days').innerText = days;
    document.getElementById('hours').innerText = hours;
    document.getElementById('minutes').innerText = minutes;
    document.getElementById('seconds').innerText = seconds;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// =========================================================================
// 4. KONTROL AUDIO & OVERLAY UTAMA
// =========================================================================
const audio = document.getElementById('myAudio');
const startBtn = document.getElementById('startButton');
const overlay = document.getElementById('overlay');
const musicBtn = document.getElementById('musicControl');
const musicIcon = document.getElementById('musicIcon');

startBtn.addEventListener('click', () => {
    audio.play().catch(err => console.log("Playback dicegah:", err));
    overlay.style.display = 'none';
});

musicBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        musicIcon.innerText = '🎵';
    } else {
        audio.pause();
        musicIcon.innerText = '🔇';
    }
});
