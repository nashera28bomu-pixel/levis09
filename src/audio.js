// Optional files in public/audio: music.mp3, fireworks.mp3, gift.mp3, paper.mp3, typing.mp3
// A missing file falls back to an original synthesised sound.
const load = k => { try { return sessionStorage.getItem(k) !== 'off' } catch { return true } }
export const prefs = { music: load('music'), effects: load('effects'), typing: load('typing'), vol: 1 }
export function setVolume(v) { prefs.vol = v; if (track) track.volume = .45 * v }
let ctx, timer, n = 0, track, bad = {}
function tone(f, d, v, type = 'sine') {
  if (!ctx) return
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime
  o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v * prefs.vol + .0001, t); g.gain.exponentialRampToValueAtTime(.001, t + d)
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + d)
}
const synth = { fireworks: [80, .5, .06, 'triangle'], gift: [660, 1.2, .08], paper: [330, .8, .06, 'triangle'], typing: [1400, .025, .012, 'square'] }
export function play(name) {
  if (!ctx || !prefs[name === 'typing' ? 'typing' : 'effects']) return
  if (bad[name]) return tone(...synth[name])
  const a = new Audio(`/audio/${name}.mp3`)
  a.volume = prefs.vol
  a.onerror = () => { bad[name] = true; tone(...synth[name]) }
  a.play().catch(() => {})
}
const notes = [262, 330, 392, 494, 220, 262, 330, 392, 175, 220, 262, 330, 196, 247, 294, 392]
export function syncMusic() {
  if (!ctx) return
  if (prefs.music && !bad.music) track.play().catch(() => {}); else track.pause()
}
export function start() {
  if (ctx) return
  ctx = new (window.AudioContext || window.webkitAudioContext)()
  track = new Audio('/audio/music.mp3'); track.loop = true; track.volume = .45
  track.onerror = () => { bad.music = true }
  timer = setInterval(() => { if (bad.music && prefs.music && !document.hidden) tone(notes[n++ % 16] * (n % 4 ? 1 : 2), 2, .045, 'triangle') }, 480)
  syncMusic()
}
export function toggle(k) { prefs[k] = !prefs[k]; try { sessionStorage.setItem(k, prefs[k] ? 'on' : 'off') } catch {} syncMusic() }
export function stop() { clearInterval(timer); track?.pause(); ctx?.close(); ctx = null }
