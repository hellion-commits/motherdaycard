// Mother's Day Card Script

document.addEventListener('DOMContentLoaded', function() {
    const flowersBtn = document.getElementById('flowers-btn');
    const letterBtn = document.getElementById('letter-btn');
    const giftDisplay = document.getElementById('gift-display');
    const bgMusic = document.getElementById('bg-music');

    function showGift(giftType) {
        giftDisplay.innerHTML = '';
        giftDisplay.classList.remove('show');

        setTimeout(() => {
            if (giftType === 'flowers') {
                giftDisplay.innerHTML = `
                    <div class="bouquet">
                        <div class="flower">🌸</div>
                        <div class="flower">🌺</div>
                        <div class="flower">🌷</div>
                        <div class="flower">🌹</div>
                        <div class="flower">🌻</div>
                    </div>
                    <p style="margin-top: 20px; font-size: 1.2em; color: #4a90e2;">A bouquet of love and appreciation just for you, Mom.</p>
                `;
            } else if (giftType === 'letter') {
                giftDisplay.innerHTML = `
                    <div class="letter">
                        Dear Mom,<br><br>
                        Thank you for your endless love, care, and sacrifices. You mean everything to me.
                    </div>
                `;
            }
            giftDisplay.classList.add('show');
        }, 100);
    }

    flowersBtn.addEventListener('click', () => showGift('flowers'));
    letterBtn.addEventListener('click', () => showGift('letter'));

    const musicBtn = document.createElement('button');
    musicBtn.innerHTML = '🎵 Play Music';
    musicBtn.style.position = 'fixed';
    musicBtn.style.bottom = '20px';
    musicBtn.style.right = '20px';
    musicBtn.style.background = '#ffeaa7';
    musicBtn.style.border = 'none';
    musicBtn.style.borderRadius = '50%';
    musicBtn.style.width = '60px';
    musicBtn.style.height = '60px';
    musicBtn.style.cursor = 'pointer';
    musicBtn.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
    musicBtn.style.fontSize = '1.5em';
    musicBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.innerHTML = '🔇 Pause';
        } else {
            bgMusic.pause();
            musicBtn.innerHTML = '🎵 Play';
        }
    });
    document.body.appendChild(musicBtn);
});