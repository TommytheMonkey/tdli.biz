---
title: "Starlab Observatory: where it stands"
date: 2026-12-07T10:00:00
summary: "A home RF observatory, a growing pile of SDRs, and an attic that's slowly turning into an antenna farm. Here's the current state of things."
project: starlab
tags: [starlab, sdr, antennas, satellites]
---

Starlab Observatory started as "I wonder what's on the air around my house" and turned into a dedicated Ubuntu box, a stack of software-defined radios, and more coax than I care to admit. This post is the baseline: what's running today, what's worked, and where it's headed. Future posts will be the trials and tribulations.

## The brain

The core of the observatory is a box I named, creatively, **observatory**: a BOXX APEXX E3 with an Intel Core Ultra 7 265K, 32 GB of DDR5, an NVIDIA RTX PRO 2000 Blackwell, and two 1 TB NVMe drives, running Ubuntu. I run it headless and reach it remotely so I never have to physically touch it.

## The receivers

Each receiver gets an `OBS-Rxx` designation so the software (and I) can keep them straight. The current lineup includes:

| Receiver | What it's doing |
| --- | --- |
| SDRplay RSP1B | 137 MHz weather satellites on the copper V-dipole. By far my best METEOR receiver. |
| Airspy HF+ Discovery (OBS-R10) | On the attic QFH, through an FM bandstop and a 137.5 MHz preamp |
| Nooelec SMArTee XTR (OBS-R06) | Wideband on the discone, with a LaNA preamp |
| RTL-SDRs and a NESDR | General VHF/UHF, a Diamond helix, and an MLA-30 loop |

## The antennas

Most of the antennas live in the attic:

- **Discone** for general wideband listening.
- **Copper V-dipole**, built specifically for METEOR. It sits about 40 feet up with the opening pointed north, with a SAWbird preamp right at the antenna and about 50 feet of coax down to the RSP1B.
- **QFH** for 137 MHz. It caught my first METEOR images in November.
- **M2 satpack** (2m and 70cm eggbeaters) going up in the rafters for ISS and amateur satellites.

Outside, there's a KrakenRF Discovery Dish for L-band, S-band, and hydrogen-line work, plus a Raspberry Pi in a weatherproof box quietly recording the hydrogen line around the clock.

## What's worked, what hasn't

- ✅ **METEOR imagery.** The RSP1B + V-dipole combination is the winner so far.
- ✅ **Software features.** SSTV watch and pirate-radio watch are both built and running.
- ❌ **PlutoSDR and Airspy R2 for METEOR.** Neither has given me a good pass yet. Not sure if it's gain staging, filtering, or me.
- 🔧 **Powering preamps.** The HF+ has no bias tee, so I've got USB bias-tee injectors on order.

## Where it's going

The long-term goal is a permanent, automated monitoring system with a local AI agent in charge. It would continuously scan across the receivers, switch antennas on its own, adjust settings, note anything interesting (voice traffic, odd signals, satellite passes), and message me on Slack. I'll be able to message it back and ask it to go look for something specific.

Next on the list:

- Get the satpack hung and start chasing the ISS.
- Monitoring for GhostNet, the HF digital emergency network.
- Possibly an SDRplay RSPduo feeding both 137 MHz antennas at once.

More soon, probably about something that didn't work.
