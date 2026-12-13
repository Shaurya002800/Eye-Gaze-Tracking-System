# Hardware and signal acquisition for non-invasive EEG / EOG / EMG (low-cost custom board), status as of November 2026

Research note conventions:
- "Cited Findings" are things read in a source during this research session (15 Nov 2026). Where the figure came from a search-result summary rather than a full-text read, it is marked "(snippet)". Where the search summary did not make clear which of several returned papers a number belongs to, it is marked "(attribution not pinned)".
- Prices: almost every price page returned by search was undated; the OpenBCI shop page could not be fetched directly (HTTP 429). Treat all prices as "last seen" figures, not confirmed late-2026 quotes.
- Anything from general engineering knowledge that I could not tie to a fetched source is placed under Inferences or Gaps and labelled as such.

---

## 1. Electrical characteristics of EEG, EOG, EMG at the skin, and what the acquisition chain needs (noise floor vs physical limit)

### Takeaway
Scalp EEG is a tens-of-microvolt, sub-100 Hz signal riding on electrode DC offsets and mains common-mode that are thousands to millions of times larger; EOG is larger and slower, surface EMG larger and faster. A modern integrated front-end such as the ADS1299 (1 µVpp ≈ 0.15 µVrms input-referred in 0.01-70 Hz, 1 GΩ input impedance, -110 dB CMRR, 24-bit, built-in bias drive) is already at or below the noise contributed by the electrode-skin interface, so electrodes, contact quality, cabling and common-mode handling, not the chip, set the practical noise floor.

