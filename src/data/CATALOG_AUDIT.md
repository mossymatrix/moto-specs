# Moto Specs catalog audit · 15 December 2026

Reviewed the 18 active records in [bikes.verified.json](bikes.verified.json) against the [collection guide](DATA_COLLECTION.md). Source URLs, locators, original units and specific conflicts are in each record’s verification block. The retired flat file was excluded.

**Result** — 166 previously empty specifications populated, 18 existing values revised and one disputed trail measurement cleared. No motorcycle identities changed. A revision can be a precision improvement or a clearer description.

## Comparison coverage

| Field | Before | After |
| --- | ---: | ---: |
| Power | 10 | 16 |
| Torque | 10 | 17 |
| Power-to-weight ratio | 8 | 14 |
| Seat height | 17 | 18 |
| Cooling | 17 | 18 |
| Final drive type | 17 | 18 |
| Reported weight | 16 | 16 |
| Front and rear suspension travel | 16 | 18 |
| ABS status | 17 | 18 |
| Wheelbase | 15 | 18 |

The nine inputs below are displacement, power, torque, gears, drive, seat height, reported weight, fuel capacity and cooling. The score counts available inputs. It excludes the derived ratio and the separate dry-weight row. “Added” counts all newly populated specifications, including fields outside the table.

| Motorcycle | Inputs | Added | Evidence and open questions |
| --- | ---: | ---: | --- |
| 2023 Kawasaki KLR 650 Non-ABS | 8/9 | 2 | Shared 2023 family engine confirms liquid cooling. US sheet gives torque only. Australian output accompanies a different torque figure. Keep US power open. |
| 2023 Yamaha Ténéré 700 | 9/9 | 10 | UK standard 689 cc rating, 54 kW and 68 Nm. Matching engine dimensions and compression. Keep US weight and geometry. |
| 2023 Kawasaki Ninja 400 Non-ABS | 7/9 | 2 | US non-ABS rear tire confirmed by part 41009-0774. European A2 ratings and conflicting 27/28 lb-ft summaries are insufficient for US output. |
| 2022 Honda Africa Twin Standard Manual | 9/9 | 10 | Standard manual column only. 22YM Honda Europe supplies 75 kW and 105 Nm. US seat range and weight retained. |
| 2023 Suzuki V-Strom 650 | 9/9 | 8 | Unrestricted 645 cc rating from Suzuki’s German 2023 table. Base cast-wheel weight is 213 kg. XT is 216 kg. |
| 2023 KTM 790 Adventure | 9/9 | 3 | Launch figures retained over regional torque discrepancy. Manual supports ratios and standard modes. Exclude optional Rally. Weight excludes fuel. |
| 2023 BMW F 850 GS Premium Package | 9/9 | 4 | US Premium Package includes Dynamic ESA at standard height. Cruise is optional. Keep 66 kW US rating. Payload is for standard equipment. |
| 2023 Triumph Tiger 900 GT | 8/9 | 7 | Use MY23 GT manufacturer torque of 87 Nm. Four modes and cruise. Dry 194 kg only. Exclude GT Low and Pro. |
| 2021 Ducati Multistrada 950 | 9/9 | 6 | Base cast-wheel model. Ratios and service intervals from MY21 brochure. Retain 96 Nm for US, separate from Euro 5 footnote. |
| 2023 Aprilia Tuareg 660 | 9/9 | 17 | Retain US MY23 79 hp. Shared geometry from 2023 guide and Aprilia sheet. Optional quickshifter excluded from standard equipment. |
| 2023 Husqvarna 701 Enduro | 9/9 | 20 | Enduro column only. 73.5 Nm, 925 mm seat. US 322 lb supports 146 kg without fuel. International brochure reports approximately 147 kg. |
| 2023 Yamaha YZF-R3 | 9/9 | 10 | Yamaha France supplies 30.9 kW and 29.5 Nm for matching 321 cc engine. Ignition and starter labels appear transposed in that sheet. |
| 2023 Honda CBR500R ABS | 9/9 | 8 | UK 2023 brochure and model guide agree on 35 kW and 43 Nm. US Honda front travel takes precedence over secondary figures. |
| 2023 Suzuki GSX250R ABS | 9/9 | 7 | ABS trim. Secondary US summary supplies 24.7 hp and 17 lb-ft. Peak speeds remain unknown. Global geometry matches US wheelbase and tires. |
| 2023 KTM RC 390 | 9/9 | 20 | Standard RC 390 Japan entry supports peak speeds and wheelbase. KTM regional masses differ. Retain published 158 kg without fuel pending US confirmation. |
| 2023 BMW G 310 R | 9/9 | 14 | BMW 0G43 and MY23 US tables support 164 kg and 9250 rpm. Retain MY23 torque speed of 7500 rpm. Conflicting trail figures removed. |
| 2018 Triumph Street Triple S | 8/9 | 11 | Use factory S column for 78 × 53.4 mm and 83 kW. Two riding modes. Only dry 166 kg supported. |
| 2023 Ducati Panigale V2 | 9/9 | 7 | 955 cc standard Superquadro. MY23 manual confirms modes. Year-specific guide provides gearbox ratios and maintenance. Factory output table still desirable. |

## Limits and follow-up

- The US KLR 650 and Ninja 400 need market-specific engine claims. Keep rear-wheel test results separate from claimed ratings. The two Triumphs need comparable weights before showing ratios.
- International figures refer to the same model year and matching standard engine specifications. They are not independently measured US figures. Confirm regional tuning before promoting those ratings as US-specific.
- Prioritize a US RC 390 mass and clearance sheet, G 310 R trail, GSX250R ABS factory output and Panigale V2 factory specifications. Some older URLs were available only as indexed extracts or mirrored documents. Several records still depend on secondary sources.
- The review checked all 18 records, but independent source confirmation of every field remains incomplete. Dry weights, optional features, top speeds, maintenance details and other unsupported values may remain empty. Verification dates record the review pass.
- Publication validation and all 37 regression tests passed, as did lint and the production build. An additional local check reconciled 411 scalar numeric specifications against stored evidence and exercised 2–4 bike chart data in both presets. These checks cannot establish source accuracy. No browser testing was performed.
