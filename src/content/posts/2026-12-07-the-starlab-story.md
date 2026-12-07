---
title: "The Starlab story: from one USB dongle to a backyard radio observatory"
date: 2026-12-07T12:00:00
summary: "Eight weeks, a pile of SDRs, an attic full of antennas, a dish that hears the Milky Way, and a little telescope on the roof. Here's how Starlab Observatory came together, including everything that didn't work."
project: starlab
tags: [starlab, sdr, satellites, radio-astronomy, hydrogen-line, astrophotography, goes, meteor]
---

Starlab Observatory started the way most of my projects start: I bought one cheap thing, got curious, and kept going. A couple of months later I have a dedicated Linux box, about a dozen receivers, an attic that looks like a porcupine, a dish in the backyard that picks up hydrogen gas thousands of light-years away, and a small telescope on the roof.

This is the whole story so far: how it started, what's running now, the outside projects I've plugged into it, and a lot of things that didn't work the first time.

## Where it started: one dongle and a MacBook

The very first receiver was a Nooelec NESDR SMArt v5, a $40 RTL-SDR stick, plugged into my MacBook running SDR++. My first goal was the most basic one there is: listen to airband and hear planes talking to the tower. That alone took some fighting. Antenna placement, gain, and figuring out which squiggles on the waterfall were real signals versus my own laptop.

Then it snowballed. A HackRF One with a PortaPack. An SDRplay RSP1B. An Airspy R2. A discone antenna in the attic feeding the RSP1B. At some point I realized I'd stopped "trying out SDR" and was building a station, and a station needs a proper home.

## Giving it a home: the observatory box

In October I put together a dedicated machine for it, called **observatory**: an Intel Core Ultra 7 265K, 32 GB of RAM, an NVIDIA RTX PRO 2000 Blackwell (16 GB), and two 1 TB NVMe drives, running Ubuntu. It lives headless in the radio room and I reach it remotely. I don't touch it unless I'm plugging in another radio.

![Coax runs coming down the wall of the radio room](./img/starlab/radio-room-wall.jpg) ![The observatory box on the floor with receivers and cables](./img/starlab/observatory-box.jpg)

<p class="cap">The radio room. Every coax run from the attic comes down that wall and lands at the receivers next to the observatory box.</p>

![The radio room desk](./img/starlab/desk.jpg)

<p class="cap">Mission control, such as it is.</p>

