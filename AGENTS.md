# Working on both instruments

Start each task from the latest tested main. Check open pull requests and local changes before editing. Use separate worktrees for concurrent sessions and one branch per task (`codex/<topic>` or `claude/<topic>`). Coordinate changes to the same files before starting. Keep commits focused and avoid rewriting another contributor's history.

Open a pull request with the base revision, musical intent, changed behavior, test results, remaining Mac or hardware checks, and rollback steps. Leave main for versions Wiley has tested and approved. Never commit personal recordings, snapshots, training tracks, exported models, device state or credentials. Review the staged diff and filenames before pushing.

## Shared direction

[Rabbit Hole](https://github.com/wileydavis/RabbitHole) stays standalone for live input, exploration and offline learning. [SF-000](https://github.com/wileydavis/SF-000) remains independently playable. The proposed integration will share playback code and load versioned models locally. Keep training outside the instrument and all disk access off the audio callback.

First integration test to build: train on copies of a few four-bar snapshot stems, save a model revision and a performance path, then train a second revision. Reopen the first set offline and verify it resolves the original revision, seed, routing, path and compatible engine. Report missing assets explicitly. Retain a reference render for comparison.

## Rabbit Hole handoff

Baseline is v0.5. Read README.md for live routing and local storage. Edit src/Rabbit-Hole.html for the UI, workers and audio engine. Keep the browser version usable offline. Preserve the embedded demos and font licenses. The Mac shell is src/main.cjs.

Run `node VERIFY.cjs`, `node --check src/main.cjs` and `bash -n "Build Rabbit Hole.command"`. Build on a Mac per README.md. Check the demo, dry return, XY backtracking, continuity sweep, learning and export/import. Test live routing with headphones at low volume and a separate input and output. Record device, sample rate and buffer in the handoff. Check bypass and input loss before stage use.
