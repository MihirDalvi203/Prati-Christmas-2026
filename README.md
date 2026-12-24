# Under the Same Stars — Prati & Mihir · Christmas Deluxe

An original winter adventure made as a personalised Christmas gift. Explore a shaded isometric landscape together, see all 40 supplied photographs, light eight memory lanterns, and discover a surprise at Aurora Lookout.

## Play

Open index.html in a modern desktop or mobile browser. Alternatively, serve the folder with:

```sh
python3 -m http.server 8000
```

Visit http://localhost:8000. The separate self-contained HTML edition contains every picture, script, style, and sound effect, so it does not require an internet connection. For iPhone, open the hosted version in Safari for the most reliable results.

### Controls

- Free exploration: use WASD, arrow keys or the on-screen directional pad. Tap scenery to walk there.
- Guided tour: automatically walks to each of the eight memory lanterns; view photos and light the lantern to continue.
- Tap the trail map to go to a destination. The finale only unlocks after all eight memory lanterns have been lit.
- Tap the plus/minus camera control to get a closer view of the cartoon couple.
- Find 16 optional, sparkling Christmas treasures along the way. Tap a treasure to walk there, discover it, and add it to the treasure box. The treasure box also gives location hints.
- Play one optional challenge at each of eight destinations. Follow the sequence, try again if a choice is incorrect, and earn the matching charm. Replay completed challenges whenever you like.
- A single softly generated bell sound responds to successful choices and discoveries. Tap the sound icon to mute or enable it. No soundtrack or continuous audio.
- Memory album: open a collected page, enlarge photographs, and browse them with Previous and Next.
- Dance together, visit the letter, share a virtual hug through the browser's share menu (or copy the text) and save the personalised Christmas postcard.
- Progress is stored on the current device when browser local storage is available. The Help menu includes a confirmation-protected Start over option.

The 16 treasures and eight activity charms are optional; they do not block the personal letter.

## GitHub Pages deployment

1. Create a GitHub repository and upload the full contents of this ZIP, including the assets/ and sounds/ directories, and .nojekyll, into its root. No package installation or build is required.
2. In Settings → Pages → Build and deployment, choose Deploy from a branch, main, /(root), Save.
3. Once deployment finishes, open the provided URL. Share it only when appropriate.

Privacy: a regular GitHub Pages site is publicly accessible. The noindex tag is not an access-control mechanism. Make sure everyone whose photos appear is comfortable with that access. The photos in this public repository are published with the account owner’s explicit approval.

## Customisation

gift-config.js contains all the memories, captions, editable letter, locations, treasure types and challenge rules. The photo files are unmodified. The cartoon avatars are handcrafted, photo-inspired stylisations; the world uses projected 3D coordinates, shaded lathed meshes and layered volumes in a dependency-free Canvas renderer, not a photorealistic WebGL model or a freely rotatable 3D scene.

## Creative references

General interaction-design inspiration (no copied code or assets):
- Bruno Simon's interactive portfolio: https://bruno-simon.com/ — an explorable world with secrets.
- A Short Hike: https://ashorthike.com/ — relaxed route exploration and optional discoveries.

See TEST-REPORT.md for the validation results and limitations.
