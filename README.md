# Pay Calculator — COMP3074 Assignment 2

React Native (Expo) rebuild of the Assignment 1 pay calculator, as required
by the Assignment 2 brief. The app runs on the Android Emulator.

**Student:** Yigit Alkoc — 101558073

## Features

- **Main screen** — pay calculator:
  - Inputs: number of hours worked, hourly rate, tax rate (decimal, e.g.
    0.13 for 13%)
  - Rules: hours ≤ 40 → pay = hours × rate, overtime pay = 0;
    hours > 40 → pay = 40 × rate, overtime pay = (hours − 40) × rate × 1.5
  - total pay = pay + overtime pay; tax = pay × tax rate
  - Outputs clearly displayed: Pay, Overtime pay, Total pay, Tax
  - Input validation: empty, non-numeric or negative values show an error
    message instead of crashing
- **About screen** — shows the student's full name and student ID
- **Navigation drawer** (React Navigation) with Main and About items; the
  About screen is also reachable from a button on the Main screen, and the
  About screen has a "Back to Main" button

## Project structure

```
App.js                          drawer navigation (Main, About)
index.js                        entry point (gesture-handler imported first)
src/
  screens/MainScreen.js         calculator UI + state
  screens/AboutScreen.js        name / student ID
  utils/payCalculator.js        calculation + input-validation logic
```

## Run it

```bash
npm install
npx expo start
```

Then press `a` to open the app on a running Android Emulator.

## Verification performed

- Calculation and validation logic unit-tested in Node:
  35 h @ $20, 13% → pay $700.00, overtime $0.00, total $700.00, tax $91.00;
  45 h @ $20, 13% → pay $800.00, overtime $150.00, total $950.00, tax
  $104.00; boundary 40 h case; empty / non-numeric / negative inputs all
  rejected with messages.
- Full Android JS bundle produced successfully with
  `npx expo export --platform android` (Metro/Hermes compile check).
