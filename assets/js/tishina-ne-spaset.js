const listAudio = [
    {
        name: "Интро",
        file: "./assets/music/tishina-ne-spaset/1.Интро.mp3",
        duration: "00:32"
    },
    {
        name: "БИТУМ",
        file: "./assets/music/tishina-ne-spaset/2. БИТУМ.mp3",
        duration: "04:39"
    },
    {
        name: "Александрия",
        file: "./assets/music/tishina-ne-spaset/3. Александрия.mp3",
        duration: "03:44"
    },
    {
        name: "Я люблю",
        file: "./assets/music/tishina-ne-spaset/4. Я люблю.mp3",
        duration: "00:17"
    },
    {
        name: "Той одной",
        file: "./assets/music/tishina-ne-spaset/5. Той одной.mp3",
        duration: "03:01"
    },
    {
        name: "Фристайл",
        file: "./assets/music/tishina-ne-spaset/6. Фристайл.mp3",
        duration: "03:44"
    },
    {
        name: "Дизориентация",
        file: "./assets/music/tishina-ne-spaset/7. Дизориентация.mp3",
        duration: "03:41"
    },
    {
        name: "Ответ",
        file: "./assets/music/tishina-ne-spaset/8. Ответ.mp3",
        duration: "05:07"
    },
    {
        name: "268",
        file: "./assets/music/tishina-ne-spaset/9. 268.mp3",
        duration: "00:40"
    },
    {
        name: "Ксерокс",
        file: "./assets/music/tishina-ne-spaset/10. Ксерокс.mp3",
        duration: "04:01"
    },
    {
        name: "Самообман",
        file: "./assets/music/tishina-ne-spaset/11. Самообман.mp3",
        duration: "00:35"
    },
    {
        name: "Фристайл (mix)",
        file: "./assets/music/tishina-ne-spaset/12. Фристайл (mix).mp3",
        duration: "03:15"
    },
    {
        name: "Луна",
        file: "./assets/music/tishina-ne-spaset/13. Луна.mp3",
        duration: "05:03"
    },
    {
        name: "Если ты есть",
        file: "./assets/music/tishina-ne-spaset/14. Если ты есть.mp3",
        duration: "00:45"
    },
    {
        name: "Власть",
        file: "./assets/music/tishina-ne-spaset/15. Власть.mp3",
        duration: "06:00"
    },
    {
        name: "Наши имена",
        file: "./assets/music/tishina-ne-spaset/16. Наши имена.mp3",
        duration: "07:34"
    },
    {
        name: "Грусть",
        file: "./assets/music/tishina-ne-spaset/17. Грусть.mp3",
        duration: "03:01"
    },
    {
        name: "MEGAMIX",
        file: "./assets/music/tishina-ne-spaset/18. MEGAMIX.mp3",
        duration: "03:25"
    }
];

let indexAudio = 0;
let currentAudio = null;
let sourceAudio = null;
let titleEl = null;
let timerEl = null;
let durationEl = null;
let barProgress = null;
let progressbar = null;

function createTrackItem(index, name, duration, link) {
    const playlistCtn = document.querySelector(".playlist-ctn");
    if (!playlistCtn) return;

    const trackItem = document.createElement('div');
    trackItem.className = "playlist-track-ctn";
    trackItem.id = "ptc-" + index;
    trackItem.dataset.index = index;
    playlistCtn.appendChild(trackItem);

    const playBtnItem = document.createElement('div');
    playBtnItem.className = "playlist-btn-play";
    playBtnItem.id = "pbp-" + index;
    trackItem.appendChild(playBtnItem);

    const btnImg = document.createElement('i');
    btnImg.className = "fas fa-play";
    btnImg.id = "p-img-" + index;
    playBtnItem.appendChild(btnImg);

    const trackInfoItem = document.createElement('div');
    trackInfoItem.className = "playlist-info-track";
    trackInfoItem.textContent = name;
    trackItem.appendChild(trackInfoItem);

    const trackDurationItem = document.createElement('div');
    trackDurationItem.className = "playlist-duration";
    trackDurationItem.textContent = duration;
    trackItem.appendChild(trackDurationItem);

    const trackDownload = document.createElement('div');
    trackDownload.innerHTML = `<a href="${link}" download>
                                <i class='fas fa-download'
                                    style='padding-top: 7px;
                                    padding-bottom: 7px;
                                    color: #fdfdfd;
                                    font-size: 14px;
                                    pointer-events: none;'></i></a>`;
    trackItem.appendChild(trackDownload);
}

function loadNewTrack(index) {
    const targetIndex = Number(index);
    if (!listAudio[targetIndex] || !currentAudio || !sourceAudio) return;

    const oldIndex = indexAudio;
    indexAudio = targetIndex;

    sourceAudio.src = listAudio[indexAudio].file;
    if (titleEl) {
        titleEl.textContent = listAudio[indexAudio].name;
    }

    currentAudio.load();
    updateStylePlaylist(oldIndex, indexAudio);
    playAudio();
}

function getClickedElement(event) {
    if (event.target.closest('a')) return;

    const item = event.target.closest(".playlist-track-ctn");
    if (!item) return;

    const clickedIndex = Number(item.dataset.index);
    if (clickedIndex === indexAudio) {
        toggleAudio();
    } else {
        loadNewTrack(clickedIndex);
    }
}

