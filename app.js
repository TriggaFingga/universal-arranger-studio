const genres = {
  pop: {
    name: "Pop",
    bpm: 104,
    key: "C",
    color: "#5dd7b7",
    desc: "清楚主歌副歌、穩定鼓組、明亮和弦。",
    chords: ["Cmaj7", "G", "Am7", "F"],
    tips: ["副歌打開 Hi-hat 與 Pad，讓空間瞬間變寬。", "主歌保留人聲位置，Lead 不要一直說話。", "第二段可加反拍吉他或合成器琶音。"],
    tracks: {
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      bass: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
      pad: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      lead: [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
    },
  },
  edm: {
    name: "EDM / House",
    bpm: 128,
    key: "F#",
    color: "#79b8ff",
    desc: "四拍底鼓、開放 Hi-hat、Drop 能量。",
    chords: ["F#m", "D", "A", "E"],
    tips: ["Drop 使用四拍底鼓與短 Bass，能量會很直接。", "Bridge 先拔掉 Kick，再用濾波慢慢推回來。", "Lead 可以做 Call and Response，避免一路轟到底。"],
    tracks: {
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      bass: [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
      pad: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      lead: [0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0],
    },
  },
  hiphop: {
    name: "Hip-Hop / Trap",
    bpm: 78,
    key: "D",
    color: "#bda7ff",
    desc: "半拍律動、808、碎拍 Hi-hat。",
    chords: ["Dm9", "Bbmaj7", "Gm7", "A7"],
    tips: ["Snare 固定在第 5 與第 13 格，半速感會穩。", "Bass 可用長音和少量切分，留重量給 808。", "Hi-hat 每 2 或 4 小節做一次短變化。"],
    tracks: {
      kick: [1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      bass: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0],
      pad: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      lead: [0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0],
    },
  },
  rock: {
    name: "Rock",
    bpm: 148,
    key: "E",
    color: "#ff8a7a",
    desc: "強背拍、八分推進、吉他式段落。",
    chords: ["E", "B", "C#m", "A"],
    tips: ["副歌讓 Snare 與 Crash 更滿，段落會自然放大。", "Verse 可只留 Kick、Hat、Bass，製造推進感。", "Bridge 用半拍或停頓，回副歌會更有衝擊。"],
    tracks: {
      kick: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      bass: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      pad: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      lead: [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0],
    },
  },
  latin: {
    name: "Latin / Reggaeton",
    bpm: 94,
    key: "A",
    color: "#ffc46b",
    desc: "Dembow 律動、切分低音、亮色打擊。",
    chords: ["Am", "G", "F", "E"],
    tips: ["Kick 與 Snare 保持 Dembow 骨架，其他聲部才好跳。", "Bass 優先跟鼓的切分走，不要把低頻塞滿。", "副歌可加入 Clave 或短銅管 Hook。"],
    tracks: {
      kick: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1],
      hat: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0],
      bass: [1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1],
      pad: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      lead: [0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0],
    },
  },
  jazz: {
    name: "Jazz / R&B",
    bpm: 88,
    key: "Bb",
    color: "#d9bf8f",
    desc: "延伸和弦、Swing、柔和低鼓。",
    chords: ["Bbmaj9", "Gm9", "Cm9", "F13"],
    tips: ["Swing 約 18% 到 28% 會比較自然。", "Bass 留空一點，和弦的空氣感會更漂亮。", "Lead 使用少量音符，讓旋律像對話。"],
    tracks: {
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      hat: [1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1],
      bass: [1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0],
      pad: [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      lead: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
    },
  },
};

const trackMeta = [
  { id: "kick", name: "Kick", type: "kick", color: "#ff6f61" },
  { id: "snare", name: "Snare / Clap", type: "snare", color: "#f4b860" },
  { id: "hat", name: "Hi-hat", type: "hat", color: "#f7d774" },
  { id: "bass", name: "Bass", type: "bass", color: "#5dd7b7" },
  { id: "pad", name: "Chords / Pad", type: "pad", color: "#79b8ff" },
  { id: "lead", name: "Lead / Hook", type: "lead", color: "#bda7ff" },
];

const keys = ["C", "C#", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];
const noteMap = {
  C: 261.63,
  "C#": 277.18,
  Db: 277.18,
  D: 293.66,
  Eb: 311.13,
  E: 329.63,
  F: 349.23,
  "F#": 369.99,
  G: 392,
  Ab: 415.3,
  A: 440,
  Bb: 466.16,
  B: 493.88,
};

let state = structuredClone(genres.pop);
let selectedGenre = "pop";
let currentStep = -1;
let timer = null;
let audioContext = null;

const $ = (selector) => document.querySelector(selector);
const tracksEl = $("#tracks");
const genreSelect = $("#genreSelect");
const keySelect = $("#keySelect");
const bpmInput = $("#bpmInput");
const swingInput = $("#swingInput");
const swingValue = $("#swingValue");
const bpmReadout = $("#currentBpmReadout");
const genrePill = $("#currentGenrePill");
const shareStatus = $("#shareStatus");

function init() {
  Object.entries(genres).forEach(([id, genre]) => {
    genreSelect.add(new Option(genre.name, id));
  });
  keys.forEach((key) => keySelect.add(new Option(key, key)));
  $("#stepNumbers").innerHTML = Array.from({ length: 16 }, (_, index) => `<span>${index + 1}</span>`).join("");

  renderGenreCards();
  renderTimeline();
  if (!loadSharedState()) {
    applyGenre("pop");
  }
  bindEvents();
}

function bindEvents() {
  genreSelect.addEventListener("change", (event) => applyGenre(event.target.value));
  bpmInput.addEventListener("input", () => {
    state.bpm = Number(bpmInput.value);
    bpmReadout.textContent = `${state.bpm} BPM`;
  });
  keySelect.addEventListener("change", () => (state.key = keySelect.value));
  swingInput.addEventListener("input", () => {
    state.swing = Number(swingInput.value);
    swingValue.textContent = `${Math.round(state.swing * 100)}%`;
  });
  $("#playBtn").addEventListener("click", play);
  $("#stopBtn").addEventListener("click", stop);
  $("#randomizeBtn").addEventListener("click", randomizePattern);
  $("#applyChordsBtn").addEventListener("click", applyChordsToPad);
  $("#shareBtn").addEventListener("click", copyShareLink);

  document.querySelectorAll("[data-section]").forEach((button) => {
    button.addEventListener("click", () => {
      $("#sectionSelect").value = button.dataset.section;
      renderTimeline();
    });
  });
}

function applyGenre(id) {
  selectedGenre = id;
  state = structuredClone(genres[id]);
  state.swing = id === "jazz" ? 0.22 : id === "hiphop" ? 0.08 : 0;
  genreSelect.value = id;
  bpmInput.value = state.bpm;
  keySelect.value = state.key;
  swingInput.value = state.swing;
  swingValue.textContent = `${Math.round(state.swing * 100)}%`;
  bpmReadout.textContent = `${state.bpm} BPM`;
  genrePill.textContent = `${state.name} Session`;
  setAccent(state.color);
  renderGenreCards();
  renderTracks();
  renderChords();
  renderTips();
  renderTimeline();
}

function applyStateFromData(data) {
  selectedGenre = data.genre && genres[data.genre] ? data.genre : "pop";
  const base = structuredClone(genres[selectedGenre]);
  state = {
    ...base,
    bpm: Number(data.bpm) || base.bpm,
    key: keys.includes(data.key) ? data.key : base.key,
    swing: Number.isFinite(Number(data.swing)) ? Number(data.swing) : 0,
    tracks: sanitizeTracks(data.tracks, base.tracks),
  };
  genreSelect.value = selectedGenre;
  bpmInput.value = state.bpm;
  keySelect.value = state.key;
  swingInput.value = state.swing;
  swingValue.textContent = `${Math.round(state.swing * 100)}%`;
  bpmReadout.textContent = `${state.bpm} BPM`;
  genrePill.textContent = `${state.name} Shared Session`;
  setAccent(state.color);
  renderGenreCards();
  renderTracks();
  renderChords();
  renderTips();
  renderTimeline();
  shareStatus.textContent = "已載入作品連結，可以直接按播放試聽。";
}

function sanitizeTracks(sharedTracks, fallbackTracks) {
  const tracks = structuredClone(fallbackTracks);
  if (!sharedTracks || typeof sharedTracks !== "object") return tracks;
  Object.keys(tracks).forEach((track) => {
    if (!Array.isArray(sharedTracks[track]) || sharedTracks[track].length !== 16) return;
    tracks[track] = sharedTracks[track].map((value) => (value ? 1 : 0));
  });
  return tracks;
}

function setAccent(hex) {
  document.documentElement.style.setProperty("--accent", hex);
  document.documentElement.style.setProperty("--accent-rgb", hexToRgb(hex));
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  const bigint = Number.parseInt(value, 16);
  return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`;
}

function renderGenreCards() {
  $("#genreCards").innerHTML = Object.entries(genres)
    .map(
      ([id, genre]) => `
        <div class="genre-card ${id === selectedGenre ? "active" : ""}" style="--genre-color:${genre.color}" data-genre="${id}">
          <strong>${genre.name}</strong>
          <span>${genre.desc}</span>
        </div>
      `,
    )
    .join("");

  document.querySelectorAll("[data-genre]").forEach((card) => {
    card.addEventListener("click", () => applyGenre(card.dataset.genre));
  });
}

function renderTracks() {
  tracksEl.innerHTML = trackMeta
    .map(
      (track) => `
        <div class="track">
          <div class="track-meta">
            <span class="track-dot" style="background:${track.color}; color:${track.color}"></span>
            <span class="track-name">${track.name}</span>
          </div>
          <div class="track-row">
            ${state.tracks[track.id]
              .map(
                (on, step) => `
                  <button
                    class="step ${on ? "on" : ""}"
                    style="--track-color:${track.color}"
                    data-track="${track.id}"
                    data-step="${step}"
                    aria-label="${track.name} step ${step + 1}"
                  ></button>
                `,
              )
              .join("")}
          </div>
        </div>
      `,
    )
    .join("");

  document.querySelectorAll(".step").forEach((step) => {
    step.addEventListener("click", () => {
      const track = step.dataset.track;
      const index = Number(step.dataset.step);
      state.tracks[track][index] = state.tracks[track][index] ? 0 : 1;
      step.classList.toggle("on", Boolean(state.tracks[track][index]));
    });
  });
}

function renderChords() {
  $("#chordPads").innerHTML = state.chords
    .map((chord) => `<button class="chord-pad" data-chord="${chord}">${chord}</button>`)
    .join("");

  document.querySelectorAll(".chord-pad").forEach((pad) => {
    pad.addEventListener("click", () => playChord(pad.dataset.chord));
  });
}

function renderTips() {
  $("#tips").innerHTML = state.tips.map((tip) => `<li>${tip}</li>`).join("");
}

function renderTimeline() {
  const selected = $("#sectionSelect")?.value ?? "intro";
  document.querySelectorAll("[data-section]").forEach((button) => {
    button.classList.toggle("active", button.dataset.section === selected);
  });

  const density = {
    intro: [0.42, 0.3, 0.24, 0.18, 0.28],
    verse: [0.62, 0.48, 0.38, 0.28, 0.4],
    chorus: [1, 0.88, 0.78, 0.68, 0.82],
    bridge: [0.34, 0.46, 0.28, 0.24, 0.36],
    drop: [1, 0.96, 0.84, 0.76, 0.92],
  }[selected];

  $("#timeline").innerHTML = ["Drums", "Bass", "Chords", "Lead", "FX"]
    .map((name, index) => `<div class="clip" style="opacity:${density[index]}">${name}</div>`)
    .join("");
}

function play() {
  ensureAudio();
  stop();
  currentStep = -1;
  tick();
}

function stop() {
  if (timer) {
    window.clearTimeout(timer);
    timer = null;
  }
  currentStep = -1;
  markPlayingStep();
}

function tick() {
  currentStep = (currentStep + 1) % 16;
  playStep(currentStep);
  markPlayingStep();

  const stepMs = 60000 / state.bpm / 4;
  const swingOffset = currentStep % 2 === 0 ? 0 : stepMs * state.swing;
  timer = window.setTimeout(tick, stepMs + swingOffset);
}

function markPlayingStep() {
  document.querySelectorAll(".step").forEach((step) => {
    step.classList.toggle("playing", Number(step.dataset.step) === currentStep);
  });
}

function ensureAudio() {
  audioContext ||= new AudioContext();
}

function playStep(step) {
  trackMeta.forEach((track) => {
    if (!state.tracks[track.id][step]) return;
    if (track.type === "kick") playDrum(70, 0.24);
    if (track.type === "snare") playNoise(0.16, 950);
    if (track.type === "hat") playNoise(0.055, 6500);
    if (track.type === "bass") playTone(rootFrequency() / 2, 0.16, "sawtooth", 0.12);
    if (track.type === "pad") playChord(state.chords[Math.floor(step / 4)] ?? state.chords[0], 0.18);
    if (track.type === "lead") playTone(rootFrequency() * leadInterval(step), 0.12, "triangle", 0.08);
  });
}

function playDrum(freq, duration) {
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(freq * 1.8, now);
  osc.frequency.exponentialRampToValueAtTime(freq, now + duration);
  gain.gain.setValueAtTime(0.8, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain).connect(audioContext.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function playNoise(duration, filterFreq) {
  const now = audioContext.currentTime;
  const buffer = audioContext.createBuffer(1, audioContext.sampleRate * duration, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  source.buffer = buffer;
  filter.type = "highpass";
  filter.frequency.value = filterFreq;
  gain.gain.setValueAtTime(0.18, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  source.connect(filter).connect(gain).connect(audioContext.destination);
  source.start(now);
}

function playTone(freq, duration = 0.25, type = "sine", volume = 0.12) {
  ensureAudio();
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain).connect(audioContext.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function playChord(chord, duration = 0.45) {
  ensureAudio();
  const root = chord.match(/[A-G](#|b)?/)?.[0] ?? state.key;
  const base = noteMap[root] ?? rootFrequency();
  const quality = chord.includes("m") && !chord.includes("maj") ? [1, 1.189, 1.498] : [1, 1.26, 1.498];
  const seventh = chord.includes("7") || chord.includes("9") || chord.includes("13") ? [1.782] : [];
  [...quality, ...seventh].forEach((ratio) => playTone(base * ratio, duration, "sine", 0.055));
}

function rootFrequency() {
  return noteMap[state.key] ?? 261.63;
}

function leadInterval(step) {
  return [1, 1.122, 1.26, 1.498, 1.682][step % 5];
}

function applyChordsToPad() {
  state.tracks.pad = state.tracks.pad.map((_, index) => (index % 4 === 0 ? 1 : 0));
  renderTracks();
}

function randomizePattern() {
  const amountByTrack = { kick: 0.18, snare: 0.12, hat: 0.26, bass: 0.18, pad: 0.08, lead: 0.24 };
  Object.keys(state.tracks).forEach((track) => {
    state.tracks[track] = state.tracks[track].map((value, index) => {
      if (track === "snare" && (index === 4 || index === 12)) return 1;
      if (Math.random() < amountByTrack[track]) return value ? 0 : 1;
      return value;
    });
  });
  renderTracks();
}

function serializeState() {
  return {
    v: 1,
    genre: selectedGenre,
    bpm: state.bpm,
    key: state.key,
    swing: state.swing,
    tracks: state.tracks,
  };
}

function encodeShareData(data) {
  const json = JSON.stringify(data);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function decodeShareData(value) {
  const base64 = value.replaceAll("-", "+").replaceAll("_", "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function getShareUrl() {
  const url = new URL(window.location.href);
  url.hash = `song=${encodeShareData(serializeState())}`;
  return url.toString();
}

async function copyShareLink() {
  const url = getShareUrl();
  window.history.replaceState(null, "", url);
  try {
    await navigator.clipboard.writeText(url);
    shareStatus.textContent = "作品連結已複製。用公開網址開啟時，手機也能直接載入同一份編曲。";
  } catch {
    shareStatus.textContent = "已產生作品連結，請從網址列複製目前網址。";
  }
}

function loadSharedState() {
  const hash = window.location.hash.slice(1);
  if (!hash.startsWith("song=")) return false;
  try {
    applyStateFromData(decodeShareData(hash.slice(5)));
    return true;
  } catch {
    shareStatus.textContent = "作品連結讀取失敗，已載入預設編曲。";
    return false;
  }
}

init();
