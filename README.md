# JATAYU — The Wings of Courage

An original, animated English-language Ramayana retelling you can host on GitHub Pages. It is a **real interactive HTML/CSS/Canvas movie**, not a prerecorded MP4. All 15 chapters contain authored narration and character dialogue.

## How to watch

1. Open `index.html` in Chrome or Edge, or open the standalone `Jatayu_Animated_Movie.html` file included separately with the download.
2. Click **WATCH THE MOVIE** to begin. The browser needs this click to start audio.
3. Use the chapter cards to jump to any scene, play/pause, seek, select a voice, change speed, switch subtitles on/off, or play full-screen.

## Upload to GitHub Pages

1. Create a new public repository on GitHub, e.g. `jatayu-movie`.
2. Upload **all three files** to the repository's top level:
   - `index.html`
   - `script-data.js`
   - `movie.js`
3. Open **Settings → Pages → Build and deployment → Deploy from a branch**.
4. Select **main**, folder **/(root)**, then **Save**.
5. When Pages publishes the site, open `https://YOUR-USERNAME.github.io/jatayu-movie/`.

Alternative: Upload the single standalone file named `Jatayu_Animated_Movie.html` after **renaming it to `index.html`**. It has the script and animation embedded, so you only need one file.

## What is included

- 15 story chapters from Jatayu and Sampati's youth to the defeat of Ravana.
- Dialogues for Jatayu, Sampati, Rama, Sita, Lakshmana, Dasharatha, Ravana, Hanuman, Angada, Maricha, and Narrator.
- 2D procedural animation: moving bird wings, scenic camera movement, birds, landscapes, palace, forest, fire, battle, sea, sunsets, and particles.
- Live *original instrumental music* produced in-browser with the Web Audio API (no third-party songs, downloads, or license concerns).
- Browser text-to-speech playback and on-screen subtitles; browser voices differ across operating systems.
- Mobile friendly and ready for GitHub Pages. No API keys, account logins, or outside JavaScript libraries.

## Important limitations

- This is **stylized 2D animated storytelling**, not a photorealistic or studio-quality 3D movie. Scenes are programmatic illustrations that animate as dialogue advances.
- The film's length is **approximately 16–20 minutes**, depending on selected voice and speaking speed.
- Music and voices are **generated live by the browser**. The site does not contain an already mixed movie audio track or an MP4 download.
- Browser SpeechSynthesis may sound robotic, pause when the tab is backgrounded, or use different available voices on different devices. Chrome and Edge generally provide the most reliable experience.
- To produce a downloadable movie with studio-quality character voices, narration should be generated to audio files using a TTS pipeline, mixed with music, and rendered to video externally. Those exported files are not included here.

## Story and credits

Newly written dramatic dialogue based on the story of Jatayu, chiefly the Valmiki Ramayana's Aranya Kanda and Kishkindha Kanda. This is a creative adaptation, not a verbatim translation. Music is algorithmically composed within `movie.js`.
