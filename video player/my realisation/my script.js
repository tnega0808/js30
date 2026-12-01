"use strict"
let stop = false;
function playPause() {
    stop = !stop;
    if (stop) {
        video.pause();
        toggle.innerText = "▶"
    } else {
        video.play();
        toggle.innerText = "❚❚"
    }
}
const video = document.querySelector(".viewer")
console.dir(video);
const toggle = document.querySelector(".toggle");
toggle.addEventListener('click', playPause);
video.addEventListener("click", playPause);


// document.addEventListener('keydown', (event) => {
//     if (event.code === 'Space') {
//         playPause();
//     }
// });


function rangeHandler() {
    // console.log(this.value);
    // console.log(this);
    video[this.name] = this.value;
}
const ranges = document.querySelectorAll(".player__slider");
ranges.forEach(range => range.addEventListener("change", rangeHandler));


function jumpVideo() {
    video.currentTime += Number(this.dataset.skip);
}
const playerButtons = document.querySelectorAll(".jump");
playerButtons.forEach(button => button.addEventListener("click", jumpVideo));
// console.log(playerButtons)


function fullHandler() {
    isFull = !isFull;
    if (isFull) {
        console.log("full");
        video.videoHeight = screen.height;
        video.videoWidth = screen.width;
        ;
    } else {
        console.log("no full");
    }
}
// const fullButton = document.querySelector(".full");
// let isFull = false;
// fullButton.addEventListener("click", fullHandler);

const progress = document.querySelector(".progress");
const progressBar = document.querySelector(".progress__filled");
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
