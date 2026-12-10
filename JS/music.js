const music = new Howl({
    src: ['misc/music/after-hours-track.mp3'],
    loop: true,
    volume: 0,
});

const musicBtn = document.querySelector('#musicBtn');
const buttonText = document.querySelector('#musicText');
const buttonIcon = document.querySelector('.ph-speaker-slash');

musicBtn.addEventListener('click', () => {
    if (!music.playing()) {
        buttonText.textContent = 'Pausar Musica'
        buttonIcon.classList.remove('ph-speaker-slash');
        buttonIcon.classList.add('ph-speaker-high');
        music.play();
        music.fade(music.volume(), 1, 2000)
    } else {
        buttonText.textContent = "Reanudar Musica";
        buttonIcon.classList.remove('ph-speaker-high');
        buttonIcon.classList.add('ph-speaker-slash');
        music.fade(music.volume(), 0, 800);
        music.once('fade', () => {
            music.pause();
        })
    }
})

