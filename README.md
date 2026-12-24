# Under the Same Stars — Prati & Mihir · Christmas Wonderland Edition

An original personalised Christmas adventure. All 40 supplied photos, eight memory lanterns, 16 collectible ornaments, eight activity charms and the final letter remain intact. This release adds perspective WebGL models, a forest village, Santa and flying reindeer, carousel, train, a rotatable following camera, three arcade games and generated festive audio. If WebGL is unavailable or its context is lost, the original shaded Canvas world takes over without blocking play.

## Play

Open the hosted GitHub Pages URL or serve this repository locally with `python3 -m http.server 8000` and open localhost:8000. There is no build step or third-party client dependency.

- Walk with WASD, arrows, directional buttons, by tapping scenery or using the map and guided tour. Use + for zoom and View for camera rotation where WebGL works.
- Find all eight lanterns to unlock the letter. The 16 hidden ornaments and eight challenges are optional; they never block the main story.
- Tap the Christmas arcade button, a flying Santa, or arcade links at selected locations. Play gift delivery, snowball dash and Christmas memory pairs. Play by touch/click, or use numbered keys for the timed games.
- Music (♫) and effects (🔔) are separately controlled; the effects switch also controls winter ambience. Sound begins only after the first start gesture. Audio settings and quest progress are retained on this device.
- Dance, browse the memory album, enlarge photos, share a hug, save the Christmas postcard and reset progress in Help.

Public hosting: the supplied photos are accessible to anyone with the URL; noindex is not an access control.

## Design and creative research

Original code, mesh geometry, illustrations, text and interactions. General reference ideas from the public DilSeCraft Christmas Wonderland product description (personalised exploration and surprise ending; its live demo did not finish loading in the inspection browser), Google Santa Tracker/Upperquad (festive mini-games and discoverable surprises), and Bruno Simon's interactive portfolio (explorable world and game-like navigation). No reference-site source code, proprietary art or music was copied.

- https://dilsecraft.com/gifts/christmas
- https://upperquad.com/work/santa-tracker
- https://bruno-simon.com/

The couple is a handmade low-poly cartoon interpretation of the photographs, not an exact portrait. Soundtrack and new ambience/effects were generated specifically for the game, edited and encoded as MP3; original source files remain private.

## Test

Run `node qa/test-interactions.cjs` and `node qa/test-world3d.cjs` in a Node environment with `@napi-rs/canvas`. See TEST-REPORT.md. No audio source or photo is changed during testing.