The software is the real project. I started the [Starlab Observatory repo](https://github.com/TommytheMonkey/starlab_observatory) on October 14, and the first two weeks were basically a sprint through the foundation:

- **One scheduler for every receiver.** A broker service owns every SDR. Automatic satellite passes, manual jobs, and background listening all book time through it, locked by the device's serial number, so two things can never grab the same dongle at once. Satellite passes beat manual use, manual use beats background work, and nothing ever interrupts a recording that's already running.
- **Satellite operations.** A rolling 72-hour forecast of weather-satellite passes, with readiness checks on every pass (receiver present, right antenna, enough disk, fresh orbital data) and a state machine that tracks each pass from scheduled to decoded. If a pass fails or gets missed, it records why.
- **An RF signal-path editor.** A drag-and-drop page that models how every antenna, filter, amplifier, the antenna switch, and every receiver are actually wired, so the scheduler can check jobs against the real hardware.
- **Slack and Google Calendar.** Every planned recording shows up on a calendar, and a Claude-powered Slack bot can check status, book recordings, kick off decodes, and post images back to me.

The rules I wrote down at the start still hold up: fail closed, never claim something worked unless it was verified, everything runs locally, and **receive only**. There is no transmit path anywhere in the system.

## The attic antenna farm

Most of the antennas live in the attic, which turned out to be a great place for them: high, dry, and nobody has to look at them.

![QFH antenna mounted to a rafter in the attic](./img/starlab/attic-qfh.jpg) ![Laptop on a ladder in the attic showing a waterfall](./img/starlab/attic-laptop.jpg)

<p class="cap">The QFH going up on November 1, and testing it on the spot with a laptop balanced on the ladder.</p>

![Discone and QFH in the attic](./img/starlab/attic-discone.jpg) ![Wide view of antennas in the attic rafters](./img/starlab/attic-overview.jpg)

What's up there now:

- **Discone** for general wideband listening, feeding a Nooelec SMArTee XTR through a LaNA preamp.
- **Copper V-dipole**, built specifically for the Russian METEOR-M weather satellites. It's about 40 feet up with the opening pointed north, with a SAWbird preamp right at the antenna and about 50 feet of coax down to the RSP1B.
- **QFH** (quadrifilar helix) for 137 MHz. It caught my first METEOR images in November.
- **M2 satpack**, 2 m and 70 cm eggbeaters on a boom, getting hung in the rafters for the ISS and amateur satellites.

![M2 satpack eggbeater antennas assembled on the patio](./img/starlab/satpack.jpg)

<p class="cap">The M2 satpack, assembled on the patio and supervised by the dog.</p>

### What worked, what didn't

METEOR was a good lesson in "the expensive radio isn't always the answer." The **SDRplay RSP1B on the copper V-dipole** has been by far my best METEOR setup. I have not had a good pass from the PlutoSDR or the Airspy R2, and I still don't know if that's gain staging, filtering, or me.

Preamps turned into their own side quest. Half of them want power through the coax (a bias tee), not every receiver can supply it, and getting it wrong means a dead preamp or a deaf receiver. On November 21 I swapped an **Airspy HF+ Discovery** onto the attic QFH (it's receiver OBS-R10 now: QFH → Nooelec FM bandstop → Uptronics 137.5 MHz preamp). The HF+ has no bias tee at all, so external USB bias-tee injectors are now part of the kit.

![A small bias-tee module held between two fingers](./img/starlab/bias-tee.jpg)

<p class="cap">A small box, a lot of troubleshooting.</p>

## GOES from the patio

The other big weather-satellite win was **GOES-19**, the geostationary satellite parked over the Americas that sends down full-disk images of the whole hemisphere. For these I point the dish at GOES, run SatDump on my MacBook, and leave the laptop outside overnight with the lid closed.

![GOES-19 full-disk image in band 13 infrared](./img/starlab/goes19-band13.jpg)

<p class="cap">One of my first GOES-19 captures, October 23. Band 13, longwave infrared.</p>

![GOES full disk false color](./img/starlab/goes-false-color.jpg) ![GOES full disk longwave IR with color-enhanced cloud tops](./img/starlab/goes-longwave-ir.jpg)

<p class="cap">The same downlink, processed two ways: false color, and longwave IR with the coldest cloud tops colored in.</p>

Stack two days of those and you get the Earth breathing:

<video src="/media/goes-fulldisk-nov9-11.mp4" controls muted loop playsinline></video>

<p class="cap">GOES full disk, November 9–11.</p>

## Listening for more than weather satellites

Once the scheduler was solid, I started adding "watches," long-running jobs that borrow a receiver whenever the satellite schedule doesn't need it.

- **Pirate Watch (November 11).** Around-the-clock monitoring of the 243–270 MHz UHF military satcom band, which is famous for people illegally using old satellites as a repeater. It learns the noise floor, catches voice bursts, records each one, and transcribes it with Whisper on the observatory's GPU. It also has a live waterfall, a clip library, and Slack alerts if the receiver falls off USB, which happened enough that it now power-cycles a wedged receiver's USB hub port by itself.
- **ISS audio and APRS (November 13).** ISS passes produce Doppler-corrected FM audio you can play right from the recordings page, and APRS packets get decoded (with Direwolf) into a packet viewer with a map of reported positions.
- **SSTV Watch (November 24).** The Airspy HF+ listens on the HF slow-scan TV calling frequencies, catches pictures people send over the air, scores them, and posts the good ones to a gallery and to Slack. ISS SSTV images land in the same gallery.

![SSTV image of the Space Shuttle received from the ISS](./img/starlab/sstv-shuttle.jpg) ![SSTV image with NA1SS and RS0ISS callsigns](./img/starlab/sstv-ariss.jpg)

<p class="cap">Slow-scan TV images from the ISS. Grainy, noisy, and I love them.</p>

- **Stratolink (November 27).** Balloon tracking for my upcoming balloon launches: Meshtastic LoRa trackers heard by SenseCAP M2 ground stations, with a mission-control map, altitude charts, and flight recording.

## Plugged in: BlueWatch and ShadowBroker

Not everything in Starlab is mine. Two open-source projects I've plugged into it deserve a real shout-out:

**[BlueWatch](https://github.com/PolarPatch/BlueWatch)** by p0larpatch started as a Raspberry Pi tool that passively watches the Bluetooth devices around your house so an unfamiliar one stands out. Version 2.0 added RTL-SDR and HackRF support: it runs rtl_433 to decode 433 and 868 MHz devices (tire-pressure sensors, weather stations, doorbells, utility meters), learns each band's normal noise floor, and alerts when something looks like a jammer. Like Starlab, it's receive-only by design and runs entirely locally, which made it a natural fit. RTL-SDR.com has [a good write-up of 2.0](https://www.rtl-sdr.com/bluewatch-2-0-passive-neighborhood-radio-monitor-adds-rtl-sdr-and-hackrf-support/).

**[ShadowBroker](https://github.com/BigBodyCobain/Shadowbroker)** by BigBodyCobain is a self-hosted OSINT dashboard that pulls dozens of public feeds onto one map: aircraft, ships, satellites, GPS jamming, earthquakes and more. Starlab is great at what my antennas hear; ShadowBroker puts that in the context of everything else that's happening overhead and around the world.

Both are great examples of what I love about this hobby: someone builds a thing for themselves, open-sources it, and suddenly your station can do something it couldn't do yesterday. Go give them a star.

## Radio astronomy: hearing the Milky Way

This is the part of the project that still blows my mind.

Every hydrogen atom in space can emit a faint radio signal at exactly 1420.405 MHz, the famous "21-centimeter line." A single atom only does it about once every 11 million years, but the gas between the stars is so enormous that, added up, there's a steady signal coming from every direction along the Milky Way. Radio at 21 cm also passes straight through the dust that blocks visible light.

The best part is that because every atom transmits on the exact same frequency, any shift you measure comes purely from motion. Gas moving toward us shows up slightly higher in frequency; gas moving away, slightly lower. So a spectrum becomes a speed map, and with the galaxy's rotation, a rough distance map. That's how astronomers first mapped the Milky Way's spiral arms in the 1950s, and you can do a small version of it from a backyard.

### First light (October 21)

The dish is a [KrakenRF Discovery Dish](https://www.krakenrf.com/) with the hydrogen-line feed (I also have the S-band feed for later).

![KrakenRF Discovery Dish boxes](./img/starlab/dish-boxes.jpg) ![Tommy holding the Discovery Dish on its tripod in the yard](./img/starlab/dish-first-light.jpg)

<p class="cap">October 21: boxes in the morning, first light that evening.</p>

The first night, with the Airspy R2 on the dish, the test was simple: does pointing the dish at the sky produce anything different from no antenna at all? It did. There's a bump right at the hydrogen line.

![Airspy spectrum comparison: no antenna vs. dish connected](./img/starlab/hline-airspy-comparison.jpg)

<p class="cap">No antenna vs. dish connected. The red line is 1420.405 MHz. That little bump was enough to keep me up way too late.</p>

### Making it a real instrument

One evening of fiddling isn't science, so I built a proper recorder: a Raspberry Pi 5 with an RTL-SDR Blog V3, in a weatherproof box under the dish, running on battery. It does **frequency switching**: 10 seconds tuned on the hydrogen line, then 10 seconds tuned a couple of MHz away, over and over. Dividing one by the other cancels out the receiver's own lumps and bumps and leaves just the sky.

The dish doesn't move. It's a **drift scan**: I point it at one spot, and the Earth's rotation sweeps the beam across the sky all night.

![The dish at night in the backyard](./img/starlab/dish-night.jpg) ![The dish on its tripod next to the covered recorder box](./img/starlab/dish-tripod.jpg)

![Hydrogen in the Milky Way, night of October 25–26](./img/starlab/hline-poster-oct25.jpg)

<p class="cap">The night of October 25. The beam swept through Cepheus and Cassiopeia along the plane of the Milky Way. The bright band is gas in our own Local (Orion) Arm; farther arms show up as fainter bands at more negative speeds.</p>

### Five nights stitched together

Between October 24 and 28 I recorded five sessions: 10,597 spectra and about 60 hours of data. Spectra taken at the same sidereal time look at the same patch of sky, so the nights stack into one 24-hour picture.

![Hydrogen in the Milky Way, all nights stitched](./img/starlab/hline-stitched.jpg)

<p class="cap">The bright vertical band is local gas. The second band that peels off toward negative speeds when the beam crosses Cassiopeia–Perseus–Auriga is the <strong>Perseus Arm</strong>, another spiral arm of our galaxy, from my backyard.</p>

<video src="/media/hline-sidereal-day.mp4" controls muted loop playsinline></video>

<p class="cap">One full sidereal day of hydrogen, all nights merged.</p>

![Longitude-velocity map of Milky Way hydrogen](./img/starlab/hline-lv-map.jpg)

<p class="cap">The classic longitude–velocity map, built from every spectrum taken within 8° of the galactic plane. Same diagram astronomers used in the 1950s to trace the spiral arms.</p>

### Trials and tribulations

Of course it wasn't smooth:

- **Interference everywhere.** Every receiver has its own spurs, and real-world interference drifts around. The processing code now patches out fixed spur channels and drifting interference before anything gets plotted. On the latest run that was 648 fixed spur channels and over 136,000 drifting-interference samples.
- **Not all dongles are equal.** On October 27 I switched from the RTL-SDR V3 to a V4. Same dish, same sky, and the hydrogen line came in about half as strong. When I stitched the nights together, I had to scale the V4 data by 2.08× to match.
- **Upgrading the receiver.** In late November I ran stability tests and diagnostics, then moved the recorder to an SDRplay RSPduo with an external bias tee powering the feed's LNA.

### The latest run (December 5–6)

With the RSPduo, I pointed the dish due north at 45° elevation and let it run for 19.9 hours: 3,561 spectra. The beam never actually crossed the Milky Way's plane, which makes it a nice experiment of its own. It came closest in the evening, about 18° away in Cepheus, where the line is strongest: gas in our own neighborhood moving at nearly the same speed we are. By morning the beam was pointed 37° away from the plane, out of the galaxy's thin disk, and the signal shrank to the thin layer of local gas around us.

![Hydrogen in the Milky Way, night of December 5–6](./img/starlab/hline-poster-dec5.jpg)

![Close-up of the dish mount](./img/starlab/dish-mount.jpg)

<p class="cap">The dish mount, which has needed its own share of attention.</p>

## The optical side: a telescope on the roof

Radio got me looking up, so naturally I wanted to see things too. I set up a **ZWO Seestar S30 Pro** smart telescope on the roof in early November. It's a small, fully automatic scope: you pick a target, it finds it, tracks it, and stacks 10-second exposures for as long as you let it run. These are mostly 40 minutes or so each.

![Orion Nebula, M42](./img/starlab/seestar-m42.jpg) ![Rosette Nebula, NGC 2237](./img/starlab/seestar-rosette.jpg)

<p class="cap">The Orion Nebula (M42) and the Rosette Nebula (NGC 2237).</p>

![Horsehead and Flame Nebulae, IC 434](./img/starlab/seestar-horsehead.jpg) ![Andromeda Galaxy, M31](./img/starlab/seestar-m31.jpg)

<p class="cap">The Horsehead (IC 434) and the Andromeda Galaxy (M31), 2.5 million light-years away.</p>

![The Pleiades, M45](./img/starlab/seestar-m45.jpg) ![North America Nebula, C20](./img/starlab/seestar-north-america.jpg)

<p class="cap">The Pleiades (M45) and the North America Nebula (C20).</p>

![California Nebula, NGC 1499](./img/starlab/seestar-california.jpg) ![Veil Nebula, SH2-103](./img/starlab/seestar-veil.jpg)

<p class="cap">The California Nebula (NGC 1499) and part of the Veil Nebula.</p>

![The Sun through a solar filter](./img/starlab/seestar-sun.jpg) ![Half moon](./img/starlab/seestar-moon.jpg)

<p class="cap">Closer to home: the Sun (with a solar filter) on November 13 and the Moon on November 18.</p>

The nebulae are what hooked me. I want bigger, higher-resolution images of them, so I've preordered a **Dwarflab Draco SHO**. I went back and forth between that, the Celestron Origin, and the Vaonis Vespera Pro for longer than I'd like to admit, and decided to stick with the Draco and wait.

## Where it's going

The list keeps growing, but here's what's next:

- **The autonomous agent.** The end goal is a local AI agent that lives on my DGX Spark, continuously scans across all the receivers, switches antennas on its own, notes anything interesting (voice traffic, odd signals, satellite passes), and messages me on Slack. I can message it back and ask it to go hunt for something specific.
- **ISS and amateur satellites** on the satpack, once it's hanging in the rafters.
- **GhostNet**, the HF digital emergency communications network. The Airspy HF+ was originally bought for this.
- **Both 137 MHz antennas at once** on an SDRplay RSPduo.
- **L-band and S-band** with the Discovery Dish, using a PlutoSDR on the S-band feed.
- **A portable satellite cyberdeck** in a Pelican case to take the dish on the road.
- **More hydrogen.** Pointing south toward the inner galaxy, more nights, cleaner data.

## Credits and links

- [Starlab Observatory on GitHub](https://github.com/TommytheMonkey/starlab_observatory): the code for all of this, MIT licensed
- [BlueWatch](https://github.com/PolarPatch/BlueWatch) by p0larpatch
- [ShadowBroker](https://github.com/BigBodyCobain/Shadowbroker) by BigBodyCobain
- [SatDump](https://github.com/SatDump/SatDump): the decoder behind the METEOR and GOES images
- [SDR++](https://github.com/AlexandreRouma/SDRPlusPlus): where it all started
- [Direwolf](https://github.com/wb2osz/direwolf): APRS decoding
- [KrakenRF](https://www.krakenrf.com/): the Discovery Dish
- [RTL-SDR.com](https://www.rtl-sdr.com/): the best rabbit hole on the internet

More soon, and if history is any guide, it'll be about something that didn't work.