### Cited Findings
Signal characteristics (ranges disagree between references; treat as order-of-magnitude):
- EEG: 1-100 µV at ~0.01-100 Hz in one table; 10-100 µV at 0.5-100 Hz in a textbook-style table; another source gives 10-200 µV with most activity in 0.5-25 Hz (snippet) — [URI BME362 Biopotentials handout](https://www.ele.uri.edu/courses/bme362/handouts/Biopotentials.pdf); [PMC9995635 Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9995635/table/Tab1); [IIT Roorkee virtual lab biosignals theory](https://bsp-iitr.vlabs.ac.in/exp/biosignals-awareness/theory.html)
- EOG: 0.4-1 mV at 0-50 Hz in one table; 0.05-3.5 mV at 0.1-20 Hz in another (the search summary printed "V", which is almost certainly a mV unit slip) (snippet) — [PMC9995635 Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9995635/table/Tab1); [URI handout](https://www.ele.uri.edu/courses/bme362/handouts/Biopotentials.pdf)
- EMG: surface EMG commonly listed around 25-5,000 Hz (other tables 50-10,000 Hz), amplitudes from microvolts to roughly 10 mV depending on electrode type (snippet) — [URI handout](https://www.ele.uri.edu/courses/bme362/handouts/Biopotentials.pdf); [PMC9995635 Table 1](https://pmc.ncbi.nlm.nih.gov/articles/PMC9995635/table/Tab1)
- The readout circuit must reject transistor 1/f noise, mains interference and electrode DC offset; driven-right-leg circuits are standard on clinical ECG/EEG front ends (snippet) — [URI handout](https://www.ele.uri.edu/courses/bme362/handouts/Biopotentials.pdf)

Source (electrode-skin) impedance:
- Electrode-skin impedance reported as roughly 150-200 kΩ before gel and 5-10 kΩ after gel application; gel electrodes drift from about 5 kΩ to 15 kΩ within 5 hours as gel dries; another source gives 5-20 kΩ for wet electrodes (snippet, attribution not pinned between the two links) — [PMC4168519](https://pmc.ncbi.nlm.nih.gov/articles/PMC4168519); [PMC9855417](https://pmc.ncbi.nlm.nih.gov/articles/PMC9855417)
- High dry-contact impedance is compensated by raising amplifier input impedance with active electrodes (buffer at the electrode); input impedance up to tens of GΩ is cited (snippet) — [PMC4168519](https://pmc.ncbi.nlm.nih.gov/articles/PMC4168519); design-metric review: [Xu et al., TU Delft repository](https://repository.tudelft.nl/file/File_0d85ae59-f110-49dd-bb92-282a10ec16e5); [Chi, Jung, Cauwenberghs dry/non-contact review](https://isn.ucsd.edu/pub/papers/rbme10.pdf)

What a reference front-end provides (TI ADS1299 datasheet SBAS499C, read directly from the PDF text):
- 8 simultaneous-sampling 24-bit delta-sigma channels each with a PGA (gain 1, 2, 4, 6, 8, 12, 24); data rate 250 SPS to 16 kSPS — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- Input-referred noise 1 µVpp typ over 0.01-70 Hz at gain 24 (10 s of data, inputs shorted); 1.35 µVpp max at 25 °C on a 1-second window — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- Datasheet noise tables (inputs shorted, 5 V supply, 4.5 V reference, typical at 25 °C; peak-to-peak is about 6.6x RMS at low data rates). At gain 24: 0.14 µVrms / 0.98 µVpp at 250 SPS (65 Hz bandwidth); 0.20 µVrms / 1.39 µVpp at 500 SPS; 0.28 µVrms / 1.97 µVpp at 1 kSPS (262 Hz); 0.40 µVrms / 2.79 µVpp at 2 kSPS (524 Hz). At 250 SPS with lower gain: 0.16 µVrms (gain 12), 0.20 µVrms (gain 8), 0.23 µVrms (gain 6), 0.31 µVrms (gain 4), 0.57 µVrms (gain 2), 1.08 µVrms / 7.59 µVpp (gain 1) — [TI ADS1299 datasheet, Tables 1-4](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- DC input impedance 1000 MΩ (500 MΩ with 6 nA lead-off current source on); input capacitance 20 pF; input bias current ±300 pA — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- CMRR -110 dB (limit) / -120 dB typ at 50 and 60 Hz; PSRR 96 dB; SNR 121 dB — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- Differential input range is ±VREF/gain (VREF = 4.5 V), i.e. the electrode offset the chip can swallow depends on gain — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- Built-in patient bias (DRL) amplifier with 2 µVrms integrated noise in 150 Hz; lead-off detection and test signals built in; SRB1/SRB2 pins for common reference routing — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- Analog supply 4.75-5.25 V, digital 1.8-3.6 V; power 39 mW typ for 8 channels (22 mW for the 4-ch ADS1299-4, 30 mW for the 6-ch ADS1299-6) — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- TI engineers: the input RC filters on an ADS1299 design are anti-aliasing filters for out-of-band noise, not mains filters; the active bias electrode suppresses common-mode but mismatch between INxP and INxN paths converts residual common-mode into differential noise — [TI E2E thread 869855](https://e2e.ti.com/support/data-converters/f/73/t/869855)

Noise floor and physical limit:
- Thermal noise of the source follows V = sqrt(4kTBR); a patent example quotes ~1 µVrms for a 1 MΩ electrode over 150 Hz, and amplifier noise of ~0.5 µVrms over 150 Hz (patent text, illustrative, not peer-reviewed) — [US patent 9,907,482](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9907482)
- A "good" electrode shows about 1-2 µVrms over ~0.1-100 Hz; a commercial reference electrode measured 1.0 µVrms and a dry carbon-nanotube prototype 1.4 µVrms; electrodes with intrinsic noise above a few µV perform poorly for EEG — [ENOBIO dry electrode tests, arXiv physics/0604015](https://arxiv.org/pdf/physics/0604015)
- Electrode impedance drives amplifier compatibility and total input-referred noise; a 2020 IEEE Sensors Journal review benchmarks passive/active dry electrodes and amplifiers against IFCN and IEC 80601-2-26 requirements — [Impedance and Noise of Passive and Active Dry EEG Electrodes: A Review](https://hdl.handle.net/11250/2733137)
- A 2026 open-hardware paper (BioListener) treats 6 µVpp as the input-noise limit taken from IEC 60601-2-26 and reports 1.99 µVpp and 5.68 µVpp for its two front-end variants, with CMRR over 100 dB (snippet) — [CEUR-WS Vol-4300 paper 25](https://ceur-ws.org/Vol-4300/paper25.pdf)

### Inferences
- Own calculation from the Johnson formula (T = 300 K): 10 kΩ over 70 Hz gives ~0.11 µVrms; 100 kΩ gives ~0.34 µVrms; 1 MΩ over 150 Hz gives ~1.6 µVrms (the patent's "about 1 µV" is a rough figure). The ADS1299's 1 µVpp is about 0.15 µVrms (dividing by ~6.6), i.e. equal to the thermal noise of a ~15-20 kΩ resistor in the same band. With gelled electrodes (5-20 kΩ) chip noise and electrode thermal noise are comparable; with dry electrodes (100 kΩ to MΩ) and with real electrochemical/interface noise of ~1-2 µVrms, the electrode dominates by an order of magnitude. A better chip buys almost nothing; better contact does.
- The datasheet tables show the gain/rate trade-off is mild: dropping from gain 24 to gain 8 at 250 SPS raises noise only from 0.14 to 0.20 µVrms while tripling the tolerable electrode offset (±187.5 mV to ±562.5 mV), and running at 1 kSPS for EMG costs only 0.28 µVrms at gain 24. So one chip at 1 kSPS, gain 8-12 on dry/EEG channels and lower gain on EMG, stays well under the ~1-2 µVrms electrode noise.
- 24-bit resolution is used to avoid AC coupling, not for precision: at gain 24 with VREF 4.5 V the differential range is ±187.5 mV and one LSB is ~0.02 µV, so a few-hundred-mV electrode offset and a µV-level EEG fit in the same conversion and the offset is removed digitally. At gain 24 a large dry-electrode offset drift can still rail a channel, so builders often drop to gain 8-12 for dry electrodes (trade: slightly higher input-referred noise).
- Sampling: 250 SPS is adequate for EEG/EOG (band below ~100 Hz). Surface EMG energy extends to several hundred Hz, so EMG channels want 1 kSPS or more; the ADS1299 can run all channels at 1-2 kSPS at some cost in noise per sample, which is irrelevant for mV-level EMG.
- CMRR arithmetic: the chip's -110 dB is only reached if electrode impedances are matched. With 1 GΩ input impedance and a 100 kΩ electrode imbalance, the impedance divider alone limits effective CMRR to about 80 dB (1e5/1e9); with 5 kΩ imbalance it is ~106 dB. This is why dry electrodes need either active buffering or a working closed-loop bias drive, and why 50 Hz is the first thing every DIY builder fights.
- For a combined EEG + EOG + EMG board, one 8-channel 24-bit simultaneous-sampling AFE can serve all three signal types because gain is per-channel programmable; the EMG channel should use lower gain and bipolar (differential) inputs, the EEG channels referential inputs via SRB.

### Gaps
- I did not retrieve a single authoritative table (e.g. Webster, or IFCN/IEC 80601-2-26 text) for amplitude/bandwidth; the figures above are from lecture handouts and review tables that disagree with each other, especially on EOG amplitude and EMG bandwidth.
- No measured value was found for skin-electrode impedance of dry comb electrodes specifically (commonly quoted as hundreds of kΩ to MΩ; not verified this session).
- IEC 80601-2-26 (EEG particular standard) requirements were only seen second-hand (6 µVpp noise limit as quoted by the BioListener paper).

---

## 2. Integrated analogue front-end chips, microcontrollers and wireless links

### Takeaway
The TI ADS1299 family remains the default EEG front-end in essentially every open design (OpenBCI Cyton, PiEEG, HackEEG, Cerelog ESP-EEG); it is expensive in single quantities (roughly EUR 63 to USD 77 per chip at distributors, versus USD 36 at 1,000 units at launch). Cheaper siblings (ADS1292, ADS1298) are ECG-grade and noisier; the Analog Devices AD7771 is a general-purpose 8-channel ADC used in FreeEEG32. Common pairings are ESP32-class (Wi-Fi/BLE), Raspberry Pi over SPI, STM32, and Arduino-class boards.

### Cited Findings
- ADS1299 / ADS1299-4 / ADS1299-6: 8 / 4 / 6 channels, 24-bit, 250 SPS-16 kSPS, 1 µVpp (70 Hz BW), 300 pA bias current, -110 dB CMRR, TQFP-64 (12 mm x 12 mm), 5 V analog supply, status ACTIVE on TI's product page; no 1ku price shown on the page when fetched — [TI ADS1299 product page](https://www.ti.com/product/ADS1299); [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- ADS1299 pricing seen: USD 36 each at 1,000 pieces at launch (2012-era); Farnell EUR 63.35 for 1+ (ex VAT, undated listing); Digi-Key USD 77.28 (ADS1299IPAG) and USD 74.28 (tape and reel), undated (snippet) — [Electronic Design launch article](https://www.electronicdesign.com/component-connection/article/21802605/brainwave-chip-cuts-noise-by-75); [Farnell ADS1299IPAG](https://ie.farnell.com/texas-instruments/ads1299ipag/afe-8-ch-24bit-spi-5-25v/dp/3008467); [Digi-Key ADS1299 page](https://www.digikey.bg/en/product-highlight/t/texas-instruments/ads1299-afe)
- ADS1292 (2-channel, 24-bit ECG AFE): integrated PGAs, right-leg drive, reference, oscillator, lead-off; 335 µW per channel. A TI engineer states the ADS1291/92 has "too much noise for EEG" and less gain than the ADS1299 (snippet) — [Power Systems Design, TI launch note](https://powersystemsdesign.com/ti-introduces-industrys-first-single-and-dual-channel-16-and-24-bit-ecgeeg-analog-front-ends/6); [TI E2E: ADS1292 vs ADS1298 for EEG](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/427182/ads1292-vs-ads1298-why-is-ads1298-1299-more-suitable-for-eeg-than-ads1292)
- ADS1298 (8-channel, 24-bit): 4 µVpp input-referred noise (150 Hz BW, gain 6), 0.75 mW per channel; the same TI thread says the ADS1299 gives under 1 µVpp at 250 SPS, gain 24 and that EEG generally needs high channel counts (snippet) — [Electronic Design, "AFEs target ECG, EEG measurements"](https://www.electronicdesign.com/technologies/analog/article/21789719/afes-target-ecg-eeg-measurements); [TI E2E thread](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/427182/ads1292-vs-ads1298-why-is-ads1298-1299-more-suitable-for-eeg-than-ads1292)
- AD7771 (Analog Devices): 8-channel, 24-bit simultaneous-sampling ADC with single-ended or true differential inputs, EEG listed among applications; FreeEEG32 uses four of them for 32 channels with an ARM Cortex-M7 (STM32H7-class) MCU; vendor claims ~0.2 µVrms on shorted channels at 512 SPS (vendor-side, not independent); AD7771 supply shortages were reported in 2021 (snippet) — [FreeEEG32 on Crowd Supply](https://www.crowdsupply.com/neuroidss/freeeeg32); [FreeEEG32 beta on OSH Park](https://oshpark.com/shared_projects/8ZOTQkSD); [Hackster news](https://www.hackster.io/news/neuroidss-set-to-release-the-freeeeg32-electroencephalography-platform-5bd871d55e87)
- General-purpose multichannel 24-bit ADCs (ADS131M08, AD7771) are being used as lower-cost biopotential front-ends in 2026 open designs; BioListener reports 1.99 µVpp and 5.68 µVpp input noise for its two variants and CMRR above 100 dB with passive electrodes (snippet; which chip maps to which figure not verified) — [CEUR-WS Vol-4300 paper 25](https://ceur-ws.org/Vol-4300/paper25.pdf)
- AD8232: single-lead analog ECG front-end; benchmarked as a biopotential front-end in a 2023 Electronics paper (no figures retrieved) — [DOAJ record, Electronics Feb 2023](https://doaj.org/article/50ed3d4c6ec346909158e80f8e0518b3)
- MAX30001 (Analog Devices, ex-Maxim): single-channel biopotential (ECG) plus bioimpedance AFE, 18-bit, SPI, 30-bump wafer-level package, in production; ECG input-referred noise 0.46 µVrms / 3.1 µVpp typ over 0.05-40 Hz at gain 20 (about 4.6 µVpp over 0.05-150 Hz), 15.9 bits ENOB; the related MAX30001G specifies CMRR above 100 dB; ADI lists it from about USD 7.64 at 1k units, while single-unit distributor prices seen were about AUD 31 (element14) and about USD 122 (Digi-Key; looks anomalous) (snippet) — [Analog Devices MAX30001](https://www.analog.com/en/max30001); [MAX30001 datasheet](https://wcm-cce.cldnet.analog.com/media/en/technical-documentation/data-sheets/max30001.pdf); [Future Electronics summary](https://www.futureelectronics.com/resources/featured-products/maxim-integrated-max30001-integrated-biopotential-afe); [element14 AU listing](https://au.element14.com/analog-devices/max30001cwv-t/afe-1-ch-18bit-spi-2v/dp/3581856)
- Intan RHD2000 family: RHD2216 has 16 bipolar (differential) inputs; RHD2216/RHD2132 ship in 8 x 8 mm 56-pin QFN or bare die, RHD2164 in 104-pin BGA; ordering is via quote / distributor (White Mountain Systems) (snippet) — [Intan RHD2000 datasheet excerpt](https://pdf.medicalexpo.com/pdf/intan-technologies/rhd2000-series-digital-electrophysiology-interface-chip-datasheet/125325-211549.html)
- MCU / link pairings seen in shipping open designs: ESP32-C6 (Wi-Fi 6 / BLE) with a 3-channel analog amplifier in Upside Down Labs' NPG Lite; ESP32 + ADS1299 in Cerelog ESP-EEG; Raspberry Pi over SPI in PiEEG; Arduino shield in HackEEG and ardEEG; Cortex-M7 in FreeEEG32 — [CNX Software on NPG Lite](https://www.cnx-software.com/2025/07/31/neuro-playground-lite-a-multichannel-wireless-bio-signal-capture-board-for-hci-bci-projects/); [Cerelog ESP-EEG GitHub](https://github.com/Cerelog-ESP-EEG/ESP-EEG); [CNX Software on PiEEG](https://www.cnx-software.com/2023/04/03/pieeg-shield-for-raspberry-pi-enables-brain-computer-interfaces/); [HackEEG on Crowd Supply](https://crowdsupply.com/starcat/hackeeg); [Hackaday on ardEEG](https://hackaday.com/2024/05/08/ardeeg-lowers-the-cost-of-brain-computer-interfaces)

### Inferences
- For a board that must record a handful of EEG channels plus 2 EOG channels plus 1-2 EMG channels, a single ADS1299 (8 ch) is the lowest-risk choice: one chip, known noise, built-in bias drive and lead-off, large body of open reference layouts and firmware. The chip alone is likely USD 60-80 in single quantity as of the last-seen listings.
- The ADS1299-4 (4 ch) only makes sense for an EEG-only minimal build; channel count is the cheapest thing to over-provision because the chip dominates BOM cost only once.
- Cheaper routes trade noise for cost: ADS1298 (4 µVpp, ECG-grade) is acceptable for EOG and EMG and marginal for EEG; ADS1292 is adequate for EOG/EMG only; discrete instrumentation-amplifier + MCU ADC designs (BioAmp EXG Pill style) are fine for EMG/EOG and for large EEG rhythms (alpha, SSVEP at strong stimulus) but have limited resolution and no simultaneous multi-channel sampling.
- Wireless choice interacts with safety and noise: a battery-powered ESP32/nRF board streaming over BLE/Wi-Fi removes the USB ground path to mains (the main leakage and 50 Hz injection route). BLE throughput is ample for 8 channels x 250 SPS x 24 bit (~48 kbit/s) and for 1 kSPS (~192 kbit/s).

### Gaps
- No verified late-2026 price or stock level for any chip; TI's page showed no 1ku price when fetched and distributor listings were undated.
- MAX30001: specs above are from search snippets of the datasheet, not a full read; active power not found; it is a single-channel ECG-band part (noise specified only to 150 Hz, wafer-level package that is hard to hand-solder), so its suitability for EEG or for 500 Hz-band EMG is unverified. My reading is that it is a candidate only for a dedicated EOG or ECG channel.
- Intan RHD input-referred noise (commonly quoted ~2.4 µVrms) and chip price not retrieved.
- AD8232 noise/CMRR/price not retrieved.
- "Newer parts through 2026": no dedicated new EEG AFE from TI or ADI surfaced in searches; the only trend found was reuse of general-purpose 24-bit multichannel ADCs (ADS131M08, AD7771). I cannot rule out a new part that the searches missed.
- The MCU/radio used on the OpenBCI Cyton (PIC32 + RFduino-class 2.4 GHz dongle, from background knowledge) and Ganglion (nRF/Simblee BLE with an MCP3912 ADC) was not re-verified this session.

---

## 3. Existing open-source and low-cost hardware: channels, prices, independent validation

### Takeaway
There is a ladder from about USD 30-100 single/three-channel analog boards (Upside Down Labs), through USD 250-500 ADS1299 shields (PiEEG, HackEEG), to USD 1,000-2,500 OpenBCI boards and USD 400-1,500 consumer headsets; independent studies generally find OpenBCI Cyton signals close to research amplifiers (g.tec g.USBamp, BrainAmp) with weaker timing precision, and consumer dry headsets (Muse, Emotiv) usable for spectral measures but less stable than research systems.

### Cited Findings
Open hardware and maker boards:
- OpenBCI (prices as shown on shop pages returned by search; two collections show different numbers, neither dated): Cyton 8-ch USD 1,249.00 (another collection page shows USD 999.00); Cyton + Daisy 16-ch USD 2,499.00 (vs USD 1,999.00); Ganglion 4-ch USD 624.99 (vs USD 499.00); Galea (beta) USD 42,980.00 (snippet) — [OpenBCI shop, main collection](https://shop.openbci.com/collections/frontpage/openbci); [OpenBCI shop, EMG collection](https://shop.openbci.com/collections/frontpage/emg); [Galea product page](https://shop.openbci.com/zh-cn/products/galea); Ganglion USD 624.99 also quoted by a competitor comparison — [Neurosity Crown vs OpenBCI](https://neurosity.co/guides/neurosity-crown-vs-openbci)
- PiEEG: ADS1299-based open-source Raspberry Pi shield, 8 channels; listed at USD 350 in one comparison (USD 450 bundled with a Raspberry Pi 4 in another snapshot), 4-channel version USD 250; a 16-channel version was announced in 2024 (wet or dry electrodes) (snippet) — [PiEEG on Crowd Supply](https://www.crowdsupply.com/hackerbci/pieeg); [CNX Software](https://www.cnx-software.com/2023/04/03/pieeg-shield-for-raspberry-pi-enables-brain-computer-interfaces/); [Hackaday, 16-channel PiEEG](https://hackaday.com/2024/09/17/latest-pieeg-shield-now-offers-16-channels)
- HackEEG: ADS1299 Arduino shield, 8 channels at USD 495, stackable to 16/24/32 (USD 495-2,090) (snippet) — [HackEEG on Crowd Supply](https://crowdsupply.com/starcat/hackeeg)
- FreeEEG32: 32 channels from four AD7771, open source, listed at USD 199 in its own comparison table against "USD 500" for an OpenBCI Cyton (2021-era); USD 870 headset bundle; availability unclear after 2021 chip shortages (snippet) — [FreeEEG32 on Crowd Supply](https://www.crowdsupply.com/neuroidss/freeeeg32)
- Upside Down Labs BioAmp EXG Pill: single-channel analog biopotential front-end (ECG/EMG/EOG/EEG), 2 or 3 electrodes, 25.4 x 10 mm, input impedance quoted as 10^12 Ω; Crowd Supply launch pack USD 69 for two boards plus electrodes and cables (2021) — [Crowd Supply BioAmp EXG Pill](https://www.crowdsupply.com/upside-down-labs/bioamp-exg-pill); [BioAmp EXG Pill datasheet (Robu)](https://robu.in/wp-content/uploads/2024/04/BioAmp-EXG-Pill-Data-Sheet.pdf); [CNX Software](https://www.cnx-software.com/2021/08/16/bioamp-exg-pill-board-ecg-emg-eog-eeg-biosensing/)
- Upside Down Labs Neuro PlayGround (NPG) Lite: ESP32-C6, three-channel amplifier, Feather form factor (~65 x 23 mm), wireless; campaign prices from USD 99 (Explorer) and USD 149 (Ninja); production complete and shipping per campaign update; the maker warned prices rise after the campaign (snippet) — [NPG Lite on Crowd Supply](https://www.crowdsupply.com/upside-down-labs/neuro-playground-lite); [CNX Software](https://www.cnx-software.com/2025/07/31/neuro-playground-lite-a-multichannel-wireless-bio-signal-capture-board-for-hci-bci-projects/); a "DIY Neuroscience Kit Pro 2026 edition" is listed on [Tindie](https://www.tindie.com/products/upsidedownlabs/diy-neuroscience-kit-pro-2026-edition/)
- India pricing: the Upside Down Labs store lists NPG Lite at INR 8,999.00 (the page also lists Explorer, Ninja and Beast kits and the snippet does not say which kit the price is for); BioAmp EXG Pill is stocked by Robu.in (no price in the snippet) and the maker also sells via Amazon, Crowd Supply, Tindie and Mouser India (snippet) — [Upside Down Labs store, NPG Lite](https://khatri.odoo.com/shop/neuroplayground-npg-lite-101); [Robu.in Upside Down Labs brand page](https://st.robu.in/brand/upside-down-labs); [The Better India](https://thebetterindia.com/297572/delhi-engineer-deepak-khatri-designs-india-first-diy-neuroscience-kit-for-all-ages-upside-down-labs)
- Cerelog ESP-EEG: open ESP32 + ADS1299 board that advertises a true closed-loop bias (DRL) drive and criticises competitors for leaving the bias loop open (vendor claim) — [Cerelog ESP-EEG GitHub](https://github.com/Cerelog-ESP-EEG/ESP-EEG)

Consumer / prosumer headsets:
- Emotiv Insight: 5 channels, USD 499 (vendor guide updated Feb 2026); Emotiv EPOC X (14 ch saline): USD 1,199 per Emotiv, but a review site quotes USD 849 plus ~USD 99/yr subscription (conflict) — [Emotiv headset price guide](https://www.emotiv.com/blog/emotiv-headset-price-guide); [Emotiv EPOC X price guide](https://www.emotiv.com/blog/emotiv-epoc-x-price-guide); [GadgetReview 2026](https://www.gadgetreview.com/best-neurofeedback-devices-for-focus-sleep-in-2026)
- Muse S Athena: "typically around USD 400" in a 2026 guide; Neurosity Crown USD 1,499 hardware-only with free SDK (review-site figures, snippet) — [GadgetReview 2026](https://www.gadgetreview.com/best-neurofeedback-devices-for-focus-sleep-in-2026); [Neurosity Crown vs Muse S](https://neurosity.co/guides/neurosity-crown-vs-muse-s)
- g.tec Unicorn Hybrid Black: 8 hybrid (dry or gel) electrodes, 24-bit, 250 Hz per channel; price not shown in results (configurator/quote) — [g.tec Unicorn Hybrid Black](https://www.gtec.at/product/unicorn-hybrid-black/)

Independent validation:
- OpenBCI (8 ch) vs g.tec g.USBamp (Frey 2016): OpenBCI readings close to the medical-grade device in BCI use, g.tec still better overall; g.tec setup cost roughly 25x more; small study — [arXiv 1606.02438](https://arxiv.org/pdf/1606.02438); [SciTePress version](https://www.scitepress.org/Papers/2016/59545)
- OpenBCI Cyton vs Brain Products BrainAmp, simultaneous scalp recordings, multi-subject: Cyton EEG "highly similar to, but not identical to" research-grade output; authors note the Cyton is under-validated for ERP work (snippet) — [NSF PAR record](https://par.nsf.gov/biblio/10677835-comparing-simultaneous-scalp-eeg-recordings-from-openbci-cyton-brain-products-brainamp); [Sensors 26(4):1153](https://www.mdpi.com/1424-8220/26/4/1153)
- Cyton vs BrainAmp with the same cap: Cyton could detect stimulus-induced gamma oscillations — [IISc eprint, PLOS ONE 2023](https://eprints.iisc.ac.in/80304/1/plo_18-1_2023.pdf)
- Cyton + Daisy vs mBrainTrain Smarting Mobi (2023): large differences in temporal precision, with high timing variation on the OpenBCI system limiting time-domain (ERP) work, though judged a viable alternative for concealed/around-the-ear EEG overall — [KIT repository](https://publikationen.bibliothek.kit.edu/1000158516/150685856)
- Muse S Gen 2 and two other dry consumer headsets vs Brain Products actiCHamp Plus (Mikhaylov et al., Sensors 2024): comparison of resting-state spectral power — [PMC11679099](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11679099/)
- Emotiv EPOC Flex (saline) vs Neuroscan SynAmps2: captures data similar to research-grade and reliable auditory/visual ERPs — [PMC7427545](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7427545/)
- Emotiv EPOC X and Muse S vs research-grade Mindtooth Touch in real-world passive BCI: research-grade system had higher signal stability, fewer artefacts and more consistent neurometrics — [PubMed 41456250](https://pubmed.ncbi.nlm.nih.gov/41456250/)
- cEEGrid (around-the-ear) vs cap for tactile P300 BCI: 63% vs 81% four-class accuracy (chance 25%); P300 amplitude 1.87 µV on cEEGrid vs 3.53 µV at Cz — [Frontiers in Human Neuroscience 2024](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2024.1371631/full)

### Inferences
- The OpenBCI price discrepancy (USD 999 vs 1,249 for the Cyton, etc.) probably reflects a price increase or a stale/sale collection page; either way the Cyton is now 2-2.5x the "USD 500" still quoted in older comparisons, which strengthens the case for a custom ADS1299 board or a PiEEG/HackEEG-class shield.
- Because the Cyton, PiEEG, HackEEG and Cerelog boards all use the same ADS1299, the validation results for the Cyton against g.tec/BrainAmp are a reasonable proxy for what a competently laid-out custom ADS1299 board can achieve; the differences found (timing jitter) come from the radio/firmware/timestamping path, not the analogue chain. A custom design should therefore timestamp at the DRDY interrupt and include a hardware trigger/marker input if ERPs (P300, ErrP) matter.
- Consumer headsets (Muse, Insight) have fixed electrode sites (forehead/temporal) that do not cover occipital or central areas, so they are poor platforms for SSVEP/c-VEP or sensorimotor work regardless of amplifier quality.

### Gaps
- OpenBCI prices could not be confirmed on the live shop (HTTP 429 on two attempts); the two sets of prices conflict.
- No price found for g.tec Unicorn Hybrid Black, IDUN Guardian (in-ear EEG), NeuroSky MindWave, or Galea's non-beta pricing; no validation studies retrieved for Neurosity Crown, NeuroSky, IDUN, PiEEG, HackEEG, FreeEEG32 or BioAmp EXG Pill against research amplifiers.
- Current post-campaign USD prices of Upside Down Labs boards not verified; the only INR figure found is INR 8,999 for an unspecified NPG Lite kit, and no INR price was found for the BioAmp EXG Pill.
- FreeEEG32's current availability is unknown; the last firm information is 2021-era.

---

## 4. Electrode options and dry-vs-gel comparisons

### Takeaway
Gelled Ag/AgCl remains the reference (5-20 kΩ contact, lowest artefact rates); dry and saline systems now reproduce resting spectra and large ERPs (P300, VEP) with small or non-significant differences in controlled settings, but they lose on low-frequency noise, motion robustness and information-transfer rate, and reduced-area options (around-the-ear cEEGrid) give roughly half the P300 amplitude.

### Cited Findings
- Gel lowers electrode-skin impedance from roughly 150-200 kΩ to 5-10 kΩ; gel dries and impedance rises (5 to 15 kΩ within 5 hours); dry electrodes trade higher contact impedance for faster setup and comfort (snippet, attribution not pinned) — [PMC4168519](https://pmc.ncbi.nlm.nih.gov/articles/PMC4168519); [PMC9855417](https://pmc.ncbi.nlm.nih.gov/articles/PMC9855417)
- Zander et al. 2011: a three-channel dry system vs a conventional wet cap; ERP amplitude/temporal structure and spectral features did not differ significantly, with only slight differences in oddball classification accuracy; the paper also notes an earlier 64-electrode dry system showed a 30% bit-rate degradation against wet — [Frontiers in Neuroscience 2011](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2011.00053/full)
- Hinrichs et al. 2020 (16 healthy, 16 patients; 19 dry vs 19 wet electrodes on separate days): resting alpha and beta power not significantly different (p > 0.05); theta and delta power slightly higher with dry electrodes (p = 0.0004 and p < 0.0001); authors judge dry headset adequate for clinical use — [Scientific Reports 2020, PMC7090045](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7090045/)
- Dry EEG reliably detected mismatch negativity and resting-state connectivity despite lower SNR (Ehrhardt et al. 2024) — [Frontiers in Neuroscience 2024](https://www.frontiersin.org/journals/neuroscience/articles/10.3389/fnins.2024.1441799/full)
- Real-world benchmark, 530 participants at a public exhibition: dry system robust in moderate noise with artefact profiles comparable to controlled wet recordings, but more vulnerable to movement and environmental artefacts; wet systems overall less affected by artefacts (snippet) — [University of Essex repository, J. Neural Eng. manuscript](https://repository.essex.ac.uk/42395/)
- Dry-electrode c-VEP: a 15-electrode g.SAHARA dry c-VEP speller reached 76% accuracy and 46 bits/min over 32 targets (as cited in a later paper); dry setups needed longer data windows than the 1.05 s used with gel — [High-speed SSVEP BCI using dry electrodes, PMC6168577](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6168577/); [Streamlining cVEP paradigms, PMC12190882](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12190882/)
- Wet vs dry for c-VEP in eight subjects (bachelor's thesis): wet gave higher accuracy and ITR; a longitudinal follow-up reported 95.70% (active wet) vs 65.23% (passive) accuracy in one session — [Universidad de Valladolid thesis](https://uvadoc.uva.es/handle/10324/71284)
- Around-the-ear cEEGrid: N1/P1/P300 waveforms correlate strongly with cap EEG but with lower amplitude and SNR; motor-related potentials poorly captured (2017); tactile P300 BCI 63% vs 81% for cap (2024) — [Frontiers in Human Neuroscience 2017](https://www.frontiersin.org/articles/10.3389/fnhum.2017.00290/pdf); [Frontiers in Human Neuroscience 2024](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2024.1371631/full)
- Electrode intrinsic noise benchmark: ~1.0 µVrms (commercial reference) vs 1.4 µVrms (dry CNT prototype), 0.1-100 Hz — [arXiv physics/0604015](https://arxiv.org/pdf/physics/0604015)
- Active electrodes: buffer at the electrode gives very high input impedance and tolerates high contact impedance; key design metrics reviewed in Xu et al. and Chi et al. — [TU Delft repository (Xu et al.)](https://repository.tudelft.nl/file/File_0d85ae59-f110-49dd-bb92-282a10ec16e5); [Chi et al. review](https://isn.ucsd.edu/pub/papers/rbme10.pdf)

### Inferences
- The excess theta/delta power with dry electrodes (Hinrichs 2020) is the signature of contact/motion and sweat-related low-frequency noise; it matters most for slow signals (P300, ErrP, movement-related cortical potentials, EOG contamination) and least for narrow-band SSVEP at 8-20 Hz. So: SSVEP/c-VEP is the most dry-electrode-tolerant EEG paradigm; ErrP/P300 the least.
- Practical ordering for a first custom board: start with disposable gelled Ag/AgCl snap electrodes (forehead/mastoid/around eyes/forearm, where there is no hair) and gel or paste cup electrodes at hairy sites (Oz, Cz); move to dry comb or active dry electrodes only after the analogue chain is proven with gel, otherwise electrode and amplifier problems are indistinguishable.
- EOG and EMG sites are hairless, so cheap disposable ECG-type gel electrodes give research-grade contact there; the electrode problem is essentially an EEG-over-hair problem.

### Gaps
- No head-to-head numbers were retrieved for saline (sponge) electrodes, textile electrodes, or in-ear EEG vs scalp for SSVEP specifically; cEEGrid SSVEP validation was not found.
- No quantitative dry-vs-wet BCI accuracy meta-analysis was found; evidence is a set of small studies with different paradigms.
- Electrode prices (gold cup sets, dry comb, ThinkPulse active electrodes, disposable snaps) not verified as of late 2026.

---

## 5. Minimum electrode count and placement per target signal; accuracy with 1-8 channels

### Takeaway
Useful control signals can each be captured with very few electrodes if placed correctly: 1-3 occipital channels for SSVEP/c-VEP (about 64-93% depending on targets and window), 4-8 parieto-occipital channels for P300, 2 fronto-central channels (FCz, Cz) for error potentials at roughly 72-86% single-trial, 3 central channels (C3, Cz, C4) for motor imagery at a clear accuracy penalty, 2 channels (4-5 electrodes) for EOG, and 1-4 forearm/wrist channels for a small EMG gesture set. An 8-channel ADS1299 budget can cover a hybrid EOG + EMG + small EEG montage.

### Cited Findings
SSVEP / c-VEP (occipital):
- SSVEP accuracy vs channel count (10 subjects, parieto-occipital sensors): 64%, 69%, 80%, 82%, 84% for 1, 2, 3, 4, 5 channels; Chen et al. about 85% (20 subjects) with only Oz; Wei et al. 75-83% with four channels (12 subjects) (snippet, figures as cited in the paper's related work) — [Pattern Analysis and Applications (Springer), s10044-018-0758-4](https://link.springer.com/article/10.1007/s10044-018-0758-4)
- Single-channel CNN SSVEP, 35 subjects, 40 classes: 74.30% ± 20.85 accuracy, 57.51 bits/min; O1 was the best single channel — [Frontiers in Biomedical Technologies (TUMS)](https://fbt.tums.ac.ir/index.php/fbt/article/view/315)
- Single-channel separability strongest at O1, O2, Oz; up to four stimuli separable from one channel (7 subjects, exploratory) — [Sciforum paper 18792](https://sciforum.net/paper/18792)
- With four channels, ICA preprocessing increased online SSVEP accuracy by 8% — [ICA for a low-channel SSVEP BCI](https://typeset.io/pdf/independent-component-analysis-for-a-low-channel-ssvep-bci-275iro95ly.pdf)
- c-VEP with a single Oz electrode, four targets, ten participants: 92.6% mean accuracy; single bipolar Oz-Pz, six targets, 16 volunteers, template matching: 70.1%; reducing 16 to 6 electrodes (38 participants, online) lowers performance on average but retraining restores near-baseline ITR/accuracy for users whose system remained functional — [Streamlining cVEP paradigms (Brain Sciences 2025), PMC12190882](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12190882/)

P300 (parietal / parieto-occipital):
- Krusienski et al. 2008: adding PO7, PO8, Oz to Fz, Cz, Pz significantly improves classification; the resulting 8-channel set (Fz, Cz, P3, Pz, P4, PO7, Oz, PO8) is used as comparable to 64 electrodes — [PMC2349091](https://pmc.ncbi.nlm.nih.gov/articles/PMC2349091); [PMC3050994](https://pmc.ncbi.nlm.nih.gov/articles/PMC3050994)
- A 2015 Clinical Neurophysiology study found four posterior electrodes (PO8, PO7, POz, CPz) sufficient; online, no significant difference between reduced and full (32) configurations — [BVS record mdl-25316166](https://pesquisa.bvsalud.org/economia/resource/pt/mdl-25316166)
- Open dataset comparing 4 (Pz, POz, P7, P8), 6, 8 and 16 electrode P300 speller sets in 10 participants (LDA) — [Zenodo 13870023](https://zenodo.org/records/13870023)

Error potentials (fronto-central):
- Single-channel Cz or FCz: about 0.72 single-trial accuracy; xDAWN 0.75; a functional source separation spatial filter 0.92 (offline, Bayesian LDA) — [Univ. Politecnica delle Marche repository (CMPB 2019)](https://iris.univpm.it/retrieve/a619559a-aa8e-4ed3-9ebf-c92de2130333/CMPB_2019_1520_Original_V0%20%281%29.pdf)
- ErrPs can be detected from one or a few electrodes around FCz, with extra discriminative information from other regions — [Aalborg University, Sensors 2022](https://vbn.aau.dk/ws/files/462579731/sensors_22_01676_v2.pdf)
- CNN using only Cz and FCz: up to 86.1% test accuracy on a public dataset — [PMC10675448](https://pmc.ncbi.nlm.nih.gov/articles/PMC10675448)
- Cross-subject: a subject-independent decoder averaged 70%; a FCz + Cz baseline reached 76% (different setups) — [Frontiers in Human Neuroscience 2024](https://frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2024.1390714/full)

Sensorimotor rhythms / movement intention (C3, Cz, C4):
- Using only C3/Cz/C4 shortens preparation "at the expense of accuracy"; optimised subject-specific subsets recover it — [Arvaneh et al., IEEE TBME 2011](https://personal.ntu.edu.sg/ctguan/Publications/2011_Mahnaz_IEEE_TBME.pdf)
- Sequential backward floating search channel selection gives significantly higher accuracy (p < 0.001) than all channels and than C3/C4/Cz — [Frontiers in Neuroscience 2022](https://www.frontiersin.org/articles/10.3389/fnins.2022.1045851/full)
- Optimal channel number depends on the paradigm (two-class vs four-class) — [BioMedical Engineering OnLine 2015, PMC4618360](https://pmc.ncbi.nlm.nih.gov/articles/PMC4618360)
- cEEGrid (ear) captures motor-related potentials poorly — [Frontiers in Human Neuroscience 2017](https://www.frontiersin.org/articles/10.3389/fnhum.2017.00290/pdf)

EOG (around the eyes):
- Conventional EOG: four electrodes around the eyes (left/right for horizontal, above/below for vertical), each pair one channel; vertical pair picks up blinks more strongly (snippet) — [PMC5755791](https://pmc.ncbi.nlm.nih.gov/articles/PMC5755791)
- Forehead-only design: four electrodes including ground, two channels (vertical and horizontal) sharing a positive electrode (snippet, attribution not pinned) — [PMC5539556](https://pmc.ncbi.nlm.nih.gov/articles/PMC5539556)
- Glasses-based EOG (VergeIO, 2025) dropped the vertical pair; vertical channels gave only modest gains for its task — [arXiv 2507.02187](https://arxiv.org/pdf/2507.02187)
- Around-the-ear EOG: 94.1% eye-motion classification, 97.3% with personalised models (snippet, attribution not pinned) — [PMC11336459](https://pmc.ncbi.nlm.nih.gov/articles/PMC11336459)

Finger / wrist EMG:
- Meta's wrist sEMG research device: 48 electrode pins forming 16 bipolar channels; generic (cross-user) deep-learning decoders for pinch, handwriting and gesture input without per-user calibration (Nature 645:702-711, Sept 2025) — [Nature s41586-025-09255-w](https://www.nature.com/articles/s41586-025-09255-w); [The Register](https://www.theregister.com/2025/07/23/meta_wristband_ui_control/)
- Forearm gesture recognition: one study needed at least seven channels for 90.52%; another reached 95.83% for eight hand movements with four well-chosen channels, about the same as six (snippet, attribution not pinned) — [Sensors and Materials SM2199](https://sensors.myu-group.co.jp/sm_pdf/SM2199.pdf); [J. NeuroEngineering and Rehabilitation 2022 (Aalborg)](https://vbn.aau.dk/ws/files/481214875/s12984_022_01056_w.pdf)
- Above 90% is achievable with a few channels in one wrist posture, but more channels are needed when wrist position varies — [J. NeuroEngineering and Rehabilitation 2022 (Aalborg)](https://vbn.aau.dk/ws/files/481214875/s12984_022_01056_w.pdf)
- Two-channel myoelectric control is an acknowledged under-researched regime (2018 thesis) — [University of Waterloo UWSpace](https://uwspace.uwaterloo.ca/handle/10012/13808)

### Inferences
- A defensible 8-channel hybrid montage for "eye + one finger + brain" on one ADS1299: 2 channels EOG (horizontal pair at the outer canthi; vertical pair above/below one eye, or a forehead-only variant), 1 bipolar channel forearm EMG (over the flexor/extensor belly of the chosen finger), leaving 5 EEG channels, e.g. O1, Oz, O2 (SSVEP/c-VEP) plus FCz and Cz (ErrP; Cz also serves P300/SMR), referenced to a mastoid/earlobe via SRB with a separate bias electrode. That is 5 EEG + 2 EOG pairs (4 electrodes) + 1 EMG pair (2) + reference + bias = 13 skin contacts.
- A single binary finger event (press vs rest) is a far easier problem than multi-gesture recognition: one bipolar pair over the active muscle with a rectified/RMS threshold is the classic approach and the multi-channel accuracy figures above are upper-end requirements, not the minimum. (Detection accuracy for a one-channel finger-press trigger was not found in a cited source.)
- Motor imagery is the worst match for a low-channel dry board: it loses about ten accuracy points when reduced to three channels, needs central (hairy) sites, and cannot be captured from ear/forehead devices. Using real finger EMG instead of imagined movement sidesteps this.
- EOG is simultaneously a control signal and the largest EEG artefact; dedicating two EOG channels serves both control and artefact regression for the frontal/central EEG channels.

### Gaps
- Unpinned figure: one online study reported accuracy falling from 74.75% to 63.97% when reducing 20 electrodes stepwise to C3/Cz/C4; the search summary did not identify which returned paper it belongs to (candidates: [arXiv 2309.03209](https://arxiv.org/pdf/2309.03209), [PMC4618360](https://pmc.ncbi.nlm.nih.gov/articles/PMC4618360)). Verify before quoting.
- Exact 4-vs-8-channel P300 accuracy numbers were not retrieved (need Krusienski 2008 tables or the Zenodo dataset's paper).
- No source was found comparing EOG classification accuracy across electrode counts for cursor/selection tasks, nor a clean single-channel EMG finger-tap detection accuracy.
- Meta wristband sampling rate and pinch-detection accuracy were not in the retrieved snippets (the paper and the facebookresearch/generic-neuromotor-interface repository should have them).
- No dry-electrode 1-3 channel c-VEP/SSVEP accuracy figure was found.

---

## 6. Noise and artefact sources and countermeasures

### Takeaway
The dominant problems are mains common-mode converted to differential by electrode-impedance mismatch, electrode/cable motion, slow drift from sweat and gel drying, and physiological contamination (EOG and EMG in EEG); the effective hardware countermeasures are battery operation, a genuinely closed-loop bias (DRL) drive, matched and low contact impedance or active electrodes, short/shielded/twisted leads and careful input-path symmetry, with notch/band-pass filtering, spatial filtering/ICA and reference channels handling the rest in software.

### Cited Findings
- Mains (50/60 Hz) interference overlaps the measurement band; notch filters are commonly used but can distort results; common-mode interference is a central concern and DRL circuits are standard (snippet) — [URI handout](https://www.ele.uri.edu/courses/bme362/handouts/Biopotentials.pdf); [IIT Roorkee virtual lab](https://bsp-iitr.vlabs.ac.in/exp/biosignals-awareness/theory.html)
- Input RC filters are for anti-aliasing, not mains; TI does not recommend lowering the anti-alias cutoff to fight mains; residual common-mode converts to differential through mismatches between INxP and INxN signal paths even with an active bias electrode — [TI E2E thread 869855](https://e2e.ti.com/support/data-converters/f/73/t/869855)
- Claim that many low-cost ADS1299 boards leave the bias feedback loop open, so the "bias" pin sits at mid-supply and does little against 50/60 Hz and motion artefacts; a true closed-loop DRL measures common-mode, inverts it and drives it back (vendor claim) — [Cerelog ESP-EEG GitHub](https://github.com/Cerelog-ESP-EEG/ESP-EEG)
- A claimed ~143 dB CMRR front-end without notch filtering was questioned on TI's forum because the method was unspecified and an open-loop bias amplifier's saturation behaviour is undefined — [TI E2E thread 546300](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/546300/ads1299-140db-cmrr-analog-front-end-schematics-design)
- ADS1299 provides -110 dB CMRR and 96 dB PSRR at 50/60 Hz, a bias amplifier that can be driven from any combination of channels, and DC/AC lead-off detection for contact monitoring — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)
- The ADS1299 is sensitive to supply noise; a student team isolated it by battery power — [UC Berkeley HOPE showcase, EEG project](https://sites.google.com/berkeley.edu/hope-fall-23-showcase/eeg)
- Dry electrodes show elevated delta/theta power relative to wet (low-frequency contact noise) and greater vulnerability to movement and environmental artefacts — [Hinrichs et al. 2020](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7090045/); [Essex real-world benchmark](https://repository.essex.ac.uk/42395/)
- Gel drying raises impedance over hours (5 to 15 kΩ in 5 h) (snippet, attribution not pinned) — [PMC4168519](https://pmc.ncbi.nlm.nih.gov/articles/PMC4168519)
- Eye movements produce signals much larger than background EEG; vertical EOG electrodes capture blinks strongly (snippet) — [IIT Roorkee virtual lab](https://bsp-iitr.vlabs.ac.in/exp/biosignals-awareness/theory.html); [PMC5755791](https://pmc.ncbi.nlm.nih.gov/articles/PMC5755791)
- ICA preprocessing on a four-channel montage improved online SSVEP accuracy by 8% — [ICA for a low-channel SSVEP BCI](https://typeset.io/pdf/independent-component-analysis-for-a-low-channel-ssvep-bci-275iro95ly.pdf)
- Timing jitter in the wireless/firmware path is a distinct "noise" source for ERPs (OpenBCI Cyton + Daisy vs Smarting) — [KIT repository](https://publikationen.bibliothek.kit.edu/1000158516/150685856)

### Inferences
- Countermeasure checklist implied by the above: (1) battery power and wireless or optically/galvanically isolated USB, never a direct mains-referenced USB link during recording; (2) close the bias loop (derive common-mode from the reference/selected channels, drive the bias electrode through a current-limiting resistor); (3) keep electrode impedances low and matched, verify with the chip's lead-off/impedance function before each session; (4) symmetric, short, guarded input traces and identical RC networks on P and N inputs with tight-tolerance parts; (5) twisted or shielded electrode leads, or active electrodes, strapped to avoid cable sway; (6) separate analogue and digital supplies with low-noise LDOs; (7) software: 50 Hz notch (and harmonics) or, better, spectral methods that ignore 50 Hz; high-pass 0.5-1 Hz for drift; regression of EOG channels out of EEG; band-limit EMG at 20-450 Hz.
- For SSVEP, choose stimulus frequencies and harmonics that avoid 50 Hz and its sub-harmonics (in India/EU) so residual mains does not alias onto targets.
- In a hybrid system the "artefacts" are also the control signals: EOG and EMG channels provide clean reference copies for removing ocular and muscular contamination from EEG.

### Gaps
- No peer-reviewed quantitative comparison of open-loop vs closed-loop bias on low-cost boards was found; the Cerelog statement is a vendor claim.
- Quantified cable-motion (triboelectric) artefact data and sweat-artefact data were not retrieved.
- TI's datasheet layout section (section 12) and the ADS1299EEG-FE user guide (SLAU443) were identified but not read in detail.

---

## 7. Electrical safety, regulation (US / EU / India), and ethics of recording brain data

### Takeaway
The governing safety concept is IEC 60601-1 patient leakage: 100 µA normal / 500 µA single-fault for body-surface (B/BF) parts and 10 µA / 50 µA for cardiac (CF) parts, with 1,500 VAC isolation for BF/CF; a battery-powered, wirelessly linked board with current-limited electrode connections avoids the mains path entirely. Whether a device is a regulated medical device turns on intended purpose and claims: a self-built research/hobby BCI controller with no medical claim is outside the medical pathway in practice, while EEG devices marketed for diagnosis/monitoring are Class II in the US, typically Class IIa in the EU and Class B (some sources C) in India; recording volunteers in India requires institutional ethics committee approval and written informed consent, and neural data is increasingly treated as sensitive personal data.

### Cited Findings
Leakage and isolation (vendor/test-lab summaries of IEC 60601-1, 3rd edition, not the standard text):
- Patient leakage current limits: Type B and BF 100 µA normal condition, 500 µA single-fault; Type CF 10 µA normal, 50 µA single-fault — [Delta, leakage current considerations](https://deltapsu.com/en/news/leakage-current-considerations-for-medical-power-supplies); [Advanced Energy, BF and CF classifications](https://www.advancedenergy.com/en-us/about/news/blog/safety-requirements-in-medical-equipment-designing-for-bf-and-cf-classifications/)
- Touch current 100 µA normal / 500 µA single-fault; earth leakage figures vary between summaries (500 µA / 1 mA in one table, 5 mA / 10 mA in another, the latter for permanently installed equipment) — [Delta](https://deltapsu.com/en/news/leakage-current-considerations-for-medical-power-supplies); [LAC, IEC 60601 electrical safety](https://lac.us/medical-standards/iec-60601-electrical-safety)
- Minimum output-to-ground isolation: 500 VAC for Type B, 1,500 VAC for Type BF and CF — [Advanced Energy](https://www.advancedenergy.com/en-us/about/news/blog/safety-requirements-in-medical-equipment-designing-for-bf-and-cf-classifications/)
- ADS1299 lead-off excitation currents are in the nA range (6 nA, 24 nA settings) and inputs are diode-clamped with a 10 mA absolute-maximum input current — [TI ADS1299 datasheet](https://www.ti.com/lit/ds/symlink/ads1299.pdf)

United States:
- FDA revised its "General Wellness: Policy for Low Risk Devices" guidance on 6 January 2026 (superseding 2019): general-wellness products must be intended only for wellness use and be low risk (non-invasive, non-implanted, no risky technology); the update explicitly covers wearables that non-invasively estimate physiologic parameters; claims of diagnosis, cure, mitigation, prevention or treatment take a product out; FDA said at an 11 Feb 2026 town hall that basic principles are unchanged — [McGuireWoods alert, Jan 2026](https://www.mcguirewoods.com/client-resources/alerts/2026/1/signaling-more-flexibility-fda-says-more-wearable-devices-qualify-for-general-wellness-exception/); [Hogan Lovells on FDA town hall](https://www.hlc.com/en/publications/fda-town-hall-sheds-new-light-on-updated-general-wellness-policy)
- An electroencephalograph signal amplifier marketed as a medical device falls under 21 CFR 882.1835, Class II (performance standards) — [Cornell LII, 21 CFR 882.1835](https://www.law.cornell.edu/cfr/text/21/882.1835)

European Union:
- Under MDR Annex VIII Rule 10, active devices for diagnosis/monitoring of physiological processes are generally Class IIa; an 8-channel EEG amplifier appears in a device database as MDR class IIa; MDCG 2021-24 Rev.1 (2026) updated the Rule 10 guidance (secondary summaries) — [Ideagen MDR classification rules](https://www.ideagen.com/thought-leadership/blog/eu-mdr-understanding-device-classification-rules); [device listing](https://beudamed.com/devices/01f7577d-a2a9-4e1e-9005-a6b1bada8e4d); [MDxCRO on MDCG 2021-24 Rev.1](https://mdxcro.com/?p=11509)

India:
- CDSCO's neurology classification list places electroencephalograph (EEG)/evoked-potential recording devices, EEG electrode caps and EEG spectrum analysers at Class B per secondary summaries of the list; some consultancy pages instead label EEG monitoring systems Class C (conflict; unofficial) — [CDSCO merged classification list, Oct 2025](https://www.cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadPublic_NoticesFiles/MDmergeclassification15oct25.pdf); [Corpseed summary](https://corpseed.com/knowledge-centre/neurology-medical-devices-registration); [Morulaa summary](https://morulaa.com/knowledge-hub/regulations/india/cdsco-medical-device-classification-neurology)
- Class A/B devices came under licensing from 1 October 2022 (state licensing authorities); Class C/D need a central CDSCO licence (snippet) — [Morulaa summary](https://morulaa.com/knowledge-hub/regulations/india/cdsco-medical-device-classification-neurology)

Ethics and data:
- ICMR: all biomedical research involving human participants (or their data) needs prior Institutional Ethics Committee clearance, including student projects; the committee must be constituted per the 2017 National Ethical Guidelines; the researcher must obtain written informed consent (with an impartial witness if the participant is illiterate), and consent documents must be EC-approved before enrolment; the guidelines apply to biomedical, social and behavioural health research in India — [ICMR STS ethical considerations](https://www.icmr.gov.in/icmrobject/custom_data/pdf/sts/5_Ethical_consideration.pdf); [ICMR National Ethical Guidelines 2017](https://ethics.ncdirindia.org/asset/pdf/ICMR_National_Ethical_Guidelines.pdf)
- UNESCO's General Conference adopted the Recommendation on the Ethics of Neurotechnology in November 2025 (non-binding); it treats neural and mental-state-inferred data as sensitive personal data and calls for explicit informed consent, flagging workplace/commercial power asymmetries — [LiveLaw on implications for India](https://www.livelaw.in/articles/data-privacy-mental-privacy-unesco-neurotechnology-recommendation-548629); [Stanford Law, March 2026](https://law.stanford.edu/2026/03/30/who-owns-digital-thoughts-the-limits-of-property-law-and-the-2025-unesco-recommendation-on-the-ethics-of-neurotechnology/)
- California, Colorado, Montana and Connecticut classify neural data as sensitive personal information under state privacy law; no US federal equivalent (a "MIND Act" bill was introduced in Sept 2025) — [IAPP, mental privacy and integrity](https://www.iapp.org/news/a/mental-privacy-and-integrity)

### Inferences
- Design rules for a hobby/research build that follow from the limits: run only from a small battery (single Li-ion cell) with no charging while worn; use BLE/Wi-Fi, or a medically rated USB isolator if tethered; place series resistors (order of 10 kΩ+ in practice) on every electrode line and the bias output so that even a rail-to-skin fault at 5 V stays far below 100 µA (5 V / 100 kΩ = 50 µA); never connect to mains-powered instruments (oscilloscope, bench supply) while electrodes are on a person; keep all electrodes away from a transthoracic path where feasible (EMG on one forearm, not arm-to-arm).
- Regulatory status hinges on intended purpose: a device built for personal experimentation and HCI research, with no diagnostic/therapeutic claim and not placed on the market, is not marketed as a medical device in any of the three jurisdictions; the moment it is sold or described as diagnosing/monitoring a condition or as an assistive device for patients, the Class II / IIa / B-C pathways above apply. This is my reading of the secondary sources, not legal advice, and the "research prototype" position was not confirmed from primary regulatory text.
- Even for self-experimentation, involving other volunteers at an Indian institution triggers IEC review; the consent form should cover what is recorded (EEG/EOG/EMG), that raw neural data is sensitive, storage/anonymisation, the right to withdraw, skin-irritation risk from gel/abrasion, and photosensitive-epilepsy screening if flickering SSVEP stimuli are used (the last item is standard practice from background knowledge, not sourced this session).

### Gaps
- The IEC 60601-1 limits come from vendor and test-lab summaries, not the standard itself; one summary table contained an inconsistent 500 µA figure for Type B. The applied-part classification that an EEG/EMG device would receive (BF is typical; not verified) and IEC 80601-2-26 specifics were not confirmed.
- No primary text was found on whether a non-marketed research BCI falls outside EU MDR scope, on investigational-device rules (FDA IDE, MDR Article 62, India MDR 2017 clinical investigation provisions), or on the EU's Annex XVI treatment of non-medical brain devices (Annex XVI concerns stimulation, as far as I know; not verified).
- India's Digital Personal Data Protection Act treatment of neural data was not researched.
- CDSCO class for EEG (B vs C) is in conflict between secondary sources; the official list PDF was located but not read.

---

## 8. Non-EEG non-invasive sensing that might beat skull blurring or complement EEG

### Takeaway
For an individual builder, only fNIRS is realistically buildable (open designs at about USD 215 to USD 420) but it measures slow haemodynamics (seconds), so it complements rather than replaces EEG for control; OPM-MEG gives better spatial fidelity but costs on the order of USD 8-10k per sensor plus magnetic shielding (full systems around a million dollars or more), and functional ultrasound in humans still requires a surgically implanted acoustic window, so neither is within reach.

### Cited Findings
- fNIRS, open and low-cost: OpenNIRScap (2025) is an open-source wearable cap with 24 dual-wavelength source/photodiode modules at a total cost of USD 419, design files on GitHub — [arXiv 2505.20509](https://arxiv.org/abs/2505.20509); DIY-fNIRS headband (HardwareX 2021) is a single-channel device for about USD 215 — [PMC8562714](https://pmc.ncbi.nlm.nih.gov/articles/PMC8562714)
- Time-domain fNIRS: Kernel Flow is a headset with up to 52 TD-fNIRS modules designed for scalable manufacturing; no public price found — [Kernel Flow paper, PMC8765296](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8765296/)
- OPM-MEG: QuSpin sensors about USD 8,000-10,000 each; total up-front cost including a shielded room estimated at about USD 1.4M plus ~USD 70k/yr (2022-based estimate), comparable to a 3T MRI — [Sarah Constantin, "OPM-MEG: a wearable window into brain activity?"](https://sarahconstantin.substack.com/p/opm-meg-a-wearable-window-into-brain); Trinity College Dublin's wearable OPM system was a EUR 2 million installation (2025) — [TCD news](https://www.tcd.ie/news_events/articles/2025/meg-scanner)
- A 2026 preprint tested a cheaper "starter" OPM setup with a small cylindrical shield and partial coverage and reported markedly lower SNR than state-of-the-art systems — [Preprints.org 202602.1216](https://www.preprints.org/manuscript/202602.1216)
- Functional ultrasound: human fUS imaging of an awake participant was achieved through a custom polymer skull-replacement acoustic window (Rabut et al. 2024), 200 µm resolution over 50 x 38 mm; a 2026 Caltech preprint states fUSI "currently is unable to image through the skull" because of aberration and attenuation; a 2025 clinical study likewise relied on post-craniectomy windows — [Rabut et al., Science Translational Medicine](https://vis.caltech.edu/documents/28341/scitranslmed.adj3143.pdf); [Caltech preprint 2026](https://www.vis.caltech.edu/documents/34924/Lydia_biorxiv_2026.pdf)
- Ear-centred sensing as a complement: around-the-ear electrodes capture ERPs at reduced amplitude and can classify eye movements (EOG) at ~94-97% — [Frontiers in Human Neuroscience 2017](https://www.frontiersin.org/articles/10.3389/fnhum.2017.00290/pdf); [PMC11336459](https://pmc.ncbi.nlm.nih.gov/articles/PMC11336459)
- Wrist sEMG as a peripheral "neural" interface: Meta's 16-channel wristband decodes pinch/handwriting with cross-user models (Nature 2025) — [Nature s41586-025-09255-w](https://www.nature.com/articles/s41586-025-09255-w)

### Inferences
- The realistic way for a low-budget builder to "beat" EEG's limits is not a different brain sensor but moving the measurement to where signals are large and unblurred: eye (EOG, or a camera eye-tracker) and muscle (sEMG). Peripheral sEMG gives single-motor-unit-level information at mV amplitudes, which is why the highest-throughput non-invasive "neural" interface published to date is a wristband rather than a headset.
- fNIRS is technically compatible with a DIY board (LED drivers + photodiodes + a TIA and the same MCU) but its seconds-long haemodynamic lag makes it suitable only as a slow state/confirmation channel.
- Temporal interference is a stimulation technique, not a sensing modality (background knowledge; not researched this session), and high-density EEG improves spatial sampling but is the opposite of low channel count/low cost.

### Gaps
- No 2026 list prices for OPM sensors or any consumer OPM product; cost figures are 2022-era and partly from a blog.
- High-density EEG's practical resolution limit, temporal interference, and in-ear sensing products (IDUN, others) were not researched in depth.
- No evidence was found of any hobbyist-buildable OPM or fUS system.

---

## 9. Build cost (hobbyist to research-grade) and common failure modes

### Takeaway
A custom single-ADS1299 board is dominated by the AFE chip (about USD 60-80 in single quantity at last-seen distributor prices); ready-made alternatives span roughly USD 70-150 (Upside Down Labs kits), USD 250-500 (PiEEG, HackEEG), USD 1,000-2,500 (OpenBCI), up to about USD 43,000 (Galea). Reported DIY failures cluster around ineffective bias drive and mains pickup, supply noise, layout/footprint errors, input-path mismatch, and timing jitter, more than around the chip's intrinsic noise.

### Cited Findings
- AFE cost: ADS1299IPAG EUR 63.35 (Farnell, 1+) / USD 77.28 (Digi-Key) per chip, undated listings; USD 36 at 1ku at launch — [Farnell](https://ie.farnell.com/texas-instruments/ads1299ipag/afe-8-ch-24bit-spi-5-25v/dp/3008467); [Digi-Key](https://www.digikey.bg/en/product-highlight/t/texas-instruments/ads1299-afe); [Electronic Design](https://www.electronicdesign.com/component-connection/article/21802605/brainwave-chip-cuts-noise-by-75)
- Ready-made price ladder (last seen): BioAmp EXG Pill pack USD 69 (2 boards, 2021 campaign); NPG Lite USD 99-149 (campaign); PiEEG USD 250 (4 ch) / USD 350 (8 ch); HackEEG USD 495 (8 ch); FreeEEG32 USD 199 board (2021); Ganglion USD 499-625; Cyton USD 999-1,249; Cyton + Daisy USD 1,999-2,499; Galea USD 42,980 — [Crowd Supply BioAmp EXG Pill](https://www.crowdsupply.com/upside-down-labs/bioamp-exg-pill); [Crowd Supply NPG Lite](https://www.crowdsupply.com/upside-down-labs/neuro-playground-lite); [Crowd Supply PiEEG](https://www.crowdsupply.com/hackerbci/pieeg); [Crowd Supply HackEEG](https://crowdsupply.com/starcat/hackeeg); [Crowd Supply FreeEEG32](https://www.crowdsupply.com/neuroidss/freeeeg32); [OpenBCI shop](https://shop.openbci.com/collections/frontpage/openbci)
- A g.tec research setup cost about 25x an OpenBCI setup in 2016 — [Frey 2016, SciTePress](https://www.scitepress.org/Papers/2016/59545)
- Open fNIRS add-on builds: USD 215 (single channel) to USD 419 (24 modules) — [PMC8562714](https://pmc.ncbi.nlm.nih.gov/articles/PMC8562714); [arXiv 2505.20509](https://arxiv.org/abs/2505.20509)
- Failure mode, bias drive: open-loop bias leaves the bias electrode as a passive mid-supply connection that does little against 50/60 Hz and motion (vendor claim) — [Cerelog ESP-EEG GitHub](https://github.com/Cerelog-ESP-EEG/ESP-EEG)
- Failure mode, misunderstanding filters: builders expect input RC filters to remove mains; they are anti-aliasing only, and P/N path mismatch converts common-mode to differential — [TI E2E thread 869855](https://e2e.ti.com/support/data-converters/f/73/t/869855)
- Failure mode, over-trusting headline CMRR numbers without a stated measurement method — [TI E2E thread 546300](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/546300/ads1299-140db-cmrr-analog-front-end-schematics-design)
- Failure mode, supply noise and PCB errors: a student ADS1299 project needed battery isolation for supply noise and was left unfinished because of wrong component footprints — [UC Berkeley HOPE showcase](https://sites.google.com/berkeley.edu/hope-fall-23-showcase/eeg)
- Failure mode, timing: high timestamp variation on OpenBCI Cyton + Daisy limits ERP measurements — [KIT repository](https://publikationen.bibliothek.kit.edu/1000158516/150685856)
- Failure mode, supply chain: FreeEEG32 production was hit by AD7771 shortages (2021) — [Crowd Supply FreeEEG32 updates](https://crowdsupply.com/neuroidss/freeeeg32/updates)
- Failure mode, wrong chip: ADS1291/1292 are too noisy for EEG per TI — [TI E2E thread 427182](https://e2e.ti.com/support/data-converters-group/data-converters/f/data-converters-forum/427182/ads1292-vs-ads1298-why-is-ads1298-1299-more-suitable-for-eeg-than-ads1292)

### Inferences
- Rough parts estimate for a custom 8-channel board (my estimate; only the ADS1299 price is sourced): ADS1299 USD 60-80; ESP32/nRF module USD 3-10; LDOs, reference decoupling, passives, protection, connectors USD 10-20; 4-layer PCB from a prototype fab with a TQFP-64 that is hand-solderable USD 10-40 for a small batch; Li-ion cell and charger/protection USD 5-10; so about USD 100-160 per board before electrodes, and realistically 2-3 board spins. Electrodes and cap (snap gel electrodes, a few cup electrodes with paste, leads, headband) add from tens to a few hundred dollars depending on dry/active choices. That places a custom hybrid board at roughly one-tenth of a Cyton and comparable to PiEEG, with the cost shifted into the builder's time.
- A staged path lowers risk: (1) prove EMG and EOG on a USD 30-100 analog board (EXG Pill / NPG Lite class) to learn electrodes and artefacts; (2) buy or copy a known-good open ADS1299 design (PiEEG, HackEEG, OpenBCI Cyton schematics are public) before designing a new one; (3) only then customise layout, adding hardware event markers and a closed bias loop.
- First-spin checklist drawn from the failure modes: verify footprints against the datasheet package drawing; follow TI's layout section and EVM layout; check shorted-input noise equals about 1 µVpp before attaching electrodes; test with the internal test signal; measure 50 Hz amplitude with a resistor-network "phantom head" with and without the bias loop; log DRDY-based timestamps.

### Gaps
- No complete, sourced BOM for a custom board as of late 2026; passive/PCB/electrode costs above are my estimates.
- Electrode, cap and cable prices (OpenBCI gold cups, Ultracortex, ThinkPulse, generic Ag/AgCl) were not verified because the shop page could not be fetched.
- INR pricing and Indian availability only partly researched (NPG Lite INR 8,999 on the maker's store); ADS1299 landed cost in India including import duty and shipping from Mouser/Digi-Key was not researched.
- Failure-mode evidence is anecdotal (forum threads, a student project, a vendor README); no systematic survey of DIY EEG build failures was found.
