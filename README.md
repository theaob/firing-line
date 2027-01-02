# Firing Line

A first-person 3D shooter prototype with tactical-shooter controls, drawn in a cel-shaded anime style. It plays as one story, from a last training evening through fifteen missions in three chapters. It runs in the browser on desktop and mobile, and as an Android app.

**Play:** https://theaob.github.io/firing-line/

## What's in it

- One story from start to finish: each mission leads into the briefing of the next, read aloud, and Continue takes you back to where you were. Difficulty can be changed at any time
- **Qualification**, the prologue, a training mission in five stages: the firing line, obstacles, a plywood kill house with no-shoot targets to leave standing, a quiet takedown, and instructors who shoot back with marker rounds
- **Night Ferry**, a story mission in eight stages: board a hijacked car ferry at night, clear its decks, free the captain and hold the bridge. Checkpoints, radio calls and medals
- **Glasshouse**, a hostage rescue in seven stages: slip through an embassy garden, flash the library, take a glass-roofed atrium and walk four people out to the van. Freed hostages follow the path you walked, get down when shooting starts, and can be told to wait
- **Low Tide**, a stealth mission in six stages: cross the mud at low tide, slip through a container yard and a warehouse, plant a tracker, and get out before the water is back
- **Switchyard**, a rail yard at dawn in five stages: find and defuse three charges, each against its own clock. Rook, a marksman on the water tower, covers you, and takes a shot when you put the crosshair on a guard and press E
- **Deep Line**, a flooded underground line with the power out, in seven stages: blow doors open with breaching charges, wade the tunnel, start the pumps and take the old control room. Your flashlight shows the way, and shows guards where you are. At the end the station comes down behind you, and you run
- **Crosswind**, a rescue across the rooftops at dusk in six stages: cross to the hotel terrace, find the witness in the penthouse, and bring them up to the helipad while everyone shoots at both of you. Juno runs for cover, can be hit, and has to live. Hold the pad until the helicopter is down
- **Floodgate**, the end of the first chapter, on the tidal barrier in a storm in six stages: pull the stolen controllers out of three huge gates in any order, cross a deck with the sea breaking over it, take the control room, then turn two hand wheels before the spring tide and get your prisoner out before the tower drops into the sea
- **Night Express**, the start of the second chapter, on a moving train in six stages: fight forward through the sleeping and dining cars without hitting passengers, climb to the roof and duck under the signal gantries, drop into the private car, then reach the engine and pull the brake before the train leaves the line
- **Whiteout**, a stealth mission on a mountain in a snowstorm in five stages: move when the wind rises, because guards can barely see or hear you then; mind your footprints, which they follow; get into the weather station, answer its radio, climb the mast and hold it once the sky clears
- **Night Market**, undercover in a crowded neon street in six stages: keep the gun hidden and walk with other people past the lookouts, get into a tea house with a food delivery, chase the Broker through a fish hall and along the canal without hitting bystanders, stop the last boat, then work out who has been giving the orders
- **House Edge**, a night at the casino in six stages: walk in through the metal detector in a dinner jacket with no weapon at all, win three spins of a crooked roulette wheel to be invited upstairs, pull a pistol from under the card table when it goes wrong, fight across the gaming floor and shoot the chandeliers down on whoever is under them, get the ledger out of the vault before it shuts, and leave the way you came
- **Inside Job**, in your own headquarters in six stages: hand in your guns for the night shift and find your own face on the big screen; get past colleagues without hurting anyone, with a dart gun that puts them to sleep until a friend wakes them; guide Wren out of the building from the security desk, with its cameras, locks, telephones and lights; get your guns back and find a file between rolling shelves in the archive; hold the atrium with the guards now on your side; and finish it on the shooting range
- **Last Ride**, on a pleasure pier that is closed for the winter, in six stages: slip past guards in paper animal masks, over the deck or along the walkway under it; find the way out of a hall of mirrors, where you see yourself and every enemy several times over and a wrong shot breaks the glass; ride the ghost train and duck under its beams while you shoot; cover somebody running across the square with a sniper rifle from a turning big wheel; fight on a spinning carousel; and run for the lifeboat while the pier falls into the sea behind you
- **Black Tide**, aboard an old ocean liner that the enemy lives on, in six stages: swim up to her at night and dive under the searchlights, with only the air in your lungs; come up in the boat dock inside the hull and get through the crew deck; open the sea cocks in the engine room and let the water lift you out; cross the ballroom while the ship leans over and the gaming tables slide at you, and at them; take the bridge from the Commodore in the dark; and run the length of the deck while she goes down by the bow
- **Water Board**, the start of the last chapter and the first mission told mostly in scenes, in three stages and without a shot fired: ride home by boat at dawn and choose what you say, meet Wren on the quay, watch headquarters blow up and come down, then walk into the ruin and get somebody out
- Every mission of the first chapter opens and ends with a scene and has one in the middle: a fuel truck blows up on the ferry, a glass roof is blown in, a signal tower falls, a station caves in, a rooftop water tank bursts, a control tower tips into the sea
- Scenes with people who talk, look at you, gesture and wait for an answer. Conversations stay in first person; other cameras are kept for openings, endings and big explosions. Hold E (or the button in the corner on phones) to skip one
- Everybody speaks, with subtitles: 680 lines in twenty-one voices, made with a speech model. Each line can be replaced by a recording: see [voice/README.md](voice/README.md)
- Flashbangs that bounce, blind enemies and blind you if you look; glass walls, balustrades and roof panes that break. The garden fountain leaks where you shoot it
- A marker points the way, and turns red to show the last enemies of a stage when they have gone quiet. Guards you slip past are left behind and do not hold up a later stage. The pause menu can restart from the checkpoint
- Every checkpoint starts out of sight: enemies are unaware until you are seen or heard, so you pick the moment
- Stealth: guards notice by sight and sound, shout to each other and react to bodies, and arcs round the crosshair show who is noticing you. The rifle and pistol take a silencer, and you can take a guard down from right behind
- In Low Tide, shadow hides you, guards come to look at what they saw or heard, cameras sweep the ground (shoot them, or cut the power) and a guard who sees you runs for the alarm
- Easy, Normal and Hard: how fast enemies notice you and aim, how often they hit and how much it hurts, and how soon you recover. Change it any time; each difficulty keeps its own best medal
- Health recovers after a few seconds out of fire; there are no health packs or armour, and the edges of the screen redden as you are hurt
- Five kinds of enemy, each in its own colour: raiders in red, fast runners in yellow, armoured heavies with orange shoulders and shotguns, marksmen in green whose red sight line brightens before they fire, and bulwarks in white armour, who walk straight at you behind a drum-fed gun until it overheats and can be hurt most from behind
- Night lighting with real-time shadows and baked lamp pools; the ferry rolls with the sea (off when the system asks for reduced motion)
- Graphics on Auto, Lowest, Low, Medium or High, or effect by effect: procedural noise, normal mapping, roughness, ambient occlusion, soft shadows, subsurface scattering, planar reflections, water caustics, rim light, volumetric fog, bloom and ACES filmic tone mapping. Auto picks a level for the device, then steps down and draws fewer pixels if the game runs slowly
- Source-engine-style movement: momentum, friction, counter-strafing, air strafing
- Rifle with a learnable spray pattern and a red-dot sight; semi-auto pistol with iron sights; both aim down sights
- Bolt-action sniper rifle with a scope: hold your breath or crouch to steady it
- Pump-action shotgun: nine pellets, strongest up close, loaded shell by shell, and you can stop loading to fire
- Movement, crouch and jump affect accuracy; the crosshair shows the real spread
- Hand-animated reloads: every reload drops the mag, which stays on the floor; empty reloads take longer and end with a bolt or slide release
- 60-second rounds of pop-up and moving targets, scored on headshots, reaction time, distance and combo
- Timed movement course through the door behind the booth: peek walls, a hurdle, a crouch-jump wall, a crouch tunnel, a long-jump pit, stair hops and 14 pop-up and moving targets. Missed targets add 3 s and falls add 2 s
- Crouch-jumping: crouch in mid-air to tuck your legs and clear higher obstacles (on touch, hold Jump)
- A debug menu, opened from the main menu, with every mission and every checkpoint, the firing range with its movement course, and the combat test. Nothing played from there moves your place in the story
- Combat test (from the debug menu): one room, three waves of enemies that patrol, take cover, peek, reload and flank
- Everything is modelled and drawn in code: cel-shaded weapons, silhouette targets, per-surface bullet marks, dust, sparks, muzzle flash and ejected brass
- Touch controls on phones and tablets: floating joystick, drag to look (also from a button), tap a weapon to take it, and one yellow button for doors, hostages and takedowns. Buttons can be moved, resized, faded or mirrored for left-handed play in Settings

