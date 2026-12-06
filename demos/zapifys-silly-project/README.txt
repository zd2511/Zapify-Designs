ZAPIFY'S SILLY PROJECT — SOUND VISUALISER

UPDATED VERSION
- Responsive layout for desktop, tablet and mobile.
- Performance tuning: capped canvas pixel density, lighter FFT processing, mobile frame pacing, reduced particle counts and cheaper effects.
- Pure black page and visualiser background.
- Music-note idle artwork instead of the floating orb.
- Removed the requested experiment labels, footer slogan, frame-rate badge and Radial Pulse effect.
- Audio playback is routed to your speakers/headphones as well as the analyser. Microphone input is analysed without being played back, preventing feedback.
- Added Liquid Wave, Vinyl Spin and Bass Bloom visual effects.
- Existing 90s Retro, Neon Bars, Oscilloscope, Particles, Mirror Bars, Shockwave, Plasma, Starfield and Matrix effects remain.
- Local audio file selection, microphone input, fullscreen, recording, custom palettes, sensitivity, smoothing, intensity, mirror and glow options.
- Installable PWA support on HTTPS or localhost.

RUN
For basic use, open index.html in a modern browser. Audio playback works locally.
For microphone access, offline app installation and service-worker features, serve the folder from HTTPS or localhost.

AUDIO PLAYBACK
Choose an audio file, then press Play. Your browser may require a user click before it allows audio playback. The visualiser does not upload your selected audio.

RECORDING
The Record button saves the visual canvas as a WebM video. It records the visuals only; it does not include the song's audio track. Browser support varies.

FILES
index.html              Main application
manifest.webmanifest   PWA configuration
sw.js                  Offline service worker
icon.svg               App icon
