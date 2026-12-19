# Rabbit Hole 0.5

A standalone stereo instrument for Mac. This experimental build is separate from SF-000 and its snapshot library. It starts with a four-bar demo, with the live input disconnected.

## Build once

1. Unzip the folder onto your Mac. Keep the src folder beside Build Rabbit Hole.command.
2. Double-click Build Rabbit Hole.command. Alternatively, in Terminal, type `bash ` with a trailing space, drag the command file into Terminal and press Return.
3. The script downloads Electron 45.8.2 from its GitHub release, checks the published SHA-256 checksum, builds a local Rabbit Hole.app beside the script, signs it ad hoc and opens it. An existing app is left alone. The first build requires internet access. It uses the Mac's shell tools and needs no Node or npm install.
4. Move Rabbit Hole.app into Applications if you want. Keep the source folder to rebuild it. The app runs offline. This is a local development build without Apple notarization.

If you want to try the instrument before building, open src/Rabbit-Hole.html in desktop Chrome. This version uses the same audio engine. The browser and the Mac app have separate local learning histories. Use Export model and Import to transfer preferences.

## First test with SF-000 and AirPods

1. Connect AirPods to the Mac. Install the stereo [BlackHole 2ch driver](https://github.com/ExistentialAudio/BlackHole) if you have no virtual stereo cable. Set BlackHole to 48 kHz. In SF-000, choose BlackHole 2ch as output. Keep SF-000 at 132 BPM for this test. The Mac system output should stay on AirPods.
2. Open Rabbit Hole. Under Audio I/O click Allow audio devices. Grant microphone permission for input capture. Click SF-000 → AirPods. Verify BlackHole 2ch is input and your AirPods are output. If the labels differ, select them by hand. Check Test output at low volume and press Connect input. Playback stays stopped. Avoid the AirPods microphone and never route output back into BlackHole.
3. Start a groove on SF-000. Watch the input meter in Rabbit Hole. Press Play. At Source you should hear SF-000. Match Rabbit Hole BPM to SF-000. Click Sync on a downbeat using the visual transport. This resets the local rhythm phase. There is no external clock lock or Bluetooth latency compensation.
4. Under Learning click Train, add a local WAV or MP3 and give it a name. Start with a clear steady groove. If you know its BPM choose Shared BPM and enter the reference tempo here. Otherwise use automatic estimation. Choose Train profile. An elapsed time and number of analyzed excerpts appear at completion.
5. Click Test learned rhythm. This starts a single 16-bar sweep on the current source. Move Continuity yourself at any point. You can also choose Learned in the rhythm menu and move to Return. No freeze is required for that test. Apply in Live freezes the last four bars for the separate texture and variation model.
6. Use Last 4 bars to save audio, Save set to preserve the session and Export model under the vote count to move the profile between browser and Mac app. Disconnect in Audio I/O when finished. If Bluetooth changes routes, stop playback and check both selectors again.

The new Learned rhythm estimates attacks in four frequency ranges. It aligns repeated phrases by beat and fits a four-bar, sixteen-step-per-bar accent pattern. The source provides all audible sound. Microtiming, pitch and instrument identity are not copied. Free time, very short files, or weak beats may produce a tone profile only. Try a clean rhythmic section and set the correct reference BPM. Old profiles need retraining for this feature. Training is local. Decoding uses memory proportional to the duration of the file. A representative section of 30–90 seconds is often a better first test than an entire mix.

The HTML and standalone build contain the same audio code. The browser version requires desktop Chrome with device permissions and selectable output support. Installation and Bluetooth behavior were not tested on a Mac.

## Play the transition

Wait until the opening map is ready. Click **Auto · 16 bars** for a hands-free performance. It starts the transport if necessary. At 132 BPM this takes about 29 seconds. The first two bars play the original. Four bars carry it toward Cloud. Two bars hold that sound. The next four introduce the new groove. The last four hold the result. Click Hold here, or touch the slider to take over. The automatic sweep uses elapsed audio time. For a downbeat start use it while stopped.

For manual control, press Play and drag **Continuity** to the right.

- **Source** plays the current X/Y point with its mix and Sustain settings. The opening point is the original Grid mix. At any time you can drag back and recover the running groove at its current beat.
- **Cloud** removes the attacks. In loop mode it uses the continuous spectral material prepared by the map. The opening cloud is Bloom, generation 3. Moving X selects different generations, and the top portion of Y steers from Bloom into Air. Hold the center to switch the next pattern silently.
- **Return** articulates low, low-mid, upper-mid and high frequencies with independent envelopes, all fed by the cloud. A short downward pitch movement in the low band adds weight. No drum samples or dry drum track enter the return. Choose Broken for displaced accents, Half time for more space, Drive for four on the floor, or Three over four for a three-step pattern crossing the main pulse. The four scores are hand-authored. They repeat over four bars. The fifth choice, Learned, uses the selected rhythmic profile.
- Snapshots and sets keep the slider and return choice. Loop WAV renders the current steady setting. Last 4 bars captures the actual movement. Use Branch here on a returned groove to evolve it again. Older sets default to Source.
- In **Live** mode there is no need to freeze. The live signal flows through a separate streaming spectral renderer. Its running spectrum integrates recent energy and redistributes phase, so a hit can become a held sound. This cloud builds over several hundred milliseconds. Give it a moment before bringing out the next groove. The live path uses the incoming audio directly at Source. Learned rhythms work live. Profile-based timbre selection still uses a captured map.

Run this as a rehearsal build first. Check levels, loopback, CPU and latency with your own interface. Start with the output quiet. This is a screen controller. There is no dedicated ZONA mapping yet.

## Compare Sustain

To compare the earlier sustained versions, set Continuity to Source, then move the opening Bloom study to generation 3 on Bloom. Let the map finish building, then press Play. Switch between **Grains** and **Learned**. The source, slice decisions, pad position and loop phase stay the same. Sustain blends the grain version into the continuous version while you play. Try 82% for faint attacks under the held sound. This setting is captured by snapshots, branches and WAV export.

The built-in Atmosphere profile was trained on the included Beatless recording. The source playing in Bloom study is the Grid mix. You can reproduce the comparison by choosing Grid mix, selecting Atmosphere, pressing Apply and moving to generation 3 on Bloom.

- **Air and Bloom** have a second version of each point. The upper two rows blend continuously into the original Drift, Roll and Lock rows, whose edits remain unchanged. With Continuity at Source, the left edge returns to the original.
- **Live** still uses the low-latency signal path. Select a profile, then press Freeze input for the last four incoming bars or Branch here to use the processed output. Move into Air or Bloom when the map is ready. You can adjust Sustain immediately from then on.
- **Reference training** learns how rapidly energy rises and falls in the low, middle and high ranges. It also measures how much energy is concentrated in narrow frequency peaks. The engine keeps an alternate sustained rendering for each Air and Bloom position. It separates the source spectrum into eleven regions and redistributes phase within them, with the same rotation in both stereo channels. This removes much of the simultaneous onset that makes a hit. Slowly changing envelopes follow the chosen fragments. The reference guides the scale of those changes, the weighting of pitched material and the initial Sustain setting. No reference audio is sampled into the result. The sustain path uses no reverb, feedback or room impulse.
- **Learned** returns to the current map's starting amount. If you select a different profile, use Apply to build its map. For untrained maps, Full sets 100%. A profile trained on drums may learn 0%. In this case you can raise the slider by hand.
- **Training material** works best when it isolates the behavior you want. Start with several long overlapping chords or bowed tones. Try purely breathy recordings for another profile. Use Free time if there is no steady beat. For a deliberately audible pulse mixed with sustain, choose a point between Bloom and Drift or back off the slider. The new engine preserves some of the source's dominant pitches, so a percussive one-note loop can become a drone.
- **Existing sets** load at the old grain setting if they have no saved Sustain value. Older profiles still rank edits. Retrain from the reference files to learn the new envelope and tonal measurements. Version 0.2 is a separate download. Keep older set files and exported profiles when switching builds.

Move horizontally to generation 5 on the purple Drift line. Keep X still, move up to Air, then down to Lock. Stop anywhere in between. Moving back changes the sound without rewinding the transport.

- X traverses eight generations generated from a four-bar source. Evolve sweeps the full width in 4, 8, 16 or 32 bars. Touch takes over. The left edge plays the original.
- Y blends five families. Air disperses upper bands. Bloom holds longer material. Drift moves fragments in time. Roll adds syncopation. Lock favors downbeats and low frequencies. Between points, several synchronized loops contribute. The slider beside Original sets the contribution from the pad.
- Branch here starts a new map from exactly the loop mix under your pointer. Wait for the map to finish. Your current audio keeps running during analysis. The return arrow recalls the parent position. The path list keeps alternate futures available.
- Click a blank snapshot to save. Click a filled one to recall. Shift-click to replace. Use Save set before quitting. Set files contain audio and generation settings, including the model each path used. Opening a set also restores the active profile that was saved with it.
- Loop WAV exports the selected loop. Last 4 bars saves the latest performance including movements, or less if you just started. The rolling output recorder keeps the take after Stop until the next start or source change. WAV exports are 48 kHz stereo 16-bit, before the listening volume control.
- Space toggles transport. Arrow keys move the pad. Shift makes smaller moves. B branches, 0 returns to the origin, 1–4 use snapshots. Escape stops playback and mutes the output. Disconnect in Audio I/O to close the input.
- Load audio takes four bars from the start of a file. Enter its BPM first. The two built-in loops play at 132 BPM. Other files play at their own speed. No time stretching, beat detection or external clock sync is involved.

## Route SF-000 through Rabbit Hole

1. Turn the monitoring level down and start with headphones. Use a stereo virtual audio device such as BlackHole 2ch. Set it and the Babyface to 48 kHz in Audio MIDI Setup. In SF-000 choose that virtual device as its output. Leave the SF-000 engine running.
2. In Rabbit Hole open Audio I/O and choose Allow audio devices. Grant macOS microphone permission for audio capture. Choose the virtual device for input and the Babyface for output. With another musician, choose their interface input instead. Use channels 1–2. A mono input is duplicated. Multichannel hardware may expose a different pair through its own mixer. Set the intended stereo pair there.
3. Never send Rabbit Hole's output back to its own virtual input. Disable any duplicate direct monitor or interface loopback that routes the same output into the input. Set the physical listening route in the interface mixer. Separate devices may have different clocks.
4. Click Connect input. This arms the signal with playback stopped. Check that the input meter moves. Enter the source BPM and start Play on a downbeat. Begin at Origin, then ease right after a few beats. Use Audio I/O after a device change. Check that the interface is still selected before unmuting.
5. In Live the source keeps changing. The same X/Y returns to the same processing recipe, while a different sound is passing through it. Freeze input takes the last four incoming bars. Branch here and live snapshots take the last four bars of processed output. A short seam is applied to the end of free-running captures when needed. The incoming signal continues to be recorded into a short rolling memory while connected. Click Live to return to it.
6. If the sound stops, check microphone permission, the source output, the input meter and the selected output. Reopen Audio I/O to refresh the devices. Use an explicit hardware output rather than the default during performance. Test the actual routing and round-trip latency in rehearsal.

## Train a sound profile

1. Under Learning click Train. Add a track, choose several files or select a folder. Give the profile a short name such as Late Room, Broken Glass or your set title. Each file contributes the same total weight even when their lengths differ. Only feed files you want to influence the result.
2. Estimate tempo checks the pulse of each track independently. It can misread half time or double time. For a crate of your 132 BPM tracks choose Shared BPM and enter 132. Use Free time for drones, sound effects and field recordings. Clips shorter than four bars contribute color and dynamics. Audio must be decodable by the runtime. WAV is the easiest interchange format.
3. Press Train profile. The app samples up to 40 excerpts spread across each recording, skips near-silence and groups similar sounds with weighted k-means. It saves the resulting measurements and the vote weights locally. It does not store the reference songs in the profile, sample their audio for output or send them to a server. A set file contains the loops you played or captured, so it can still contain a track if you loaded it separately as a source.
4. Close Train and click Apply. On a loop this creates a sibling using the same source, seed and position. The arrow ↶ takes you back. Try generation 3 on Bloom. You will hear no change at Origin. To compare two profiles fairly, return to the first path, select the other profile and click Apply at the same point. In Live, Apply freezes the latest four bars of input to create a trained loop map. Give capture time to fill first.
5. Click the vote count to adjust Tone, Pulse and Dynamics independently. Tone covers brightness, low-frequency balance and stereo width. Pulse covers rhythmic emphasis, offbeats and repetition. Dynamics covers punch, sustain and changes in energy. Set any group to zero to ignore it. Use Apply again after changing the weights. At a fixed position the two scores can pick the same edit.
6. Each profile has separate Keep and Pass votes. Clear votes leaves its reference measurements intact. Save set includes the active profile and all mapped versions. Importing a set with different weights adds a separate profile so earlier preferences remain available. Export model and Import let you take a profile to a different machine.

A useful first experiment is a profile of three tracks with a groove you love, a second of your own sustained sounds, then a third with a mix of both. For the first, turn Tone down and leave Pulse high. For the second, choose Free time. Compare them over a single four-bar root. The ranker picks between edits of that root. It cannot recreate an absent vocal, instrument or arrangement.

## Learning

Keep and Pass are votes. Save a snapshot separately if you want to return to the sound. A small online logistic model compares the selected result with its source using ten measurements, including brightness, stereo width, rhythmic emphasis, sustain, repetition and distance from the source. In Live, let the sound settle for four bars before voting if you want to rate one position. Otherwise the vote reflects the last four bars of movements.

The next new branch, new audio import, freeze or Apply uses the active reference profile and those preferences to rank two candidate edits for each of 40 positions. The winner supplies material for the next generation. Existing maps, the two factory examples and the continuously running Live recipes do not change under your finger. Make a branch to hear the learned choices. A vote changes ranking immediately but it takes several examples to form useful preferences. Click the vote count to inspect weights, undo the latest vote, reset or transfer the model. A trained profile contains coefficients, vote counts and compact measurements of its reference material. Audio stays local. Save set includes audio so treat it like a recording.

## Signal path and checks

Live uses nine complementary stereo bands reading tempo-related taps from a rolling buffer. Loop maps use seventeen complementary bands, stereo-linked cut points and inherited edits. Morphing is a continuous blend of adjacent prepared voices, with correlation-based level compensation on loop maps. Changes have 13 ms of smoothing in addition to device and software latency. The audio callback runs separately from map rendering in the normal AudioWorklet configuration. A compatibility fallback uses larger buffers. Expect a few seconds to build a new map. Three complete maps are kept in memory. Older paths regenerate on recall.

Run `node VERIFY.cjs` from this folder for the optional engine test with a recent Node release. The packaged instrument does not require this test. The test feeds simulated stereo, checks dry return and four-bar capture, trains the ranker, tests recall at every cell and checks loop output against the exported blend. The Mac shell, output hardware, controller and round-trip latency have not been verified on a Mac. The pad currently uses pointer, touch or keyboard. There is no dedicated ZONA MIDI mapping in this build.

## Source

The complete UI, worker, audio code and two test loops are embedded in src/Rabbit-Hole.html. The main process is in src/main.cjs. The standalone app does not read or write SF-000 files. The icon and audio demos are original. The Grid mix uses a Kick Forge hit from SF-000 Grid. The embedded DM Mono and Space Grotesk fonts include their licenses at the end of the HTML.

- [Electron runtime release](https://github.com/electron/electron/releases/tag/v45.8.2)
- [BlackHole virtual audio driver](https://github.com/ExistentialAudio/BlackHole)
