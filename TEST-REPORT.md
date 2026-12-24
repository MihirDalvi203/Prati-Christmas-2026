# Christmas Wonderland Edition — validation

## Automated regression tests

The game scripts were exercised in a simulated browser DOM at 390 × 844 and 1365 × 864. The 3D geometry test uses a mocked WebGL interface and native Canvas previews, not a physical GPU.

| Utility | Result |
|---|---|
| Free walk, guided walk, map, travel pause/resume, locked final | PASS |
| Arrow keys and on-screen directions, pointer cancel | PASS |
| Zoom, camera button and dance | PASS |
| All eight destinations, every lantern, final letter | PASS |
| All 40 photos, forwards/backwards gallery, eight album tabs | PASS |
| Eight challenges: wrong choice, correct sequence, reward and replay | PASS |
| 16 ornaments: navigation, discover, skip/retry and collection | PASS |
| Santa gift delivery: 12 successful deliveries, timeout, replay, exit | PASS |
| Snowball dash: nine successful target rounds | PASS |
| Christmas memory pairs: mismatches, six pairs, completion | PASS |
| Separate sound/music toggles and trigger logs for music, ambient, sparkle, bell, finale | PASS (mocked Audio) |
| Hug share/copy and rejection fallback, postcard PNG generation | PASS (simulated browser share/download) |
| Stored progress restored in fresh runtime, reset/cancel | PASS |
| 3D geometry upload, camera projection, two draw calls per frame, all nine locations at two sizes | PASS (mock WebGL interface) |
| Simulated WebGL context loss and compatible renderer fallback | PASS |
| All 40 photo assets decode; five MP3s decode with peaks below clipping | PASS |

The audio takes were checked for durations and peak/RMS levels, including amplification of the quiet winter ambience/sparkle. Direct auditory review was unavailable. Original generated tracks are not copied from commercial Christmas recordings. No exact resemblance or native-device FPS guarantee. Browser-native audio, share sheets, GPU drivers and touch hardware vary. 

Test logs: `qa/interaction-results-v4.txt`, `qa/world3d-results.txt`. Earlier version logs are historical. 
