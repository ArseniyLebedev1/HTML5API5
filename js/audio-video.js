const audio = document.getElementById("audio")
const video = document.getElementById("video")

function playAudio() {
  audio.play()
}

function pauseAudio() {
  audio.pause()
}

function changeVolume(value) {
  audio.volume = value
}
