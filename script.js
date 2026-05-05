let play = document.getElementById('play');
let progressBar = document.getElementById('progressBar');
let audio = new Audio('Audio/1.mp3');

let currentSong = 1;

play.addEventListener('click', () => {
    if (audio.paused || audio.currentTime == 0) {
        audio.play();
        play.classList.remove('fa-circle-play');
        play.classList.add('fa-circle-pause');
    } else {
        audio.pause();
        play.classList.remove('fa-circle-pause');
        play.classList.add('fa-circle-play');
    }
});

audio.addEventListener('timeupdate', () => {
    let progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
    progressBar.style.background = `linear-gradient(to right, #21a600ff ${progress}%, #333 ${progress}%)`;
})

progressBar.addEventListener('input', function () {
    let value = this.value;
    this.style.background = `linear-gradient(to right, #21a600ff ${value}%, #333 ${value}%)`;
    audio.currentTime = (progressBar.value * audio.duration) / 100;
});

let playMusic = Array.from(document.getElementsByClassName('playMusic'));

makeAllPlay = () => {
    playMusic.forEach((element) => {
        element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
    })
}

playMusic.forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlay();
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
        play.classList.remove('fa-circle-play');
        play.classList.add('fa-circle-pause');

        index = parseInt(e.target.id);
        currentSong = index;
        audio.src = `Audio/${index}.mp3`;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
    })
});

let allMusic = Array.from(document.getElementsByClassName('music-card'));

songs = [
    { songName: 'Tena - Hean Te (ហ៊ានទេ)', songDes: 'This is the description for Tena - Hean Te (ហ៊ានទេ)', songImage: 'Images/Hean.jpg', songPath: 'Audio/1.mp3' },
    { songName: 'Tena - My Love ', songDes: 'This is the description for Tena - My Love ', songImage: 'Images/2.jpg', songPath: 'Audio/2.mp3' },
    { songName: 'អាចទេផ្ដើមស្នេហ៍ជាថ្មី - ឆន សុវណ្ណារាជ', songDes: 'This is the description for អាចទេផ្ដើមស្នេហ៍ជាថ្មី - ឆន សុវណ្ណារាជ', songImage: 'Images/3.jpg', songPath: 'Audio/3.mp3' },
    { songName: 'យល់សប្ដិម្ដងទៀតបានទេ? - ឆន សុវណ្ណារាជ', songDes: 'This is the description for យល់សប្ដិម្ដងទៀតបានទេ? | ឆន សុវណ្ណារាជ', songImage: 'Images/4.jpg', songPath: 'Audio/4.mp3' },
    { songName: 'SNEHA (Remix) - 2MDIE & TEY ', songDes: 'This is the description for SNEHA (Remix)', songImage: 'Images/5.jpg', songPath: 'Audio/5.mp3' },
    { songName: 'Dave, Tems - Raindance', songDes: 'This is the description for Raindance', songImage: 'Images/6.jpg', songPath: 'Audio/6.mp3' },
    { songName: 'JUMNED X NIGHTEE - LIKE THIS LIKE THAT', songDes: 'This is the description for LIKE THIS LIKE THAT', songImage: 'Images/7.jpg', songPath: 'Audio/7.mp3' },
    { songName: 'The 1975 - About You', songDes: 'This is the description for About You', songImage: 'Images/8.jpg', songPath: 'Audio/8.mp3' },
    { songName: 'See You Again (feat. Kali Uchis)', songDes: 'This is the description for See You Again', songImage: 'Images/9.jpg', songPath: 'Audio/9.mp3' },
    { songName: 'She & Him - I Thought I Saw Your Face Today', songDes: 'This is the description for She & Him', songImage: 'Images/10.jpg', songPath: 'Audio/10.mp3' },
    { songName: 'Risk It All', songDes: 'This is the description for Risk It All', songImage: 'Images/11.jpg', songPath: 'Audio/11.mp3' },
    { songName: 'Nothin on You (BoB feat. Bruno Mars)', songDes: 'This is the description for Nothin on You', songImage: 'Images/12.jpg', songPath: 'Audio/12.mp3' },
    { songName: 'Justin Bieber - Beauty And A Beat ft. Nicki Minaj', songDes: 'This is the description for Beauty And A Beat', songImage: 'Images/13.jpg', songPath: 'Audio/13.mp3' },
    { songName: 'That Should Be Me', songDes: 'This is the description for That Should Be Me', songImage: 'Images/14.jpg', songPath: 'Audio/14.mp3' },
    { songName: 'Favorite Girl - Justin Bieber', songDes: 'This is the description for Favorite Girl', songImage: 'Images/15.jpg', songPath: 'Audio/15.mp3' },
    { songName: 'Like Him - Tyler, The Creator - Lola Young', songDes: 'This is the description for Like Him', songImage: 'Images/16.jpg', songPath: 'Audio/16.mp3' },
    { songName: 'No. 1 Party Anthem - Arctic Monkeys', songDes: 'This is the description for No. 1 Party Anthem', songImage: 'Images/17.jpg', songPath: 'Audio/17.mp3' },
    { songName: 'Daniel Caesar - Always', songDes: 'This is the description for Always', songImage: 'Images/18.jpg', songPath: 'Audio/18.mp3' }
]

