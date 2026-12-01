const player = document.querySelector(".player");
const video = player.querySelector(".viewer");
const progress = player.querySelector(".progress");
const progressBar = player.querySelector(".progress__filled");
const toggle = player.querySelector(".toggle"); //off on
const skipButtons = player.querySelectorAll("[data-skip]"); //-10s +25s
const ranges = player.querySelectorAll(".player__slider"); //sliders foe speed and volumw

function togglePlay() {
    //можно и так, но менее читабельно
    // const method=video.paused?"play":"pause";
    // video[method]();
    if (video.paused) {
        video.play();
    } else {
        video.pause();
    }
}

function updateButton() {
    toggle.innerText = this.paused ? "▶" : "❚❚";
}
video.addEventListener("click", togglePlay);
video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);
toggle.addEventListener("click", togglePlay);

function skip() {
    video.currentTime += parseFloat(this.dataset.skip);
}
skipButtons.forEach(button => button.addEventListener("click", skip));


function handleRangeUpdate() {
    video[this.name] = this.value;
    console.log(this.value);
}
ranges.forEach(range => range.addEventListener("change", handleRangeUpdate));


function handleProgress() {
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.flexBasis = `${percent}%`;
}
video.addEventListener("timeupdate", handleProgress);

let mouseDown = false;
function scrub(e) {
    const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
    video.currentTime = scrubTime;
}
progress.addEventListener("click", scrub);
progress.addEventListener("mousedown", () => mouseDown = true);
progress.addEventListener("mouseup", () => mouseDown = false);
progress.addEventListener("mousemove", (e) => { mouseDown && scrub(e) });