## Controls

| Desktop | Touch | Action |
|---|---|---|
| W A S D | Left thumb joystick | Move (short push walks) |
| Mouse | Drag on the right | Look |
| Left click | Fire (two buttons) | Shoot |
| Right mouse | Aim | Aim down sights |
| Shift | — | Walk quietly; steady the scope |
| C, or Ctrl in full screen | Duck; Dive in the water | Crouch; dive |
| Space | Jump (hold to crouch-jump); Up in the water | Jump; come up for air |
| R | Reload | Reload |
| 1 · 2 · 3 · 4 · Q · Wheel | Tap the weapon, top right | Rifle, pistol, sniper rifle, shotgun; Q for the last weapon |
| F | Silencer, beside the weapons | Fit or remove the silencer (rifle and pistol) |
| G | Flash | Throw a flashbang (when you have one) |
| T | Light, beside the weapons | Flashlight, in the dark levels |
| E | Yellow button; Start / Restart / Reset; buttons on the result card | Start or restart a round or the course; in a mission, hold to use things, call Rook's shot, or retry |
| 1 · 2 · 3, or W / S and E | Tap an answer | Answer somebody in a conversation |
| Hold E | Hold to skip, top right | Skip a scene |
| E · R | Next · Play again, on the result card | After a win: go on with the story, or play the mission again |
| Esc | Pause, or the phone's Back | Pause |

## Project layout

- `index.html` — page, styles and menus
- `js/` — the game (plain JavaScript, no build step), loaded in the order listed in `index.html`
- `css/touch.css` — everything about the look of phones and tablets; `js/touch.js` is the matching code
- `voice/` — every spoken line as a sound file, the list of them, and the script that made them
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
- Voices spoken by [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0), run with [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx)