order = [...songs];

allMusic.forEach((element, i) => {
    element.getElementsByTagName('img')[0].src = songs[i].songImage;
    element.getElementsByClassName('img-title')[0].innerText = songs[i].songName;
    element.getElementsByClassName('img-description')[0].innerText = songs[i].songDes;
});

let shuffle = document.getElementById('shuffle');
let repeat = document.getElementById('repeat');
let nowBar = document.querySelector('.now-bar');

let songOnRepeat = false;
let songOnShuffle = false;

function shuffleSongs (originalOrder) {
    order = [...originalOrder];
    for(i = order.length - 1; i > 0; i--){
        let j = Math.floor((Math.random) * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}

shuffle.addEventListener('click', () => {
    if(!songOnShuffle) {
        songOnShuffle = true;
        songOnRepeat = false;
        shuffle.classList.add('active');
        repeat.classList.remove('active');

        order = shuffleSongs(songs);
    } else {
        songOnShuffle = false;
        shuffle.classList.remove('active');

        order = songs;
    }
});

repeat.addEventListener('click', () => {
    if(!songOnRepeat) {
        songOnRepeat = true;
        songOnShuffle = false;
        repeat.classList.add('active');
        shuffle.classList.remove('active');
    } else {
        songOnRepeat = false;
        repeat.classList.remove('active');
    }
})

playNextSong = () => {
    if(!songOnRepeat){
        let nextSong = (currentSong + 1) % playMusic.length;
        currentSong = nextSong == 0 ? 18 : nextSong;
    
        audio.src = order[currentSong-1].songPath;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
    } else {
        audio.src = order[currentSong-1].songPath;
        audio.currentTime = 0;
        audio.play();
        updateNowBar();
    }
}

playPrevSong = () => {
    let prevSong = (currentSong - 1);
    currentSong = prevSong == 0 ? 18 : prevSong;
    audio.src = `Audio/${currentSong}.mp3`;
    audio.currentTime = 0;
    audio.play();
    updateNowBar();
}

function updateNowBar () {
    nowBar.getElementsByTagName('img')[0].src = order[currentSong-1].songImage;
    nowBar.getElementsByClassName('img-title-info')[0].innerText = order[currentSong-1].songName;
    nowBar.getElementsByClassName('img-des-info')[0].innerText = order[currentSong-1].songDes;
}

forward = document.getElementById('forward');
backward = document.getElementById('backward');

forward.addEventListener('click', () => {
    playNextSong();
})

audio.addEventListener('ended', () => {
    playNextSong();
})

backward.addEventListener('click', () => {
    playPrevSong();
});