function playAudio() {
    if (!currentAudio) return;

    const iconPlay = document.querySelector('#icon-play');
    const iconPause = document.querySelector('#icon-pause');
    const activeTrack = document.querySelector('#ptc-' + indexAudio);

    if (iconPlay) iconPlay.style.display = 'none';
    if (iconPause) iconPause.style.display = 'block';
    if (activeTrack) activeTrack.classList.add("active-track");

    playToPause(indexAudio);
    currentAudio.play();
}

function pauseAudio() {
    if (!currentAudio) return;

    const iconPlay = document.querySelector('#icon-play');
    const iconPause = document.querySelector('#icon-pause');

    if (iconPlay) iconPlay.style.display = 'block';
    if (iconPause) iconPause.style.display = 'none';

    pauseToPlay(indexAudio);
    currentAudio.pause();
}

function toggleAudio() {
    if (!currentAudio) return;

    if (currentAudio.paused) {
        playAudio();
    } else {
        pauseAudio();
    }
}

function onTimeUpdate() {
    if (!currentAudio) return;

    const t = currentAudio.currentTime || 0;
    if (timerEl) {
        timerEl.textContent = getMinutes(t);
    }
    setBarProgress();

    if (currentAudio.ended) {
        pauseAudio();
        if (indexAudio < listAudio.length - 1) {
            loadNewTrack(indexAudio + 1);
        }
    }
}

function setBarProgress() {
    if (!currentAudio || !barProgress || !currentAudio.duration) return;

    const progress = (currentAudio.currentTime / currentAudio.duration) * 100;
    barProgress.style.width = progress + "%";
}

function getMinutes(t) {
    if (!Number.isFinite(t) || t < 0) return "00:00";

    const totalSec = Math.floor(t);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;

    const minStr = min < 10 ? "0" + min : String(min);
    const secStr = sec < 10 ? "0" + sec : String(sec);
    return minStr + ":" + secStr;
}

function seek(event) {
    if (!currentAudio || !progressbar || !currentAudio.duration) return;

    const percent = event.offsetX / progressbar.offsetWidth;
    currentAudio.currentTime = percent * currentAudio.duration;
    if (barProgress) {
        barProgress.style.width = (percent * 100) + "%";
    }
}

function forward() {
    if (!currentAudio) return;
    currentAudio.currentTime = Math.min(currentAudio.duration || Infinity, currentAudio.currentTime + 5);
    setBarProgress();
}

function rewind() {
    if (!currentAudio) return;
    currentAudio.currentTime = Math.max(0, currentAudio.currentTime - 5);
    setBarProgress();
}

function next() {
    if (indexAudio < listAudio.length - 1) {
        loadNewTrack(indexAudio + 1);
    }
}

function previous() {
    if (indexAudio > 0) {
        loadNewTrack(indexAudio - 1);
    }
}

function updateStylePlaylist(oldIndex, newIndex) {
    const oldTrack = document.querySelector('#ptc-' + oldIndex);
    const newTrack = document.querySelector('#ptc-' + newIndex);

    if (oldTrack) oldTrack.classList.remove("active-track");
    pauseToPlay(oldIndex);

    if (newTrack) newTrack.classList.add("active-track");
    playToPause(newIndex);
}

function playToPause(index) {
    const ele = document.querySelector('#p-img-' + index);
    if (!ele) return;
    ele.classList.remove("fa-play");
    ele.classList.add("fa-pause");
}

function pauseToPlay(index) {
    const ele = document.querySelector('#p-img-' + index);
    if (!ele) return;
    ele.classList.remove("fa-pause");
    ele.classList.add("fa-play");
}

function toggleMute() {
    if (!currentAudio) return;

    const volUp = document.querySelector('#icon-vol-up');
    const volMute = document.querySelector('#icon-vol-mute');

    currentAudio.muted = !currentAudio.muted;

    if (currentAudio.muted) {
        if (volUp) volUp.style.display = "none";
        if (volMute) volMute.style.display = "block";
    } else {
        if (volMute) volMute.style.display = "none";
        if (volUp) volUp.style.display = "block";
    }
}

function initPlayer() {
    const playlistCtn = document.querySelector(".playlist-ctn");
    currentAudio = document.getElementById("myAudio");
    sourceAudio = document.querySelector('#source-audio');
    titleEl = document.querySelector('.title');
    timerEl = document.getElementsByClassName('timer')[0];
    durationEl = document.getElementsByClassName('duration')[0];
    barProgress = document.getElementById("myBar");
    progressbar = document.querySelector('#myProgress');

    if (!playlistCtn || !currentAudio || !sourceAudio) return;

    indexAudio = 0;
    playlistCtn.innerHTML = "";

    for (let i = 0; i < listAudio.length; i++) {
        createTrackItem(i, listAudio[i].name, listAudio[i].duration, listAudio[i].file);
    }

    sourceAudio.src = listAudio[indexAudio].file;
    if (titleEl) {
        titleEl.textContent = listAudio[indexAudio].name;
    }

    currentAudio.load();

    currentAudio.onloadedmetadata = function () {
        if (durationEl) {
            durationEl.textContent = getMinutes(currentAudio.duration);
        }
    };

    playlistCtn.addEventListener("click", getClickedElement);

    if (progressbar) {
        progressbar.addEventListener("click", seek);
    }
}
