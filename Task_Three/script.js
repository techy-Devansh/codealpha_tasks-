const songs = [
  { title: "Song One", artist: "T. Schürger", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Song Two", artist: "T. Schürger", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Song Three", artist: "T. Schürger", src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

const $ = (id) => document.getElementById(id);
const audio = $("audio");
let index = 0;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const s = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${Math.floor(seconds / 60)}:${s}`;
}

function loadSong(i) {
  index = (i + songs.length) % songs.length;
  audio.src = songs[index].src;
  $("title").textContent = songs[index].title;
  $("artist").textContent = songs[index].artist;
  $("progress").value = 0;
  $("current").textContent = $("duration").textContent = "0:00";
  document.querySelectorAll("#playlist button").forEach((button, n) => {
    button.classList.toggle("active", n === index);
  });
}

function playSong(i) {
  loadSong(i);
  audio.play();
}

songs.forEach((song, i) => {
  const item = document.createElement("li");
  const button = document.createElement("button");
  button.textContent = song.title;
  button.onclick = () => playSong(i);
  item.appendChild(button);
  $("playlist").appendChild(item);
});

$("play").onclick = () => (audio.paused ? audio.play() : audio.pause());
$("prev").onclick = () => playSong(index - 1);
$("next").onclick = () => playSong(index + 1);

audio.onplay = () => ($("play").textContent = "Pause");
audio.onpause = () => ($("play").textContent = "Play");
audio.onloadedmetadata = () => ($("duration").textContent = formatTime(audio.duration));
audio.ontimeupdate = () => {
  $("current").textContent = formatTime(audio.currentTime);
  $("progress").value = (audio.currentTime / audio.duration) * 100 || 0;
};
audio.onended = () => {
  if ($("autoplay").checked) playSong(index + 1);
};

$("progress").oninput = (e) => {
  if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration;
};
$("volume").oninput = (e) => (audio.volume = e.target.value);

audio.volume = $("volume").value;
loadSong(0);