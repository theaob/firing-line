# Firing Line

A first-person 3D shooting gallery prototype with tactical-shooter controls, drawn in a cel-shaded anime style. It runs in the browser on desktop and mobile, and as an Android app.

**Play:** https://theaob.github.io/firing-line/

## What's in it

- Source-engine-style movement: momentum, friction, counter-strafing, air strafing
- Rifle with a learnable spray pattern and a red-dot sight; semi-auto pistol with iron sights; both aim down sights
- Movement, crouch and jump affect accuracy; the crosshair shows the real spread
- Hand-animated reloads: every reload drops the mag, which stays on the floor; empty reloads take longer and end with a bolt or slide release
- 60-second rounds of pop-up and moving targets, scored on headshots, reaction time, distance and combo
- Timed movement course through the door behind the booth: peek walls, a hurdle, a crouch-jump wall, a crouch tunnel, a long-jump pit, stair hops and 14 pop-up and moving targets. Missed targets add 3 s and falls add 2 s
- Crouch-jumping: crouch in mid-air to tuck your legs and clear higher obstacles (on touch, hold JUMP)
- Combat test (from the menu): one room, three waves of enemies that patrol, take cover, peek, reload and flank, with health, armour and medkits
- Everything is modelled and drawn in code: cel-shaded weapons, silhouette targets, per-surface bullet marks, dust, sparks, muzzle flash and ejected brass
- Touch controls on phones and tablets: floating joystick, drag to look, fire / aim / jump / duck / reload / swap buttons

## Controls

| Desktop | Touch | Action |
|---|---|---|
| W A S D | Left thumb joystick | Move (short push walks) |
| Mouse | Drag on the right | Look |
| Left click | FIRE | Shoot |
| Right mouse | AIM | Aim down sights |
| Shift | — | Walk |
| C / Ctrl | DUCK | Crouch |
| Space | JUMP (hold to crouch-jump) | Jump |
| R | R | Reload |
| 1 · 2 · Q · Wheel | SWAP | Switch weapon |
| E | START / RESET | Start or restart a round; in the course hall, go back to the start |
| Esc | II | Pause |

## Project layout

- `index.html` — the whole game (plain JavaScript, no build step)
- `three.min.js` — three.js r128, bundled so the game works offline
- `fonts/`, `fonts.css` — Barlow and Barlow Condensed (SIL Open Font License), bundled
- `android/` — a minimal WebView app that packages the game as an APK

## Run locally

Open `index.html` in a browser, or serve the folder (`python3 -m http.server`) and visit `http://localhost:8000`. Mouse capture needs a real browser tab.

## Build the Android APK

On Ubuntu:

```sh
sudo apt-get install openjdk-21-jdk-headless android-sdk-platform-23 aapt dalvik-exchange zipalign apksigner
./android/build.sh
```

The APK is written to `android/firing-line.apk`. The first build creates `android/firing-line.keystore`; keep it safe and out of git, since updates must be signed with the same key.

## Credits

- [three.js](https://threejs.org) (MIT)
- Barlow fonts by Jeremy Tribby (SIL Open Font License 1.1)
