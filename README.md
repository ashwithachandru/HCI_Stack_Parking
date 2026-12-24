# StackParking

A standalone, mobile-first (390px) frontend prototype for a 3-stack, 2-level automated car parking system (`P1`–`P6`), built with plain HTML, CSS, and JavaScript using relative paths only.

## Features
- **Interactive Side-View Stacks:** 3 stacks × 2 levels (`P1`–`P6`) with animated upper platforms (`P2`, `P4`, `P6`).
- **Safety Interlocks:**
  - Blocks duplicate vehicle registrations and occupied slots.
  - Upper platforms cannot lower while a vehicle is parked in the lower bay (`P1`, `P3`, `P5`).
- **Park & Retrieve Flows:** Registration validation (`TN 37 AB 1234`), digital ticket generation, ₹40 per started hour fee calculation, simulated payment, attendant help, and Admin view.
- **Accessibility:** Large-text senior mode, high contrast, reduced motion, English/Tamil toggle, voice commands with tap fallback, spoken feedback, ARIA labels, keyboard navigation, >=48px touch targets, and a first-time guide.

## Running Locally
Open `index.html` directly in a browser or serve the folder with any static server.

