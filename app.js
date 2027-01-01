(() => {
  "use strict";

  // Core constants
  const RATE_PER_HOUR = 40;
  const SAFETY_MARGIN_KG = 100;
  const PLATFORMS_PER_ZONE = 10;
  const STRICT_REG_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

  // Animation durations (all in one place, milliseconds)
  const ANIM_TIMING = {
    ROTATION_STEP_MS: 2000,   // 2.0 s per platform step
    DRIVE_TO_ENTRY_MS: 1800,  // car driving onto entry weighing scale
    WEIGHING_MS: 1100,        // hold on scale to read weight
    ZONE_HIGHLIGHT_MS: 1100,  // highlight assigned zone & reason
    TARGET_HIGHLIGHT_MS: 950, // highlight target car before retrieval
    DRIVE_ON_MS: 2500,        // ~2.5 s car driving onto bottom platform
    DRIVE_OFF_MS: 2500,       // ~2.5 s car driving off platform to closed gate
    GATE_OPEN_MS: 750,        // exit barrier opening
    DRIVE_OUT_MS: 2500,       // ~2.5 s car driving out through open gate
    GATE_CLOSE_MS: 700,       // exit barrier closing after exit
    ZERO_STEP_MS: 300,        // brief confirm pause when already at bottom
    REDUCED_MOTION_MS: 650    // per-phase still duration in Reduced Motion
  };
  const STEP_MS = ANIM_TIMING.ROTATION_STEP_MS;

  // Tall oval (stadium) SVG geometry (viewBox 0 0 368 474)
  const SVG_W = 368;
  const SVG_H = 474;
  const CX = 184;
  const R = 114;
  const STRAIGHT_L = 98;
  const Y_TOP = 148;
  const Y_BOT = 246;
  const Q_ARC = (Math.PI / 2) * R;
  const PERIM = 2 * STRAIGHT_L + 2 * Math.PI * R;
  const PLAT_W = 74;
  const PLAT_H = 38;
  const ROAD_Y = 432;
  const SCALE_X = 62;
  const GATE_X = 276;
  const WAIT_X = 246;

  const ZONES = [
    { id: "1", name: "Zone 1", maxKg: 1000 },
    { id: "2", name: "Zone 2", maxKg: 1500 },
    { id: "3", name: "Zone 3", maxKg: 2000 },
    { id: "4", name: "Zone 4", maxKg: 2500 }
  ];

  const I18N = {
    en: {
      appTitle: "StackParking",
      appSubtitle: "Oval Rotary Parking • Zones 1–4",
      estopShort: "E-Stop",
      estopResume: "Resume",
      systemStatus: "Live Capacity",
      statusOperational: "Ready",
      statusMoving: "Moving",
      statusStopped: "E-Stop Paused",
      platformsFree: "Platforms Free",
      homeSummary: "4 tall oval carousels (10 level platforms each). Weight is checked automatically at entry with a +100 kg safety margin.",
      goPayGateBtn: "Pay & Open Gate",
      btnPark: "Park Vehicle",
      btnRetrieve: "Retrieve Vehicle",
      btnLiveCarousel: "Open Live Oval Carousel →",
      parkTitle: "Park Vehicle",
      regPlateLabel: "Registration Number",
      regPlateHint: "Format: TN 37 AB 1234",
      simScaleLabel: "Simulate scale",
      simScaleSub: "Automatic entry weighing scale (+100 kg safety margin)",
      allocPreviewTitle: "Assigned Zone",
      enterPlatePrompt: "Enter registration number and tap a scale reading.",
      confirmParkBtn: "Confirm & Start Parking",
      cancelBtn: "Cancel",
      cancelMoveBtn: "Cancel before rotation",
      cancelLockedMsg: "Carousel moving — use E-Stop to pause.",
      legFree: "Free",
      legRes: "Reserved",
      legOcc: "Parked",
      sharedQueueTitle: "Carousel Queue (Park + Retrieve)",
      retrieveTitle: "Retrieve Vehicle",
      lookupLabel: "Plate Number or Ticket ID",
      requestRetrievalBtn: "Retrieve Selected Car",
      parkedCarsTitle: "Parked Vehicles (tap to select)",
      paymentTitle: "Payment & Exit",
      gateWaitHint: "Car waits at the closed barrier until payment completes.",
      confirmPayBtn: "Pay & Open Gate",
      settingsTitle: "Settings & Accessibility",
      attendantBtn: "Request Attendant Assistance",
      attendantSent: "Attendant notified (ETA ~1 min).",
      language: "Language",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast Mode",
      reducedMotion: "Reduced Motion",
      spokenFeedback: "Spoken Feedback",
      quickGuide: "First-Time Quick Guide",
      navHome: "Home",
      navCarousel: "Carousel",
      navRetrieve: "Retrieve",
      gotIt: "Get Started",
      guide1: "4 oval rotary carousels (Zones 1–4: 1000, 1500, 2000, 2500 kg). Each has 10 level platforms.",
      guide2: "Enter only your plate number. The entry scale weighs your car automatically (+100 kg margin).",
      guide3: "Carousels always rotate the shortest way (≤5 steps). Parking & retrieval share one safe queue per zone.",
      guide4: "Cars wait at the closed exit gate until paid (₹40/started hr). E-Stop pauses and resumes mid-move.",
      errExact10: "Enter exactly 10 letters/digits (example: TN 37 AB 1234).",
      errFirstTwo: "First 2 characters must be letters (A–Z).",
      errThirdFourth: "Characters 3–4 must be digits (0–9).",
      errFifthSixth: "Characters 5–6 must be letters (A–Z).",
      errLastFourDigits: "Last 4 characters must be digits (0–9).",
      errLastFourLen: "End with exactly 4 digits (example: TN 37 AB 1234).",
      regValidOk: "Valid plate",
      errDuplicate: "Already in system:",
      errEstopActive: "Emergency Stop is active. Tap Resume to continue.",
      emptyPlatformMsg: "Empty platform. No car parked here.",
      roundRobinReason: "Round robin: next free platform in turn",
      platFull: "FULL"
    },
    ta: {
      appTitle: "ஸ்டாக் பார்க்கிங்",
      appSubtitle: "வட்ட சுழல் பார்க்கிங் • மண்டலம் 1–4",
      estopShort: "நிறுத்து",
      estopResume: "தொடர்",
      systemStatus: "நேரடி கொள்ளளவு",
      statusOperational: "தயார்",
      statusMoving: "இயங்குகிறது",
      statusStopped: "நிறுத்தப்பட்டது",
      platformsFree: "தளங்கள் காலி",
      homeSummary: "4 நீள்வட்ட சுழல் அமைப்புகள் (தலா 10 சமதள மேடைகள்). நுழைவாயில் எடை + 100 கிலோ பாதுகாப்பு வரம்பு.",
      goPayGateBtn: "செலுத்தி கதவைத் திற",
      btnPark: "வாகனம் நிறுத்து",
      btnRetrieve: "வாகனம் எடு",
      btnLiveCarousel: "நேரடி சுழல் அமைப்பைப் பார் →",
      parkTitle: "வாகனம் நிறுத்து",
      regPlateLabel: "பதிவு எண்",
      regPlateHint: "வடிவம்: TN 37 AB 1234",
      simScaleLabel: "எடை அளவி (சோதனை)",
      simScaleSub: "தானியங்கி நுழைவாயில் எடை (+100 கிலோ பாதுகாப்பு)",
      allocPreviewTitle: "ஒதுக்கப்பட்ட மண்டலம்",
      enterPlatePrompt: "வாகன எண் மற்றும் எடை அளவைத் தேர்ந்தெடுக்கவும்.",
      confirmParkBtn: "உறுதி செய்து நிறுத்து",
      cancelBtn: "ரத்து",
      cancelMoveBtn: "சுழலும் முன் ரத்து செய்",
      cancelLockedMsg: "சுழல்கிறது — நிறுத்த E-Stop அழுத்தவும்.",
      legFree: "காலி",
      legRes: "ஒதுக்கீடு",
      legOcc: "நிறுத்தப்பட்டது",
      sharedQueueTitle: "சுழல் வரிசை (நிறுத்தம் + எடுப்பு)",
      retrieveTitle: "வாகனம் எடு",
      lookupLabel: "வாகன எண் அல்லது டிக்கெட் ஐடி",
      requestRetrievalBtn: "வாகனத்தை எடு",
      parkedCarsTitle: "நிறுத்தப்பட்ட வாகனங்கள் (தட்டவும்)",
      paymentTitle: "கட்டணம் & வெளியேறு",
      gateWaitHint: "கட்டணம் செலுத்தும் வரை கார் மூடிய கதவில் காத்திருக்கும்.",
      confirmPayBtn: "செலுத்தி கதவைத் திற",
      settingsTitle: "அமைப்புகள் & அணுகல்தன்மை",
      attendantBtn: "உதவியாளரை அழை",
      attendantSent: "உதவியாளர் அழைக்கப்பட்டார் (~1 நிமிடம்).",
      language: "மொழி",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      spokenFeedback: "குரல் பதில்",
      quickGuide: "விரைவு வழிகாட்டி",
      navHome: "முகப்பு",
      navCarousel: "சுழல்",
      navRetrieve: "எடு",
      gotIt: "தொடங்கு",
      guide1: "4 நீள்வட்ட சுழல் அமைப்புகள் (1000, 1500, 2000, 2500 கிலோ). தலா 10 தளங்கள்.",
      guide2: "பதிவு எண் மட்டும் உள்ளிடவும். எடை தானாக அளக்கப்படும் (+100 கிலோ).",
      guide3: "குறுகிய வழியில் சுழலும் (≤5 படிகள்). நிறுத்தம் & எடுப்பு ஒரே வரிசையைப் பகிரும்.",
      guide4: "கட்டணம் (₹40/மணி) செலுத்திய பின் கதவு திறக்கும். E-Stop இடையில் நிறுத்தும்.",
      errExact10: "சரியாக 10 எழுத்து/எண்கள் உள்ளிடவும் (உதா: TN 37 AB 1234).",
      errFirstTwo: "முதல் 2 எழுத்துகள் ஆங்கில எழுத்துகளாக (A–Z) இருக்க வேண்டும்.",
      errThirdFourth: "3–4 எழுத்துகள் எண்களாக (0–9) இருக்க வேண்டும்.",
      errFifthSixth: "5–6 எழுத்துகள் ஆங்கில எழுத்துகளாக (A–Z) இருக்க வேண்டும்.",
      errLastFourDigits: "கடைசி 4 எழுத்துகள் எண்களாக (0–9) இருக்க வேண்டும்.",
      errLastFourLen: "இறுதியில் சரியாக 4 எண்கள் இருக்க வேண்டும்.",
      regValidOk: "சரியான எண்",
      errDuplicate: "ஏற்கனவே உள்ளது:",
      errEstopActive: "அவசர நிறுத்தம் இயக்கத்தில் உள்ளது. தொடர Resume அழுத்தவும்.",
      emptyPlatformMsg: "காலி தளம். இங்கு வாகனம் நிறுத்தப்படவில்லை.",
      roundRobinReason: "ரவுண்ட் ராபின்: வரிசையில் அடுத்த காலி தளம்",
      platFull: "முழு"
    }
  };

  // Helper math
  const mod = (n, m) => ((n % m) + m) % m;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  // Gentle cosine ease-in / ease-out across the whole motion (not per step)
  const easeInOut = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x, 0, 1));

  function buildStadiumPath() {
    return [
      `M ${CX} ${Y_BOT + R}`,
      `A ${R} ${R} 0 0 1 ${CX - R} ${Y_BOT}`,
      `L ${CX - R} ${Y_TOP}`,
      `A ${R} ${R} 0 0 1 ${CX + R} ${Y_TOP}`,
      `L ${CX + R} ${Y_BOT}`,
      `A ${R} ${R} 0 0 1 ${CX} ${Y_BOT + R}`,
      "Z"
    ].join(" ");
  }

  // Exact arc-length parameterization around the tall oval (CW starting at bottom slot 0)
  function pointOnTrack(slotFloat) {
    const s = (mod(slotFloat, PLATFORMS_PER_ZONE) / PLATFORMS_PER_ZONE) * PERIM;
    if (s <= Q_ARC) {
      const a = s / R;
      return { x: CX - R * Math.sin(a), y: Y_BOT + R * Math.cos(a) };
    }
    if (s <= Q_ARC + STRAIGHT_L) {
      const u = s - Q_ARC;
      return { x: CX - R, y: Y_BOT - u };
    }
    if (s <= 3 * Q_ARC + STRAIGHT_L) {
      const a = (s - (Q_ARC + STRAIGHT_L)) / R;
      return { x: CX - R * Math.cos(a), y: Y_TOP - R * Math.sin(a) };
    }
    if (s <= 3 * Q_ARC + 2 * STRAIGHT_L) {
      const u = s - (3 * Q_ARC + STRAIGHT_L);
      return { x: CX + R, y: Y_TOP + u };
    }
    const a = (s - (3 * Q_ARC + 2 * STRAIGHT_L)) / R;
    return { x: CX + R * Math.cos(a), y: Y_BOT + R * Math.sin(a) };
  }

  // Shortest rotation direction from platformIndex to bottom entry/exit (slot 0)
  function shortestRotation(platformIndex, phase) {
    const currSlot = mod(platformIndex + phase, PLATFORMS_PER_ZONE);
    const cwSteps = mod(-currSlot, PLATFORMS_PER_ZONE);
    const ccwSteps = mod(currSlot, PLATFORMS_PER_ZONE);
    // Round to nearest integer steps when snapped, keeping exact float delta if paused mid-step
    if (cwSteps <= ccwSteps) {
      return { steps: cwSteps, dir: cwSteps === 0 ? "none" : "cw", delta: cwSteps };
    }
    return { steps: ccwSteps, dir: "ccw", delta: -ccwSteps };
  }

  // Initialize 4 carousels × 10 platforms each (per-platform storage)
  const nowSeed = Date.now();
  const SEED_MAP = {
    "Z1-P2": { plate: "TN 37 AB 1234", weightKg: 850, ticketId: "SP-101", minsAgo: 80 },
    "Z1-P5": { plate: "TN 38 CD 5678", weightKg: 900, ticketId: "SP-102", minsAgo: 35 },
    "Z2-P3": { plate: "TN 39 EF 2345", weightKg: 1300, ticketId: "SP-103", minsAgo: 110 },
    "Z2-P8": { plate: "TN 40 GH 3456", weightKg: 1250, ticketId: "SP-104", minsAgo: 20 },
    "Z3-P4": { plate: "TN 41 JK 4567", weightKg: 1800, ticketId: "SP-105", minsAgo: 140 },
    "Z4-P7": { plate: "TN 42 LM 5678", weightKg: 2300, ticketId: "SP-106", minsAgo: 50 }
  };

  const carousels = ZONES.map((z) => {
    const platforms = [];
    for (let i = 0; i < PLATFORMS_PER_ZONE; i++) {
      const id = `Z${z.id}-P${i + 1}`;
      const seed = SEED_MAP[id];
      platforms.push({
        index: i,
        number: i + 1,
        id,
        status: seed ? "occupied" : "free", // "free" | "reserved" | "occupied"
        plate: seed ? seed.plate : null,
        weightKg: seed ? seed.weightKg : null,
        ticketId: seed ? seed.ticketId : null,
        entryTime: seed ? nowSeed - seed.minsAgo * 60000 : null,
        reservedAt: null
      });
    }
    return {
      zoneId: z.id,
      name: z.name,
      maxKg: z.maxKg,
      phase: 0, // continuous float; slot(p) = mod(p + phase, 10)
      lastAssignedIndex: -1, // per-zone round-robin pointer (advances only on confirm)
      queue: [], // ONE shared FIFO queue for park & retrieve on this carousel
      activeJob: null,
      exitAnim: null, // post-payment gate open + car drive out animation
      gateAngle: 0, // 0 = closed (horizontal), -78 = open (raised)
      lastCaption: "Ready — 10 level platforms, entry/exit at bottom.",
      platforms
    };
  });

  const state = {
    lang: "en",
    activeView: "Home",
    activeZoneId: "1",
    selectedPlatformId: "Z1-P1",
    scaleWeightKg: null,
    parkDraft: null,
    selectedRetrievePlate: null,
    unpaidVehicles: [], // vehicles waiting at closed exit gate until paid (never overwritten!)
    selectedUnpaidId: null,
    lastIssuedTicket: null,
    emergencyStop: false,
    reducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    spokenFeedback: false,
    ticketSeq: 200,
    jobSeq: 1,
    revenue: 0,
    completedTrips: 0
  };

  // DOM helpers
  const app = document.getElementById("app");
  const t = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
  const getCarousel = (zoneId) => carousels.find((c) => c.zoneId === String(zoneId));
  const nextTicketId = () => `SP-${++state.ticketSeq}`;
  const nextJobId = () => `JOB-${++state.jobSeq}`;

  function speak(msg) {
    if (!state.spokenFeedback || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = state.lang === "ta" ? "ta-IN" : "en-IN";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }

  function notify(msg, type = "info") {
    const banner = document.getElementById("notifyBanner");
    const icon = document.getElementById("notifyIcon");
    document.getElementById("notifyText").textContent = msg;
    banner.classList.remove("hidden", "danger", "ok");
    if (type === "danger") {
      banner.classList.add("danger");
      icon.textContent = "!";
    } else if (type === "ok") {
      banner.classList.add("ok");
      icon.textContent = "✓";
    } else {
      icon.textContent = "i";
    }
    speak(msg);
  }

  function clearNotify() {
    document.getElementById("notifyBanner").classList.add("hidden");
  }

  function formatPlate(compact) {
    return `${compact.slice(0, 2)} ${compact.slice(2, 4)} ${compact.slice(4, 6)} ${compact.slice(6, 10)}`;
  }

  function validatePlate(raw) {
    const compact = raw.toUpperCase().replace(/\s+/g, "");
    if (!compact.length) return { valid: false, errorKey: null, formatted: "" };
    if (/[^A-Z0-9]/.test(compact)) return { valid: false, errorKey: "errExact10", formatted: "" };
    if (compact.slice(0, 2).split("").some((c) => !/[A-Z]/.test(c))) return { valid: false, errorKey: "errFirstTwo", formatted: "" };
    if (compact.length < 2) return { valid: false, errorKey: "errExact10", formatted: "" };
    if (compact.length >= 3 && compact.slice(2, 4).split("").some((c) => !/[0-9]/.test(c))) return { valid: false, errorKey: "errThirdFourth", formatted: "" };
    if (compact.length >= 5 && compact.slice(4, 6).split("").some((c) => !/[A-Z]/.test(c))) return { valid: false, errorKey: "errFifthSixth", formatted: "" };
    if (compact.length > 6 && compact.slice(6, 10).split("").some((c) => !/[0-9]/.test(c))) return { valid: false, errorKey: "errLastFourDigits", formatted: "" };
    if (compact.length >= 6 && compact.length < 10) return { valid: false, errorKey: "errLastFourLen", formatted: "" };
    if (compact.length !== 10 || !STRICT_REG_REGEX.test(compact)) return { valid: false, errorKey: "errExact10", formatted: "" };
    return { valid: true, errorKey: null, formatted: formatPlate(compact) };
  }

  function findPlateInSystem(compact) {
    for (const c of carousels) {
      for (const p of c.platforms) {
        if ((p.status === "occupied" || p.status === "reserved") && p.plate && p.plate.replace(/\s+/g, "") === compact) {
          return { kind: p.status, carousel: c, platform: p };
        }
      }
    }
    const unpaid = state.unpaidVehicles.find((u) => u.plate.replace(/\s+/g, "") === compact);
    if (unpaid) return { kind: "unpaid", vehicle: unpaid };
    return null;
  }

  function findParkedByQuery(query) {
    const compact = query.toUpperCase().replace(/\s+/g, "");
    if (!compact) return null;
    for (const c of carousels) {
      for (const p of c.platforms) {
        if (p.status !== "occupied") continue;
        const plateCompact = (p.plate || "").replace(/\s+/g, "");
        const ticketCompact = (p.ticketId || "").toUpperCase().replace(/\s+/g, "");
        if (plateCompact === compact || ticketCompact === compact) {
          return { carousel: c, platform: p };
        }
      }
    }
    return null;
  }

  function computeFee(entryTime) {
    const elapsedMs = Math.max(1, Date.now() - entryTime);
    const hours = Math.max(1, Math.ceil(elapsedMs / 3600000));
    return { hours, fee: hours * RATE_PER_HOUR, mins: Math.max(1, Math.round(elapsedMs / 60000)) };
  }

  // WEIGHT-BASED ALLOCATION (+100 kg safety margin, lightest suitable zone, fewest steps)
  function allocatePlatform(weightKg) {
    const requiredKg = weightKg + SAFETY_MARGIN_KG;
    const maxZoneKg = ZONES[ZONES.length - 1].maxKg;
    const zoneChecks = carousels.map((c) => {
      const canCarry = c.maxKg >= requiredKg;
      const freePlatforms = c.platforms.filter((p) => p.status === "free");
      return { carousel: c, canCarry, freeCount: freePlatforms.length, freePlatforms };
    });

    if (requiredKg > maxZoneKg) {
      return {
        eligible: false,
        requiredKg,
        zoneChecks,
        reason: `Too heavy: ${weightKg} kg + ${SAFETY_MARGIN_KG} kg safety margin = ${requiredKg} kg. Our strongest carousel (Zone 4) holds up to ${maxZoneKg} kg per platform.`
      };
    }

    const suitable = zoneChecks.find((z) => z.canCarry && z.freeCount > 0);
    if (!suitable) {
      const eligibleZoneNames = zoneChecks.filter((z) => z.canCarry).map((z) => z.carousel.name).join(", ");
      return {
        eligible: false,
        requiredKg,
        zoneChecks,
        reason: `All suitable zones (${eligibleZoneNames}) are currently full or reserved. Lighter zones cannot safely hold ${requiredKg} kg.`
      };
    }

    // Round robin within the chosen zone: pick the next free platform after lastAssignedIndex (wraps P10 -> P1)
    const carousel = suitable.carousel;
    const startIdx = (carousel.lastAssignedIndex + 1) % PLATFORMS_PER_ZONE;
    let chosenPlatform = null;
    for (let step = 0; step < PLATFORMS_PER_ZONE; step++) {
      const candidate = carousel.platforms[(startIdx + step) % PLATFORMS_PER_ZONE];
      if (candidate.status === "free") {
        chosenPlatform = candidate;
        break;
      }
    }
    const phaseNow = Math.round(carousel.phase);
    const rot = shortestRotation(chosenPlatform.index, phaseNow);

    const lighterSuitableFull = zoneChecks
      .filter((z) => z.canCarry && z.carousel.maxKg < carousel.maxKg)
      .map((z) => z.carousel.name);

    const zoneReason = lighterSuitableFull.length
      ? `${lighterSuitableFull.join(", ")} full — moved up to ${carousel.name} (${carousel.maxKg} kg max) for ${requiredKg} kg required.`
      : `Lightest zone for ${requiredKg} kg (${weightKg} kg + ${SAFETY_MARGIN_KG} kg margin) is ${carousel.name} (${carousel.maxKg} kg max).`;
    const reason = `${zoneReason} ${t("roundRobinReason")}.`;

    return {
      eligible: true,
      requiredKg,
      carousel,
      platform: chosenPlatform,
      rot,
      zoneChecks,
      reason
    };
  }

  function compactPlate(plate) {
    return (plate || "").replace(/\s+/g, "");
  }

  function formatTimeShort(ts) {
    if (!ts) return "—";
    try {
      return new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch {
      return "—";
    }
  }

  function isAnyCarouselMoving() {
    return carousels.some((c) => c.activeJob || c.exitAnim);
  }

  // =========================================================
  // VIEW SWITCHING
  // =========================================================
  function switchView(name) {
    state.activeView = name;
    ["Home", "Park", "Structure", "Retrieve", "Payment", "Settings"].forEach((v) => {
      const el = document.getElementById(`view${v}`);
      if (!el) return;
      const show = v === name;
      el.classList.toggle("hidden", !show);
      el.classList.toggle("active", show);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const match = tab.dataset.nav === name;
      tab.classList.toggle("active", match);
      tab.setAttribute("aria-selected", String(match));
    });
    if (name === "Structure") {
      mountCarouselSvg(state.activeZoneId);
      updateCarouselSvg(getCarousel(state.activeZoneId));
    }
    renderAll();
  }

  // =========================================================
  // LARGE TALL OVAL SVG BUILDER & 60FPS UPDATER
  // =========================================================
  let svgRefs = null; // references for the currently mounted zone SVG

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function mountCarouselSvg(zoneId) {
    const host = document.getElementById("carouselSvgHost");
    if (!host) return;
    if (svgRefs && svgRefs.zoneId === String(zoneId)) return;

    host.innerHTML = "";
    const c = getCarousel(zoneId);
    const svg = createSvgEl("svg", {
      viewBox: `0 0 ${SVG_W} ${SVG_H}`,
      class: "oval-svg",
      role: "img",
      "aria-label": `${c.name} oval rotary parking carousel with 10 level platforms`
    });

    // Defs for crisp arrow marker
    const defs = createSvgEl("defs");
    const marker = createSvgEl("marker", {
      id: "arrowHead",
      viewBox: "0 0 10 10",
      refX: "8",
      refY: "5",
      markerWidth: "5",
      markerHeight: "5",
      orient: "auto-start-reverse"
    });
    marker.appendChild(createSvgEl("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "currentColor" }));
    defs.appendChild(marker);
    svg.appendChild(defs);

    // Outer tall oval track shell & groove
    const trackD = buildStadiumPath();
    svg.appendChild(createSvgEl("path", {
      d: trackD,
      fill: "none",
      stroke: "var(--track-bg)",
      "stroke-width": "22",
      "stroke-linejoin": "round"
    }));
    svg.appendChild(createSvgEl("path", {
      d: trackD,
      fill: "none",
      stroke: "var(--track-stroke)",
      "stroke-width": "2",
      "stroke-dasharray": "8 6"
    }));

    // Hub inside the tall oval
    const hubBg = createSvgEl("rect", {
      x: CX - 68,
      y: 126,
      width: 136,
      height: 144,
      rx: 26,
      fill: "var(--bg-subtle)",
      stroke: "var(--border)",
      "stroke-width": "1.5"
    });
    svg.appendChild(hubBg);

    const hubZone = createSvgEl("text", {
      x: CX, y: 158, "text-anchor": "middle",
      fill: "var(--text-primary)", "font-size": "15", "font-weight": "800"
    });
    hubZone.textContent = c.name.toUpperCase();
    svg.appendChild(hubZone);

    const hubCap = createSvgEl("text", {
      x: CX, y: 176, "text-anchor": "middle",
      fill: "var(--text-secondary)", "font-size": "11", "font-weight": "700"
    });
    hubCap.textContent = `MAX ${c.maxKg.toLocaleString()} kg`;
    svg.appendChild(hubCap);

    const hubFree = createSvgEl("text", {
      x: CX, y: 202, "text-anchor": "middle",
      fill: "var(--accent)", "font-size": "18", "font-weight": "800"
    });
    svg.appendChild(hubFree);

    const hubStatus = createSvgEl("text", {
      x: CX, y: 226, "text-anchor": "middle",
      fill: "var(--text-primary)", "font-size": "11", "font-weight": "800"
    });
    svg.appendChild(hubStatus);

    const hubDirArrow = createSvgEl("text", {
      x: CX, y: 254, "text-anchor": "middle",
      fill: "var(--accent)", "font-size": "24", "font-weight": "800"
    });
    svg.appendChild(hubDirArrow);

    // Subtle track direction indicator arrows tucked inside the oval hub edges
    const leftArrow = createSvgEl("text", {
      x: CX - 54, y: 202, "text-anchor": "middle",
      fill: "var(--text-muted)", "font-size": "16", "font-weight": "800", opacity: "0.35"
    });
    const rightArrow = createSvgEl("text", {
      x: CX + 54, y: 202, "text-anchor": "middle",
      fill: "var(--text-muted)", "font-size": "16", "font-weight": "800", opacity: "0.35"
    });
    svg.appendChild(leftArrow);
    svg.appendChild(rightArrow);

    // Vertical transfer bay connector between bottom slot 0 and road
    svg.appendChild(createSvgEl("rect", {
      x: CX - 30, y: 374, width: 60, height: 38, rx: 6,
      fill: "var(--accent-soft)", stroke: "var(--accent-border)", "stroke-width": "1.5", "stroke-dasharray": "4 3"
    }));
    const transferArrow = createSvgEl("text", {
      x: CX, y: 399, "text-anchor": "middle",
      fill: "var(--accent)", "font-size": "16", "font-weight": "800", opacity: "0.6"
    });
    transferArrow.textContent = "⇅";
    svg.appendChild(transferArrow);

    // Entry / Exit Road Lane
    svg.appendChild(createSvgEl("rect", { x: 2, y: ROAD_Y - 22, width: SVG_W - 4, height: 44, rx: 10, fill: "var(--road-bg)" }));
    svg.appendChild(createSvgEl("line", {
      x1: 12, y1: ROAD_Y, x2: SVG_W - 12, y2: ROAD_Y,
      stroke: "var(--road-dash)", "stroke-width": "2", "stroke-dasharray": "10 8", opacity: "0.65"
    }));

    // Road labels
    const lblEntry = createSvgEl("text", { x: 14, y: ROAD_Y + 34, fill: "var(--text-secondary)", "font-size": "9.5", "font-weight": "800" });
    lblEntry.textContent = "ENTRY → SCALE";
    const lblBay = createSvgEl("text", { x: CX, y: ROAD_Y + 34, "text-anchor": "middle", fill: "var(--text-secondary)", "font-size": "9.5", "font-weight": "800" });
    lblBay.textContent = "LOAD / EXIT BAY";
    const lblExit = createSvgEl("text", { x: SVG_W - 14, y: ROAD_Y + 34, "text-anchor": "end", fill: "var(--text-secondary)", "font-size": "9.5", "font-weight": "800" });
    lblExit.textContent = "GATE → EXIT";
    svg.appendChild(lblEntry);
    svg.appendChild(lblBay);
    svg.appendChild(lblExit);

    // Weighing Scale Pad on road left
    const scalePad = createSvgEl("rect", {
      x: SCALE_X - 36, y: ROAD_Y - 19, width: 72, height: 38, rx: 6,
      fill: "#1C1917", stroke: "#78716C", "stroke-width": "2"
    });
    svg.appendChild(scalePad);
    const scaleText = createSvgEl("text", {
      x: SCALE_X, y: ROAD_Y + 4, "text-anchor": "middle",
      fill: "#4ADE80", "font-size": "10", "font-weight": "800", class: "mono-text"
    });
    scaleText.textContent = "SCALE";
    svg.appendChild(scaleText);

    // Exit Barrier Gate (post + rotating arm)
    svg.appendChild(createSvgEl("rect", {
      x: GATE_X - 5, y: ROAD_Y - 26, width: 10, height: 10, rx: 2, fill: "#E5E7EB", stroke: "#1F2937", "stroke-width": "1.2"
    }));
    const gateArmG = createSvgEl("g", { transform: `rotate(0 ${GATE_X} ${ROAD_Y - 21})` });
    const gateArmBar = createSvgEl("rect", {
      x: GATE_X, y: ROAD_Y - 24, width: 6, height: 42, rx: 3, fill: "#EF4444", stroke: "#FFFFFF", "stroke-width": "1"
    });
    gateArmG.appendChild(gateArmBar);
    svg.appendChild(gateArmG);
    const gateLabel = createSvgEl("text", {
      x: GATE_X + 26, y: ROAD_Y - 26, "text-anchor": "middle",
      fill: "var(--danger)", "font-size": "9", "font-weight": "800"
    });
    gateLabel.textContent = "CLOSED";
    svg.appendChild(gateLabel);

    // Layer for 10 level platforms (always rendered upright!)
    const platsLayer = createSvgEl("g");
    const platEls = c.platforms.map((p) => {
      const g = createSvgEl("g", {
        class: "plat-node",
        tabindex: "0",
        role: "button",
        "aria-label": `${p.id} ${p.status}`
      });
      const hlRing = createSvgEl("rect", {
        x: -PLAT_W / 2 - 4, y: -PLAT_H / 2 - 4, width: PLAT_W + 8, height: PLAT_H + 8,
        rx: 12, fill: "none", stroke: "var(--accent)", "stroke-width": "3.5", opacity: "0"
      });
      const box = createSvgEl("rect", {
        class: "plat-box",
        x: -PLAT_W / 2, y: -PLAT_H / 2, width: PLAT_W, height: PLAT_H,
        rx: 8, "stroke-width": "2"
      });
      const topTxt = createSvgEl("text", {
        x: -PLAT_W / 2 + 6, y: -5,
        "font-size": "9.5", "font-weight": "800"
      });
      const statusTxt = createSvgEl("text", {
        x: PLAT_W / 2 - 6, y: -5, "text-anchor": "end",
        "font-size": "8.2", "font-weight": "800"
      });
      const plateTxt = createSvgEl("text", {
        x: 0, y: 11, "text-anchor": "middle",
        "font-size": "8.4", "font-weight": "800", class: "mono-text"
      });
      g.appendChild(hlRing);
      g.appendChild(box);
      g.appendChild(topTxt);
      g.appendChild(statusTxt);
      g.appendChild(plateTxt);

      const selectPlat = () => {
        state.selectedPlatformId = p.id;
        renderPlatformDetail();
        updateCarouselSvg(c);
      };
      g.addEventListener("click", selectPlat);
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPlat();
        }
      });

      platsLayer.appendChild(g);
      return { g, hlRing, box, topTxt, statusTxt, plateTxt, platform: p };
    });
    svg.appendChild(platsLayer);

    // Waiting unpaid car sprite at closed exit gate
    const waitCarG = buildCarSprite("var(--amber)", true);
    waitCarG.setAttribute("opacity", "0");
    svg.appendChild(waitCarG);

    // Active moving car sprite (drive in / drive on / drive off / exit)
    const moveCarG = buildCarSprite("var(--accent)", false);
    moveCarG.setAttribute("opacity", "0");
    svg.appendChild(moveCarG);

    host.appendChild(svg);
    svgRefs = {
      zoneId: String(zoneId),
      svg,
      hubFree,
      hubStatus,
      hubDirArrow,
      leftArrow,
      rightArrow,
      transferArrow,
      scalePad,
      scaleText,
      gateArmG,
      gateArmBar,
      gateLabel,
      platEls,
      waitCarG,
      moveCarG
    };
  }

  function buildCarSprite(fillColor, isWaiting) {
    const g = createSvgEl("g");
    const shadow = createSvgEl("rect", { x: -24, y: -11, width: 48, height: 22, rx: 7, fill: "#1F2937", opacity: "0.28" });
    const body = createSvgEl("rect", {
      x: -23, y: -12, width: 46, height: 22, rx: 7,
      fill: fillColor, stroke: "#FFFFFF", "stroke-width": "2"
    });
    const roof = createSvgEl("rect", { x: -12, y: -8, width: 22, height: 14, rx: 4, fill: "#FFFFFF", opacity: "0.85" });
    const label = createSvgEl("text", {
      x: 0, y: 20, "text-anchor": "middle",
      fill: isWaiting ? "#FEF3C7" : "#FFFFFF",
      stroke: "#1C1917", "stroke-width": "2.4", "paint-order": "stroke",
      "font-size": "8", "font-weight": "800", class: "mono-text"
    });
    g.appendChild(shadow);
    g.appendChild(body);
    g.appendChild(roof);
    g.appendChild(label);
    g._label = label;
    g._body = body;
    return g;
  }

  function updateCarouselSvg(c) {
    if (!svgRefs || svgRefs.zoneId !== c.zoneId) return;
    const refs = svgRefs;
    const freeCount = c.platforms.filter((p) => p.status === "free").length;
    refs.hubFree.textContent = `${freeCount}/10 Free`;

    const job = c.activeJob;
    const isPaused = state.emergencyStop;
    const dir = job && job.carouselMoving && job.rotDir ? job.rotDir : "none";

    if (isPaused && (job || c.exitAnim)) {
      refs.hubStatus.textContent = "PAUSED • E-STOP";
      refs.hubStatus.setAttribute("fill", "var(--danger)");
      refs.hubDirArrow.textContent = "❚❚";
      refs.hubDirArrow.setAttribute("fill", "var(--danger)");
    } else if (c.exitAnim) {
      refs.hubStatus.textContent = c.exitAnim.phase === "gate_opening" ? "GATE OPENING" : c.exitAnim.phase === "driving_out" ? "CAR EXITING" : "GATE CLOSING";
      refs.hubStatus.setAttribute("fill", "var(--free-fg)");
      refs.hubDirArrow.textContent = "→";
      refs.hubDirArrow.setAttribute("fill", "var(--free-fg)");
    } else if (job && dir === "cw") {
      refs.hubStatus.textContent = `CW • ${job.stepsLeft} step(s)`;
      refs.hubStatus.setAttribute("fill", "var(--accent)");
      refs.hubDirArrow.textContent = "↻";
      refs.hubDirArrow.setAttribute("fill", "var(--accent)");
    } else if (job && dir === "ccw") {
      refs.hubStatus.textContent = `CCW • ${job.stepsLeft} step(s)`;
      refs.hubStatus.setAttribute("fill", "var(--accent)");
      refs.hubDirArrow.textContent = "↺";
      refs.hubDirArrow.setAttribute("fill", "var(--accent)");
    } else if (job) {
      refs.hubStatus.textContent = job.type === "park" ? "PARKING..." : "RETRIEVING...";
      refs.hubStatus.setAttribute("fill", "var(--accent)");
      refs.hubDirArrow.textContent = job.type === "park" ? "↑" : "↓";
      refs.hubDirArrow.setAttribute("fill", "var(--accent)");
    } else {
      refs.hubStatus.textContent = "READY";
      refs.hubStatus.setAttribute("fill", "var(--text-secondary)");
      refs.hubDirArrow.textContent = "●";
      refs.hubDirArrow.setAttribute("fill", "var(--free-border)");
    }

    // Track side arrows
    if (dir === "cw") {
      refs.leftArrow.textContent = "↑";
      refs.rightArrow.textContent = "↓";
      refs.leftArrow.setAttribute("opacity", "0.95");
      refs.rightArrow.setAttribute("opacity", "0.95");
      refs.leftArrow.setAttribute("fill", "var(--accent)");
      refs.rightArrow.setAttribute("fill", "var(--accent)");
    } else if (dir === "ccw") {
      refs.leftArrow.textContent = "↓";
      refs.rightArrow.textContent = "↑";
      refs.leftArrow.setAttribute("opacity", "0.95");
      refs.rightArrow.setAttribute("opacity", "0.95");
      refs.leftArrow.setAttribute("fill", "var(--accent)");
      refs.rightArrow.setAttribute("fill", "var(--accent)");
    } else {
      refs.leftArrow.textContent = "↑";
      refs.rightArrow.textContent = "↓";
      refs.leftArrow.setAttribute("opacity", "0.22");
      refs.rightArrow.setAttribute("opacity", "0.22");
      refs.leftArrow.setAttribute("fill", "var(--text-muted)");
      refs.rightArrow.setAttribute("fill", "var(--text-muted)");
    }

    // Transfer arrow
    if (job && job.currentPhase === "drive_on") {
      refs.transferArrow.textContent = "↑";
      refs.transferArrow.setAttribute("opacity", "1");
    } else if (job && job.currentPhase === "drive_off") {
      refs.transferArrow.textContent = "↓";
      refs.transferArrow.setAttribute("opacity", "1");
    } else {
      refs.transferArrow.textContent = "⇅";
      refs.transferArrow.setAttribute("opacity", "0.5");
    }

    // Scale readout
    if (job && job.type === "park" && (job.currentPhase === "weighing" || job.currentPhase === "zone_highlight" || job.currentPhase === "drive_to_entry")) {
      const showKg = job.currentPhase !== "drive_to_entry";
      refs.scaleText.textContent = showKg ? `${job.weightKg}kg` : "ENTRY";
      refs.scalePad.setAttribute("stroke", showKg ? "#4ADE80" : "#FACC15");
    } else {
      refs.scaleText.textContent = "SCALE";
      refs.scalePad.setAttribute("stroke", "#78716C");
    }

    // Update all 10 platforms (LEVEL — translate only, NO rotate!)
    const highlightIdx = job ? job.platformIndex : null;
    refs.platEls.forEach((pe) => {
      const p = pe.platform;
      const pt = pointOnTrack(p.index + c.phase);
      pe.g.setAttribute("transform", `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

      const isSelected = state.selectedPlatformId === p.id;
      const isTarget = highlightIdx === p.index;
      pe.hlRing.setAttribute("opacity", isTarget ? "1" : isSelected ? "0.65" : "0");
      pe.hlRing.setAttribute("stroke", isTarget ? "var(--accent)" : "var(--text-primary)");

      let fill = "var(--free-bg)", stroke = "var(--free-border)", fg = "var(--free-fg)", stTxt = "FREE";
      if (p.status === "occupied") {
        fill = "var(--occ-bg)"; stroke = "var(--occ-border)"; fg = "var(--occ-fg)"; stTxt = t("platFull");
      } else if (p.status === "reserved") {
        fill = "var(--res-bg)"; stroke = "var(--res-border)"; fg = "var(--res-fg)"; stTxt = "RESV";
      }
      pe.box.setAttribute("fill", fill);
      pe.box.setAttribute("stroke", stroke);
      pe.box.setAttribute("stroke-dasharray", p.status === "free" ? "4 2" : "none");
      pe.topTxt.setAttribute("fill", fg);
      pe.topTxt.textContent = `P${p.number}`;
      pe.statusTxt.setAttribute("fill", fg);
      pe.statusTxt.textContent = stTxt;
      pe.plateTxt.setAttribute("fill", fg);
      pe.plateTxt.textContent = p.plate ? compactPlate(p.plate) : "—";
      pe.g.setAttribute("aria-label", `${p.id} ${p.status}${p.plate ? " " + p.plate : ""}`);
    });

    // Exit Barrier Gate rotation
    const angle = c.gateAngle || 0;
    refs.gateArmG.setAttribute("transform", `rotate(${angle.toFixed(1)} ${GATE_X} ${ROAD_Y - 21})`);
    const gateOpen = angle < -35;
    refs.gateArmBar.setAttribute("fill", gateOpen ? "#22C55E" : "#EF4444");
    refs.gateLabel.textContent = gateOpen ? "OPEN" : "CLOSED";
    refs.gateLabel.setAttribute("fill", gateOpen ? "var(--free-fg)" : "var(--danger)");

    // Waiting unpaid car at closed gate (for this zone)
    const waitingHere = state.unpaidVehicles.filter((u) => u.zoneId === c.zoneId);
    const exitingId = c.exitAnim ? c.exitAnim.vehicle.id : null;
    const waitToShow = waitingHere.find((u) => u.id !== exitingId);
    if (waitToShow) {
      const waitXPos = c.exitAnim ? WAIT_X - 58 : WAIT_X;
      refs.waitCarG.setAttribute("transform", `translate(${waitXPos}, ${ROAD_Y})`);
      refs.waitCarG.setAttribute("opacity", "1");
      refs.waitCarG._label.textContent = compactPlate(waitToShow.plate);
    } else {
      refs.waitCarG.setAttribute("opacity", "0");
    }

    // Active moving car sprite
    if (c.exitAnim && (c.exitAnim.phase === "driving_out" || c.exitAnim.phase === "gate_opening")) {
      const p = c.exitAnim.phase === "driving_out" ? easeInOut(c.exitAnim.progress) : 0;
      const x = WAIT_X + p * (SVG_W + 40 - WAIT_X);
      refs.moveCarG.setAttribute("transform", `translate(${x.toFixed(1)}, ${ROAD_Y})`);
      refs.moveCarG._body.setAttribute("fill", "#1F8B4C");
      refs.moveCarG._label.textContent = compactPlate(c.exitAnim.vehicle.plate);
      refs.moveCarG.setAttribute("opacity", "1");
    } else if (job && job.carSprite) {
      refs.moveCarG.setAttribute("transform", `translate(${job.carSprite.x.toFixed(1)}, ${job.carSprite.y.toFixed(1)})`);
      refs.moveCarG._body.setAttribute("fill", job.type === "park" ? "#E96B16" : "#D97706");
      refs.moveCarG._label.textContent = compactPlate(job.plate);
      refs.moveCarG.setAttribute("opacity", String(job.carSprite.opacity));
    } else {
      refs.moveCarG.setAttribute("opacity", "0");
    }
  }

  // =========================================================
  // SHARED PER-CAROUSEL QUEUE & STEP-BY-STEP ANIMATION ENGINE
  // =========================================================
  function enqueueJob(carousel, job) {
    carousel.queue.push(job);
    startNextJobIfIdle(carousel);
    renderAll();
  }

  function startNextJobIfIdle(carousel) {
    if (carousel.activeJob || carousel.queue.length === 0) return;
    const job = carousel.queue.shift();
    job.phaseIndex = 0;
    job.phaseElapsed = 0;
    job.carouselMoving = false;
    job.rotDir = "none";
    job.stepsLeft = 0;
    job.etaSec = 0;
    job.carSprite = null;
    carousel.activeJob = job;
    enterPhase(carousel, job);
  }

  function getPhasesForJob(job) {
    if (job.type === "park") {
      return [
        { name: "drive_to_entry", durationMs: ANIM_TIMING.DRIVE_TO_ENTRY_MS },
        { name: "weighing", durationMs: ANIM_TIMING.WEIGHING_MS },
        { name: "zone_highlight", durationMs: ANIM_TIMING.ZONE_HIGHLIGHT_MS },
        { name: "rotate_to_bottom", durationMs: Math.max(ANIM_TIMING.ZERO_STEP_MS, job.rotSteps * STEP_MS) },
        { name: "drive_on", durationMs: ANIM_TIMING.DRIVE_ON_MS },
        { name: "rotate_up", durationMs: 2 * STEP_MS } // lifts car up 2 slots into oval
      ];
    }
    return [
      { name: "highlight_target", durationMs: ANIM_TIMING.TARGET_HIGHLIGHT_MS },
      { name: "rotate_to_bottom", durationMs: Math.max(ANIM_TIMING.ZERO_STEP_MS, job.rotSteps * STEP_MS) },
      { name: "drive_off", durationMs: ANIM_TIMING.DRIVE_OFF_MS }
    ];
  }

  function enterPhase(carousel, job) {
    const phases = getPhasesForJob(job);
    const phase = phases[job.phaseIndex];
    if (!phase) return;
    job.currentPhase = phase.name;
    job.phaseElapsed = 0;

    if (job.type === "park") {
      const pNum = job.platformIndex + 1;
      if (phase.name === "drive_to_entry") {
        job.caption = `Car ${job.plate} driving to entry weighing scale...`;
        job.stepLabel = "Step 1 of 6 • Driving to entry";
        job.carSprite = { x: -24, y: ROAD_Y, opacity: 1 };
      } else if (phase.name === "weighing") {
        job.caption = `Scale reads ${job.weightKg} kg (+100 kg margin = ${job.weightKg + SAFETY_MARGIN_KG} kg).`;
        job.stepLabel = "Step 2 of 6 • Weighing vehicle";
        job.carSprite = { x: SCALE_X, y: ROAD_Y, opacity: 1 };
      } else if (phase.name === "zone_highlight") {
        job.caption = `${carousel.name} selected — ${job.allocReason}`;
        job.stepLabel = "Step 3 of 6 • Zone highlighted";
        job.carSprite = { x: SCALE_X, y: ROAD_Y, opacity: 1 };
      } else if (phase.name === "rotate_to_bottom") {
        // Recompute shortest rotation live from current carousel phase
        carousel.phase = mod(Math.round(carousel.phase), PLATFORMS_PER_ZONE);
        const rot = shortestRotation(job.platformIndex, carousel.phase);
        job.rotStartPhase = carousel.phase;
        job.rotDelta = rot.delta;
        job.rotSteps = rot.steps;
        job.rotDir = rot.dir;
        job.stepsLeft = rot.steps;
        job.etaSec = (rot.steps * STEP_MS) / 1000;
        job.carouselMoving = true; // cancel locked from here on!
        phase.durationMs = Math.max(ANIM_TIMING.ZERO_STEP_MS, rot.steps * STEP_MS);
        job.caption = rot.steps === 0
          ? `Platform P${pNum} is already at the bottom entry.`
          : `Rotating ${rot.dir === "cw" ? "clockwise ↻" : "anticlockwise ↺"} to bring P${pNum} to bottom...`;
        job.stepLabel = "Step 4 of 6 • Bringing free platform down";
        job.carSprite = { x: SCALE_X, y: ROAD_Y, opacity: 1 };
      } else if (phase.name === "drive_on") {
        job.rotDir = "none";
        job.stepsLeft = 0;
        job.etaSec = 0;
        job.caption = `Car driving onto platform P${pNum}...`;
        job.stepLabel = "Step 5 of 6 • Loading onto platform";
        job.carSprite = { x: SCALE_X, y: ROAD_Y, opacity: 1 };
      } else if (phase.name === "rotate_up") {
        // Park car officially onto platform when loaded!
        const plat = carousel.platforms[job.platformIndex];
        plat.status = "occupied";
        plat.plate = job.plate;
        plat.weightKg = job.weightKg;
        plat.ticketId = job.ticketId;
        plat.entryTime = Date.now();
        plat.reservedAt = null;
        job.entryTime = plat.entryTime;
        job.carSprite = null; // car is now sitting inside the platform box!
        job.rotStartPhase = mod(Math.round(carousel.phase), PLATFORMS_PER_ZONE);
        job.rotDelta = 2; // move up 2 slots CW so user clearly sees it rise
        job.rotSteps = 2;
        job.rotDir = "cw";
        job.stepsLeft = 2;
        job.etaSec = (2 * STEP_MS) / 1000;
        job.carouselMoving = true;
        job.caption = `Carousel lifting P${pNum} up into ${carousel.name} storage...`;
        job.stepLabel = "Step 6 of 6 • Lifting into storage";
      }
    } else {
      // Retrieve phases
      const pNum = job.platformIndex + 1;
      if (phase.name === "highlight_target") {
        job.caption = `Target car ${job.plate} highlighted on ${carousel.name} • P${pNum}.`;
        job.stepLabel = "Step 1 of 3 • Target highlighted";
      } else if (phase.name === "rotate_to_bottom") {
        carousel.phase = mod(Math.round(carousel.phase), PLATFORMS_PER_ZONE);
        const rot = shortestRotation(job.platformIndex, carousel.phase);
        job.rotStartPhase = carousel.phase;
        job.rotDelta = rot.delta;
        job.rotSteps = rot.steps;
        job.rotDir = rot.dir;
        job.stepsLeft = rot.steps;
        job.etaSec = (rot.steps * STEP_MS) / 1000;
        job.carouselMoving = true; // cancel locked from here on!
        phase.durationMs = Math.max(ANIM_TIMING.ZERO_STEP_MS, rot.steps * STEP_MS);
        job.caption = rot.steps === 0
          ? `${job.plate} (P${pNum}) is already at the bottom exit.`
          : `Rotating shortest way (${rot.dir === "cw" ? "clockwise ↻" : "anticlockwise ↺"}) — ${rot.steps} step(s).`;
        job.stepLabel = "Step 2 of 3 • Rotating to exit";
      } else if (phase.name === "drive_off") {
        // Lift car off the platform and move it to the closed exit gate
        const plat = carousel.platforms[job.platformIndex];
        job.retrievedRecord = {
          id: `EXIT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
          zoneId: carousel.zoneId,
          zoneName: carousel.name,
          platformId: plat.id,
          platformNumber: plat.number,
          plate: plat.plate,
          weightKg: plat.weightKg,
          ticketId: plat.ticketId,
          entryTime: plat.entryTime,
          readyAt: Date.now()
        };
        plat.status = "free";
        plat.plate = null;
        plat.weightKg = null;
        plat.ticketId = null;
        plat.entryTime = null;
        plat.reservedAt = null;
        job.rotDir = "none";
        job.stepsLeft = 0;
        job.etaSec = 0;
        const botPt = pointOnTrack(0);
        job.carSprite = { x: botPt.x, y: botPt.y, opacity: 1 };
        job.caption = `${job.plate} driving off P${pNum} to the closed exit gate...`;
        job.stepLabel = "Step 3 of 3 • Moving to closed exit gate";
      }
    }

    job.overallPct = Math.round((job.phaseIndex / phases.length) * 100);
    carousel.lastCaption = job.caption;
    renderMotionCard();
    renderStatusStrip();
    renderZoneSwitcher();
    renderQueuePanel();
    renderPlatformDetail();
    renderHome();
    if (carousel.zoneId === state.activeZoneId) updateCarouselSvg(carousel);
    speak(job.caption);
  }

  function applyPhaseProgress(carousel, job, progress) {
    const p = state.reducedMotion ? (progress >= 0.5 ? 1 : 0.5) : easeInOut(progress);
    const botPt = pointOnTrack(0);

    if (job.currentPhase === "drive_to_entry") {
      job.carSprite = { x: -24 + p * (SCALE_X + 24), y: ROAD_Y, opacity: 1 };
    } else if (job.currentPhase === "rotate_to_bottom" || job.currentPhase === "rotate_up") {
      // One smooth ease-in/ease-out across the entire multi-step rotation
      const target = job.rotStartPhase + job.rotDelta;
      carousel.phase = mod(job.rotStartPhase + job.rotDelta * p, PLATFORMS_PER_ZONE);
      job.stepsLeft = job.rotSteps === 0 ? 0 : Math.max(0, Math.ceil(job.rotSteps * (1 - p) - 1e-6));
      job.etaSec = Math.max(0, ((1 - progress) * (job.rotSteps * STEP_MS)) / 1000);
      if (progress >= 1) carousel.phase = mod(Math.round(target), PLATFORMS_PER_ZONE);
    } else if (job.currentPhase === "drive_on") {
      if (p < 0.55) {
        const u = p / 0.55;
        job.carSprite = { x: SCALE_X + u * (CX - SCALE_X), y: ROAD_Y, opacity: 1 };
      } else {
        const u = (p - 0.55) / 0.45;
        job.carSprite = { x: CX, y: ROAD_Y + u * (botPt.y - ROAD_Y), opacity: 1 - u * 0.15 };
      }
    } else if (job.currentPhase === "drive_off") {
      if (p < 0.42) {
        const u = p / 0.42;
        job.carSprite = { x: CX, y: botPt.y + u * (ROAD_Y - botPt.y), opacity: 1 };
      } else {
        const u = (p - 0.42) / 0.58;
        job.carSprite = { x: CX + u * (WAIT_X - CX), y: ROAD_Y, opacity: 1 };
      }
    }
  }

  function finishJob(carousel, job) {
    if (job.type === "park") {
      const ticket = {
        ticketId: job.ticketId,
        plate: job.plate,
        weightKg: job.weightKg,
        requiredKg: job.weightKg + SAFETY_MARGIN_KG,
        zoneName: carousel.name,
        platformId: carousel.platforms[job.platformIndex].id,
        platformNumber: job.platformIndex + 1,
        entryTime: job.entryTime
      };
      state.lastIssuedTicket = ticket;
      carousel.lastCaption = `Parked! Ticket ${ticket.ticketId} issued for ${ticket.plate} at ${ticket.platformId}.`;
      notify(carousel.lastCaption, "ok");
    } else {
      const rec = job.retrievedRecord;
      state.unpaidVehicles.push(rec); // NEVER overwrite unpaid cars!
      if (!state.selectedUnpaidId) state.selectedUnpaidId = rec.id;
      carousel.lastCaption = `${rec.plate} is waiting at the closed exit gate. Pay ₹${computeFee(rec.entryTime).fee} to open gate.`;
      notify(carousel.lastCaption, "info");
    }

    carousel.activeJob = null;
    carousel.phase = mod(Math.round(carousel.phase), PLATFORMS_PER_ZONE);
    startNextJobIfIdle(carousel);
    renderAll();
    if (carousel.zoneId === state.activeZoneId) updateCarouselSvg(carousel);
  }

  function cancelJob(zoneId, jobId) {
    const c = getCarousel(zoneId);
    if (!c) return;

    // 1. Check queued jobs (not started yet — always cancellable!)
    const qIdx = c.queue.findIndex((j) => j.id === jobId);
    if (qIdx >= 0) {
      const [removed] = c.queue.splice(qIdx, 1);
      if (removed.type === "park") {
        const p = c.platforms[removed.platformIndex];
        if (p && p.status === "reserved" && p.plate === removed.plate) {
          p.status = "free"; p.plate = null; p.weightKg = null; p.ticketId = null; p.reservedAt = null;
        }
      }
      notify(`Cancelled queued ${removed.type} for ${removed.plate}.`, "info");
      renderAll();
      if (c.zoneId === state.activeZoneId) updateCarouselSvg(c);
      return;
    }

    // 2. Check active job — allowed ONLY before carousel starts moving!
    const job = c.activeJob;
    if (job && job.id === jobId) {
      if (job.carouselMoving) {
        notify("Cannot cancel after the carousel starts moving. Use E-Stop to pause.", "danger");
        return;
      }
      if (job.type === "park") {
        const p = c.platforms[job.platformIndex];
        if (p && p.status === "reserved" && p.plate === job.plate) {
          p.status = "free"; p.plate = null; p.weightKg = null; p.ticketId = null; p.reservedAt = null;
        }
      }
      c.activeJob = null;
      c.lastCaption = `Cancelled ${job.type} for ${job.plate} before rotation started.`;
      notify(c.lastCaption, "info");
      startNextJobIfIdle(c);
      renderAll();
      if (c.zoneId === state.activeZoneId) updateCarouselSvg(c);
    }
  }

  // Exit Gate Animation (runs after payment succeeds)
  function startExitGateAnimation(vehicle) {
    const c = getCarousel(vehicle.zoneId);
    if (!c) return;
    c.exitAnim = {
      vehicle,
      phase: "gate_opening", // "gate_opening" -> "driving_out" -> "gate_closing"
      elapsed: 0,
      progress: 0
    };
    c.lastCaption = `Payment confirmed — opening exit gate for ${vehicle.plate}...`;
    renderAll();
  }

  // Master requestAnimationFrame loop (respects Emergency Stop exactly!)
  let lastFrameTime = performance.now();
  function tick(now) {
    const rawDt = now - lastFrameTime;
    lastFrameTime = now;
    const dt = state.emergencyStop ? 0 : Math.min(Math.max(rawDt, 0), 80);

    if (dt > 0) {
      let uiDirty = false;
      carousels.forEach((c) => {
        // Active park/retrieve job
        if (c.activeJob) {
          const job = c.activeJob;
          const phases = getPhasesForJob(job);
          const phase = phases[job.phaseIndex];
          const duration = state.reducedMotion ? ANIM_TIMING.REDUCED_MOTION_MS : Math.max(ANIM_TIMING.ZERO_STEP_MS, phase.durationMs);
          job.phaseElapsed += dt;
          const prog = clamp(job.phaseElapsed / duration, 0, 1);

          // Set dynamic duration for rotate phases
          if (job.currentPhase === "rotate_to_bottom" || job.currentPhase === "rotate_up") {
            phase.durationMs = Math.max(ANIM_TIMING.ZERO_STEP_MS, job.rotSteps * STEP_MS);
            const effDur = state.reducedMotion ? ANIM_TIMING.REDUCED_MOTION_MS : phase.durationMs;
            const rProg = clamp(job.phaseElapsed / effDur, 0, 1);
            applyPhaseProgress(c, job, rProg);
            job.overallPct = Math.round(((job.phaseIndex + rProg) / phases.length) * 100);
            if (rProg >= 1) {
              job.phaseIndex += 1;
              if (job.phaseIndex >= phases.length) finishJob(c, job);
              else enterPhase(c, job);
            }
          } else {
            applyPhaseProgress(c, job, prog);
            job.overallPct = Math.round(((job.phaseIndex + prog) / phases.length) * 100);
            if (prog >= 1) {
              job.phaseIndex += 1;
              if (job.phaseIndex >= phases.length) finishJob(c, job);
              else enterPhase(c, job);
            }
          }
          if (c.zoneId === state.activeZoneId) uiDirty = true;
        }

        // Exit gate animation after payment
        if (c.exitAnim) {
          const ea = c.exitAnim;
          ea.elapsed += dt;
          if (ea.phase === "gate_opening") {
            const dur = state.reducedMotion ? ANIM_TIMING.REDUCED_MOTION_MS : ANIM_TIMING.GATE_OPEN_MS;
            ea.progress = clamp(ea.elapsed / dur, 0, 1);
            c.gateAngle = -78 * easeInOut(ea.progress);
            if (ea.progress >= 1) {
              ea.phase = "driving_out";
              ea.elapsed = 0;
              ea.progress = 0;
              c.lastCaption = `Gate open — ${ea.vehicle.plate} exiting...`;
              renderMotionCard();
            }
          } else if (ea.phase === "driving_out") {
            const dur = state.reducedMotion ? ANIM_TIMING.REDUCED_MOTION_MS : ANIM_TIMING.DRIVE_OUT_MS;
            ea.progress = clamp(ea.elapsed / dur, 0, 1);
            if (ea.progress >= 1) {
              ea.phase = "gate_closing";
              ea.elapsed = 0;
              ea.progress = 0;
              c.lastCaption = `${ea.vehicle.plate} exited safely. Closing gate...`;
              renderMotionCard();
            }
          } else if (ea.phase === "gate_closing") {
            const dur = state.reducedMotion ? ANIM_TIMING.REDUCED_MOTION_MS : ANIM_TIMING.GATE_CLOSE_MS;
            ea.progress = clamp(ea.elapsed / dur, 0, 1);
            c.gateAngle = -78 * (1 - easeInOut(ea.progress));
            if (ea.progress >= 1) {
              const donePlate = ea.vehicle.plate;
              c.gateAngle = 0;
              c.exitAnim = null;
              c.lastCaption = `Exit complete for ${donePlate}. Gate closed and ready.`;
              notify(`Exit complete for ${donePlate}. Thank you!`, "ok");
              renderAll();
            }
          }
          if (c.zoneId === state.activeZoneId) uiDirty = true;
        }
      });

      if (uiDirty && state.activeView === "Structure") {
        updateCarouselSvg(getCarousel(state.activeZoneId));
        renderMotionCard();
      }
    }

    requestAnimationFrame(tick);
  }

  // =========================================================
  // RENDERING FUNCTIONS
  // =========================================================
  function renderStatusStrip() {
    const strip = document.getElementById("statusStrip");
    const label = document.getElementById("sysStatusLabel");
    const next = document.getElementById("sysNextStep");
    const unpaidBtn = document.getElementById("unpaidPillBtn");
    const unpaidTxt = document.getElementById("unpaidPillText");

    const moving = isAnyCarouselMoving();
    strip.classList.toggle("stopped", state.emergencyStop);
    strip.classList.toggle("moving", !state.emergencyStop && moving);

    if (state.emergencyStop) {
      label.textContent = t("statusStopped");
      next.textContent = "Tap Resume to continue from the exact spot";
    } else if (moving) {
      const busy = carousels.find((c) => c.activeJob || c.exitAnim);
      label.textContent = `${busy.name} ${t("statusMoving")}`;
      next.textContent = busy.activeJob ? busy.activeJob.caption : busy.lastCaption;
    } else if (state.unpaidVehicles.length > 0) {
      label.textContent = "Gate Waiting";
      next.textContent = `${state.unpaidVehicles.length} car(s) waiting for payment to open exit gate`;
    } else {
      label.textContent = t("statusOperational");
      next.textContent = state.activeView === "Park"
        ? "Enter plate & tap scale weight"
        : state.activeView === "Retrieve"
        ? "Tap a parked car or search plate/ticket"
        : "Choose Park or Retrieve";
    }

    if (state.unpaidVehicles.length > 0) {
      unpaidBtn.classList.remove("hidden");
      unpaidTxt.textContent = `${state.unpaidVehicles.length} awaiting payment →`;
    } else {
      unpaidBtn.classList.add("hidden");
    }

    const estopBtn = document.getElementById("topEstopBtn");
    estopBtn.setAttribute("aria-pressed", String(state.emergencyStop));
    document.getElementById("topEstopLabel").textContent = state.emergencyStop ? t("estopResume") : t("estopShort");
  }

  function renderHome() {
    const totalFree = carousels.reduce((sum, c) => sum + c.platforms.filter((p) => p.status === "free").length, 0);
    document.getElementById("homeFreeCount").textContent = String(totalFree);
    const pill = document.getElementById("homeSysPill");
    pill.classList.toggle("stopped", state.emergencyStop);
    document.getElementById("homeSysText").textContent = state.emergencyStop
      ? t("statusStopped")
      : isAnyCarouselMoving() ? t("statusMoving") : t("statusOperational");

    const strip = document.getElementById("homeZoneStrip");
    strip.innerHTML = carousels.map((c) => {
      const free = c.platforms.filter((p) => p.status === "free").length;
      const busy = Boolean(c.activeJob || c.queue.length || c.exitAnim);
      return `
        <button type="button" class="zone-mini" data-open-zone="${c.zoneId}">
          <div class="zone-mini-top">
            <strong>${c.name}</strong>
            ${busy ? '<span class="mini-busy-dot" aria-label="Active"></span>' : ""}
          </div>
          <span>Max ${c.maxKg.toLocaleString()} kg</span>
          <span><strong>${free}/10</strong> free${c.queue.length ? ` • ${c.queue.length} queued` : ""}</span>
        </button>
      `;
    }).join("");
    strip.querySelectorAll("[data-open-zone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeZoneId = btn.dataset.openZone;
        state.selectedPlatformId = `Z${state.activeZoneId}-P1`;
        switchView("Structure");
      });
    });

    const unpaidCard = document.getElementById("homeUnpaidCard");
    if (state.unpaidVehicles.length > 0) {
      unpaidCard.classList.remove("hidden");
      const first = state.unpaidVehicles[0];
      document.getElementById("homeUnpaidTitle").textContent =
        state.unpaidVehicles.length === 1
          ? `${first.plate} waiting at closed exit gate`
          : `${state.unpaidVehicles.length} cars waiting at closed exit gate`;
      document.getElementById("homeUnpaidSub").textContent = `Complete payment (₹${RATE_PER_HOUR}/started hr) to open gate.`;
    } else {
      unpaidCard.classList.add("hidden");
    }
  }

  function updateParkPreview() {
    const plateInput = document.getElementById("regPlateInput");
    const plateFb = document.getElementById("regPlateFeedback");
    const lcd = document.getElementById("scaleLcdValue");
    const badge = document.getElementById("previewBadge");
    const body = document.getElementById("previewBody");
    const eligStrip = document.getElementById("zoneEligibilityStrip");
    const confirmBtn = document.getElementById("confirmParkBtn");

    // Highlight active scale chip
    document.querySelectorAll(".scale-chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(Number(chip.dataset.weight) === state.scaleWeightKg));
    });

    if (state.scaleWeightKg !== null) {
      lcd.textContent = `${state.scaleWeightKg} kg`;
      lcd.classList.toggle("overweight", state.scaleWeightKg + SAFETY_MARGIN_KG > 2500);
    } else {
      lcd.textContent = "— kg";
      lcd.classList.remove("overweight");
    }

    // Validate plate
    const pRes = validatePlate(plateInput.value);
    plateInput.classList.remove("is-valid", "is-invalid");
    plateFb.classList.remove("valid", "error");
    if (!plateInput.value.trim()) {
      plateFb.classList.add("hidden");
    } else if (pRes.valid) {
      plateInput.classList.add("is-valid");
      plateFb.classList.remove("hidden");
      plateFb.classList.add("valid");
      plateFb.textContent = `✓ ${t("regValidOk")}: ${pRes.formatted}`;
    } else {
      plateInput.classList.add("is-invalid");
      plateFb.classList.remove("hidden");
      plateFb.classList.add("error");
      plateFb.textContent = `⚠ ${t(pRes.errorKey)}`;
    }

    state.parkDraft = null;
    eligStrip.classList.add("hidden");

    // Duplicate check
    if (pRes.valid) {
      const dup = findPlateInSystem(compactPlate(pRes.formatted));
      if (dup) {
        badge.textContent = "Duplicate";
        badge.className = "status-badge bad";
        const where = dup.kind === "unpaid" ? "waiting at exit gate" : `${dup.carousel.name} • ${dup.platform.id} (${dup.kind})`;
        body.innerHTML = `<span><strong>${pRes.formatted}</strong> is already ${where}. Duplicate entry blocked.</span>`;
        confirmBtn.disabled = true;
        return;
      }
    }

    // Show allocation result as soon as scale weight is selected (even before plate finishes!)
    if (state.scaleWeightKg === null) {
      badge.textContent = "—";
      badge.className = "status-badge";
      body.innerHTML = `<span class="muted-text">${t("enterPlatePrompt")}</span>`;
      confirmBtn.disabled = true;
      return;
    }

    const alloc = allocatePlatform(state.scaleWeightKg);
    eligStrip.classList.remove("hidden");
    eligStrip.innerHTML = alloc.zoneChecks.map((z) => {
      let cls = "elig-pill";
      let txt = `${z.freeCount} free`;
      if (!z.canCarry) { cls += " too-light"; txt = `max ${z.carousel.maxKg}`; }
      else if (z.freeCount === 0) { cls += " full"; txt = "FULL"; }
      else if (alloc.eligible && alloc.carousel.zoneId === z.carousel.zoneId) { cls += " chosen"; txt = `✓ ${z.freeCount} free`; }
      return `<div class="${cls}"><div>Z${z.carousel.zoneId}</div><div>${txt}</div></div>`;
    }).join("");

    if (!alloc.eligible) {
      badge.textContent = "Blocked";
      badge.className = "status-badge bad";
      body.innerHTML = `<strong>Cannot park this vehicle.</strong><span>${alloc.reason}</span>`;
      confirmBtn.disabled = true;
      return;
    }

    const dirTxt = alloc.rot.steps === 0 ? "already at entry" : `${alloc.rot.steps} step(s) ${alloc.rot.dir.toUpperCase()}`;
    badge.textContent = `${alloc.carousel.name} • P${alloc.platform.number}`;
    badge.className = "status-badge ok";
    body.innerHTML = `
      <div>Scale: <strong>${state.scaleWeightKg} kg</strong> + 100 kg margin = <strong>${alloc.requiredKg} kg</strong></div>
      <div>Assigned: <strong>${alloc.carousel.name} (${alloc.carousel.maxKg} kg max) • Platform P${alloc.platform.number}</strong> (${dirTxt})</div>
      <div class="muted-text">${alloc.reason}</div>
    `;

    if (pRes.valid) {
      state.parkDraft = {
        plate: pRes.formatted,
        weightKg: state.scaleWeightKg,
        requiredKg: alloc.requiredKg
      };
      confirmBtn.disabled = state.emergencyStop;
    } else {
      confirmBtn.disabled = true;
    }
  }

  function confirmParking() {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    if (!state.parkDraft) return;

    // Fresh duplicate & allocation check immediately before reserving
    if (findPlateInSystem(compactPlate(state.parkDraft.plate))) {
      notify(`${t("errDuplicate")} ${state.parkDraft.plate}`, "danger");
      updateParkPreview();
      return;
    }

    const alloc = allocatePlatform(state.parkDraft.weightKg);
    if (!alloc.eligible) {
      notify(alloc.reason, "danger");
      updateParkPreview();
      return;
    }

    // Reserve the platform IMMEDIATELY and advance this zone's round-robin pointer on confirm
    const ticketId = nextTicketId();
    const p = alloc.platform;
    alloc.carousel.lastAssignedIndex = p.index;
    p.status = "reserved";
    p.plate = state.parkDraft.plate;
    p.weightKg = state.parkDraft.weightKg;
    p.ticketId = ticketId;
    p.reservedAt = Date.now();

    const job = {
      id: nextJobId(),
      type: "park",
      plate: state.parkDraft.plate,
      weightKg: state.parkDraft.weightKg,
      ticketId,
      platformIndex: p.index,
      platformId: p.id,
      allocReason: alloc.reason,
      rotSteps: alloc.rot.steps,
      rotDir: alloc.rot.dir,
      carouselMoving: false,
      currentPhase: null,
      caption: `Reserved ${p.id} for ${state.parkDraft.plate}. Queued for ${alloc.carousel.name}.`
    };

    state.activeZoneId = alloc.carousel.zoneId;
    state.selectedPlatformId = p.id;
    state.lastIssuedTicket = null;
    document.getElementById("regPlateInput").value = "";
    state.scaleWeightKg = null;
    state.parkDraft = null;

    enqueueJob(alloc.carousel, job);
    switchView("Structure");
    notify(`Reserved ${p.id} (${alloc.carousel.name}). Starting parking animation.`, "ok");
  }

  function renderZoneSwitcher() {
    document.querySelectorAll(".zone-sw-btn").forEach((btn) => {
      const zid = btn.dataset.zoneTab;
      const c = getCarousel(zid);
      const free = c.platforms.filter((p) => p.status === "free").length;
      const busy = Boolean(c.activeJob || c.queue.length || c.exitAnim);
      const active = zid === state.activeZoneId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
      btn.innerHTML = `
        ${busy ? '<span class="zw-busy" aria-label="Busy"></span>' : ""}
        <span class="zw-title">Z${zid}</span>
        <span class="zw-sub">${free}/10 • ${c.maxKg / 1000}t</span>
      `;
    });
  }

  function renderMotionCard() {
    const c = getCarousel(state.activeZoneId);
    const dirPill = document.getElementById("motionDirPill");
    const etaPill = document.getElementById("motionEtaPill");
    const caption = document.getElementById("motionCaptionText");
    const stepTxt = document.getElementById("motionStepCount");
    const pctTxt = document.getElementById("motionPctText");
    const fill = document.getElementById("motionProgressFill");
    const cancelRow = document.getElementById("motionCancelRow");
    const cancelBtn = document.getElementById("cancelActiveJobBtn");
    const lockNote = document.getElementById("cancelLockNote");

    const job = c.activeJob;
    if (state.emergencyStop && (job || c.exitAnim)) {
      dirPill.className = "dir-pill paused";
      dirPill.textContent = "❚❚ PAUSED";
      etaPill.textContent = "E-Stop";
      caption.textContent = job ? `${job.caption} (Paused by E-Stop)` : `${c.lastCaption} (Paused)`;
      stepTxt.textContent = job ? job.stepLabel : "Exit gate paused";
      pctTxt.textContent = job ? `${job.overallPct || 0}%` : "";
      fill.style.width = job ? `${job.overallPct || 0}%` : "100%";
      cancelRow.classList.toggle("hidden", !job);
      if (job) {
        cancelBtn.disabled = job.carouselMoving;
        cancelBtn.dataset.jobId = job.id;
        lockNote.classList.toggle("hidden", !job.carouselMoving);
      }
      return;
    }

    if (c.exitAnim) {
      dirPill.className = "dir-pill cw";
      dirPill.textContent = "→ EXIT";
      etaPill.textContent = c.exitAnim.phase === "gate_opening" ? "Opening" : c.exitAnim.phase === "driving_out" ? "Exiting" : "Closing";
      caption.textContent = c.lastCaption;
      stepTxt.textContent = `Paid exit • ${c.exitAnim.vehicle.plate}`;
      const pct = c.exitAnim.phase === "gate_opening" ? 33 : c.exitAnim.phase === "driving_out" ? 68 : 95;
      pctTxt.textContent = `${pct}%`;
      fill.style.width = `${pct}%`;
      cancelRow.classList.add("hidden");
      return;
    }

    if (!job) {
      dirPill.className = "dir-pill";
      dirPill.textContent = "● READY";
      etaPill.textContent = c.name;
      caption.textContent = c.lastCaption;
      stepTxt.textContent = `${c.platforms.filter((p) => p.status === "free").length}/10 free • Entry/exit at bottom`;
      pctTxt.textContent = "";
      fill.style.width = "0%";
      cancelRow.classList.add("hidden");
      return;
    }

    if (job.rotDir === "cw") {
      dirPill.className = "dir-pill cw";
      dirPill.textContent = "↻ CW";
    } else if (job.rotDir === "ccw") {
      dirPill.className = "dir-pill ccw";
      dirPill.textContent = "↺ CCW";
    } else {
      dirPill.className = "dir-pill cw";
      dirPill.textContent = job.type === "park" ? "↑ PARK" : "↓ EXIT";
    }

    etaPill.textContent = job.stepsLeft > 0
      ? `${job.stepsLeft} step(s) • ${job.etaSec.toFixed(1)}s`
      : job.type === "park" ? `P${job.platformIndex + 1}` : `EXIT`;
    caption.textContent = job.caption;
    stepTxt.textContent = job.stepLabel || "";
    pctTxt.textContent = `${job.overallPct || 0}%`;
    fill.style.width = `${job.overallPct || 0}%`;

    cancelRow.classList.remove("hidden");
    cancelBtn.disabled = job.carouselMoving;
    cancelBtn.dataset.jobId = job.id;
    lockNote.classList.toggle("hidden", !job.carouselMoving);
  }

  function renderCarouselExtras() {
    const c = getCarousel(state.activeZoneId);

    // Ticket card (shown when a ticket was just issued for this zone)
    const tkCard = document.getElementById("issuedTicketCard");
    if (state.lastIssuedTicket && c.platforms.some((p) => p.ticketId === state.lastIssuedTicket.ticketId)) {
      const tk = state.lastIssuedTicket;
      tkCard.classList.remove("hidden");
      tkCard.innerHTML = `
        <div class="ticket-banner">
          <strong class="mono-text">${tk.ticketId}</strong>
          <span class="pass-badge">PARKED</span>
        </div>
        <div class="ticket-body-rows">
          <div class="ticket-row"><span>Plate</span><strong class="mono-text">${tk.plate}</strong></div>
          <div class="ticket-row"><span>Weight (+margin)</span><strong>${tk.weightKg} kg (${tk.requiredKg} kg)</strong></div>
          <div class="ticket-row"><span>Location</span><strong>${tk.zoneName} • P${tk.platformNumber}</strong></div>
          <div class="ticket-row"><span>Entry Time</span><strong>${formatTimeShort(tk.entryTime)}</strong></div>
        </div>
      `;
    } else {
      tkCard.classList.add("hidden");
    }

    // Closed exit gate alert card if unpaid cars exist
    const gateCard = document.getElementById("carouselGateCard");
    const unpaidHere = state.unpaidVehicles.filter((u) => u.zoneId === c.zoneId);
    const unpaidShow = unpaidHere.length ? unpaidHere : state.unpaidVehicles;
    if (unpaidShow.length > 0 && !c.exitAnim) {
      gateCard.classList.remove("hidden");
      const first = unpaidShow[0];
      const feeInfo = computeFee(first.entryTime);
      document.getElementById("carouselGateTitle").textContent =
        unpaidShow.length === 1
          ? `${first.plate} waiting at closed exit gate`
          : `${unpaidShow.length} cars waiting at closed exit gate`;
      document.getElementById("carouselGateSub").textContent =
        `Amount due: ₹${feeInfo.fee} (${feeInfo.hours} started hr). Gate opens after payment.`;
      document.getElementById("carouselPayBtn").dataset.unpaidId = first.id;
    } else {
      gateCard.classList.add("hidden");
    }
  }

  function renderPlatformDetail() {
    const c = getCarousel(state.activeZoneId);
    const p = c.platforms.find((pl) => pl.id === state.selectedPlatformId) || c.platforms[0];
    if (!p) return;
    const rot = shortestRotation(p.index, Math.round(c.phase));
    const badge = document.getElementById("detPlatBadge");
    document.getElementById("detPlatTitle").textContent = `${c.name} • Platform P${p.number} (${p.id})`;
    badge.className = `plat-badge ${p.status}`;
    badge.textContent = p.status === "free" ? "Free" : p.status === "reserved" ? "Reserved" : "Parked";

    const dirInfo = rot.steps === 0 ? "At bottom bay" : `${rot.steps} step(s) ${rot.dir.toUpperCase()} (~${((rot.steps * STEP_MS) / 1000).toFixed(1)}s)`;
    const baseCells = `
      <div class="det-cell"><span class="det-k">Max Load</span><strong>${c.maxKg.toLocaleString()} kg</strong></div>
      <div class="det-cell"><span class="det-k">To Entry/Exit</span><strong>${dirInfo}</strong></div>
    `;
    const bodyCells = p.status === "free"
      ? `<div class="det-cell span-2"><span class="muted-text">${t("emptyPlatformMsg")}</span></div>`
      : `
      <div class="det-cell"><span class="det-k">Plate</span><strong class="mono-text">${p.plate || "—"}</strong></div>
      <div class="det-cell"><span class="det-k">Weight</span><strong>${p.weightKg ? `${p.weightKg} kg` : "—"}</strong></div>
      <div class="det-cell"><span class="det-k">Ticket ID</span><strong class="mono-text">${p.ticketId || "—"}</strong></div>
      <div class="det-cell"><span class="det-k">Entry Time</span><strong>${p.entryTime ? formatTimeShort(p.entryTime) : "—"}</strong></div>
    `;
    document.getElementById("detPlatBody").innerHTML = baseCells + bodyCells;
  }

  function renderQueuePanel() {
    const c = getCarousel(state.activeZoneId);
    document.getElementById("zoneQueueCount").textContent = `${c.queue.length} waiting`;
    const list = document.getElementById("zoneQueueList");
    const items = [];
    if (c.activeJob) {
      items.push(`
        <div class="queue-item">
          <div class="queue-item-info">
            <strong><span class="q-tag ${c.activeJob.type}">${c.activeJob.type}</span>${c.activeJob.plate}</strong>
            <span class="muted-text">Active • P${c.activeJob.platformIndex + 1} • ${c.activeJob.carouselMoving ? "Moving (locked)" : "Pre-rotation"}</span>
          </div>
          <button type="button" class="btn-cancel-sm" data-cancel-zone="${c.zoneId}" data-cancel-job="${c.activeJob.id}" ${c.activeJob.carouselMoving ? "disabled" : ""}>
            ${c.activeJob.carouselMoving ? "Locked" : "Cancel"}
          </button>
        </div>
      `);
    }
    c.queue.forEach((q, idx) => {
      items.push(`
        <div class="queue-item">
          <div class="queue-item-info">
            <strong><span class="q-tag ${q.type}">${q.type}</span>${q.plate}</strong>
            <span class="muted-text">Queued #${idx + 1} • P${q.platformIndex + 1}</span>
          </div>
          <button type="button" class="btn-cancel-sm" data-cancel-zone="${c.zoneId}" data-cancel-job="${q.id}">Cancel</button>
        </div>
      `);
    });

    if (!items.length) {
      list.innerHTML = `<span class="muted-text">No active or queued jobs on ${c.name}.</span>`;
    } else {
      list.innerHTML = items.join("");
      list.querySelectorAll("[data-cancel-job]").forEach((btn) => {
        btn.addEventListener("click", () => cancelJob(btn.dataset.cancelZone, btn.dataset.cancelJob));
      });
    }
  }

  function renderRetrieveView() {
    const listEl = document.getElementById("parkedCarsList");
    const parked = [];
    carousels.forEach((c) => {
      c.platforms.forEach((p) => {
        if (p.status === "occupied") {
          const rot = shortestRotation(p.index, Math.round(c.phase));
          parked.push({ carousel: c, platform: p, rot });
        }
      });
    });

    if (!parked.length) {
      listEl.innerHTML = `<span class="muted-text">No parked vehicles right now.</span>`;
    } else {
      listEl.innerHTML = parked.map(({ carousel, platform, rot }) => {
        const sel = state.selectedRetrievePlate === platform.plate;
        const alreadyQueued = (carousel.activeJob && carousel.activeJob.plate === platform.plate) ||
          carousel.queue.some((q) => q.plate === platform.plate);
        const eta = (rot.steps * STEP_MS) / 1000;
        const dirTxt = rot.steps === 0 ? "At exit" : `${rot.steps} step(s) ${rot.dir.toUpperCase()}`;
        return `
          <button type="button" class="parked-row${sel ? " selected" : ""}" data-pick-plate="${platform.plate}" role="listitem">
            <div class="parked-row-left">
              <strong class="mono-text">${platform.plate}</strong>
              <span>${carousel.name} • P${platform.number} • ${platform.ticketId} • ${platform.weightKg} kg</span>
            </div>
            <div class="parked-row-right">
              <span class="parked-eta">${alreadyQueued ? "Queued" : dirTxt}</span>
              <span class="muted-text">${alreadyQueued ? "In queue" : `~${eta.toFixed(1)}s`}</span>
            </div>
          </button>
        `;
      }).join("");

      listEl.querySelectorAll("[data-pick-plate]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.getElementById("lookupInput").value = btn.dataset.pickPlate;
          updateRetrieveSelection();
        });
      });
    }
    updateRetrieveSelection();
  }

  function updateRetrieveSelection() {
    const q = document.getElementById("lookupInput").value;
    const found = findParkedByQuery(q);
    const infoCard = document.getElementById("retrieveInfoCard");
    const btn = document.getElementById("requestRetrieveBtn");

    if (!found) {
      state.selectedRetrievePlate = null;
      infoCard.classList.add("hidden");
      btn.disabled = true;
      return;
    }

    const { carousel, platform } = found;
    state.selectedRetrievePlate = platform.plate;
    const rot = shortestRotation(platform.index, Math.round(carousel.phase));
    const eta = (rot.steps * STEP_MS) / 1000;
    const alreadyQueued = (carousel.activeJob && carousel.activeJob.plate === platform.plate) ||
      carousel.queue.some((qj) => qj.plate === platform.plate);
    const queueAhead = carousel.queue.length + (carousel.activeJob ? 1 : 0);

    infoCard.classList.remove("hidden");
    infoCard.innerHTML = `
      <div class="preview-head">
        <strong class="mono-text">${platform.plate}</strong>
        <span class="status-badge ok">${carousel.name} • P${platform.number}</span>
      </div>
      <div>Ticket: <strong class="mono-text">${platform.ticketId}</strong> • Weight: <strong>${platform.weightKg} kg</strong></div>
      <div>Shortest rotation: <strong>${rot.steps === 0 ? "Already at exit" : `${rot.steps} step(s) ${rot.dir === "cw" ? "CW ↻" : "CCW ↺"} (~${eta.toFixed(1)}s)`}</strong></div>
      ${queueAhead > 0 ? `<div class="muted-text">Shared queue ahead: ${queueAhead} job(s) on ${carousel.name}.</div>` : ""}
    `;
    btn.disabled = state.emergencyStop || alreadyQueued;
    btn.textContent = alreadyQueued ? "Already in Queue" : t("requestRetrievalBtn");

    document.querySelectorAll(".parked-row").forEach((row) => {
      row.classList.toggle("selected", row.dataset.pickPlate === platform.plate);
    });
  }

  function startRetrieval(plate) {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    const found = findParkedByQuery(plate);
    if (!found) return;
    const { carousel, platform } = found;

    const dup = (carousel.activeJob && carousel.activeJob.plate === platform.plate) ||
      carousel.queue.some((q) => q.plate === platform.plate);
    if (dup) {
      state.activeZoneId = carousel.zoneId;
      switchView("Structure");
      return;
    }

    const rot = shortestRotation(platform.index, Math.round(carousel.phase));
    const job = {
      id: nextJobId(),
      type: "retrieve",
      plate: platform.plate,
      weightKg: platform.weightKg,
      ticketId: platform.ticketId,
      platformIndex: platform.index,
      platformId: platform.id,
      rotSteps: rot.steps,
      rotDir: rot.dir,
      carouselMoving: false,
      currentPhase: null,
      caption: `Queued retrieval for ${platform.plate} (${carousel.name} • P${platform.number}).`
    };

    state.activeZoneId = carousel.zoneId;
    state.selectedPlatformId = platform.id;
    enqueueJob(carousel, job);
    switchView("Structure");
    notify(`Retrieving ${platform.plate} from ${carousel.name} • P${platform.number}.`, "info");
  }

  function renderPaymentView() {
    const selRow = document.getElementById("unpaidSelectorRow");
    const card = document.getElementById("paymentCard");
    const payBtn = document.getElementById("confirmPayBtn");
    const gatePill = document.getElementById("payGateStatePill");

    if (!state.unpaidVehicles.length) {
      selRow.classList.add("hidden");
      card.innerHTML = `<div class="ticket-body-rows"><span class="muted-text">No cars waiting at the exit gate.</span></div>`;
      payBtn.disabled = true;
      payBtn.textContent = t("confirmPayBtn");
      gatePill.className = "gate-state-pill open";
      gatePill.textContent = "EXIT GATE: CLEAR";
      return;
    }

    if (!state.unpaidVehicles.some((u) => u.id === state.selectedUnpaidId)) {
      state.selectedUnpaidId = state.unpaidVehicles[0].id;
    }

    if (state.unpaidVehicles.length > 1) {
      selRow.classList.remove("hidden");
      selRow.innerHTML = state.unpaidVehicles.map((u) => `
        <button type="button" class="unpaid-chip${u.id === state.selectedUnpaidId ? " active" : ""}" data-sel-unpaid="${u.id}">
          ${u.plate} (${u.zoneName})
        </button>
      `).join("");
      selRow.querySelectorAll("[data-sel-unpaid]").forEach((b) => {
        b.addEventListener("click", () => {
          state.selectedUnpaidId = b.dataset.selUnpaid;
          renderPaymentView();
        });
      });
    } else {
      selRow.classList.add("hidden");
    }

    const v = state.unpaidVehicles.find((u) => u.id === state.selectedUnpaidId);
    const { hours, fee, mins } = computeFee(v.entryTime);
    card.dataset.fee = String(fee);
    card.innerHTML = `
      <div class="ticket-banner">
        <strong class="mono-text">${v.ticketId}</strong>
        <span class="pass-badge">AT EXIT GATE</span>
      </div>
      <div class="ticket-body-rows">
        <div class="ticket-row"><span>Plate</span><strong class="mono-text">${v.plate}</strong></div>
        <div class="ticket-row"><span>From</span><strong>${v.zoneName} • P${v.platformNumber}</strong></div>
        <div class="ticket-row"><span>Entry Time</span><strong>${formatTimeShort(v.entryTime)}</strong></div>
        <div class="ticket-row"><span>Parked Duration</span><strong>${mins} min (${hours} started hr)</strong></div>
        <div class="ticket-row"><span>Rate</span><strong>₹${RATE_PER_HOUR} / started hr</strong></div>
        <div class="ticket-row total"><span>Total Due</span><strong>₹${fee}</strong></div>
      </div>
    `;
    gatePill.className = "gate-state-pill closed";
    gatePill.textContent = "EXIT GATE: CLOSED";
    payBtn.disabled = state.emergencyStop;
    payBtn.textContent = `Pay ₹${fee} & Open Gate`;
  }

  function completePayment() {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    const idx = state.unpaidVehicles.findIndex((u) => u.id === state.selectedUnpaidId);
    if (idx < 0) return;
    const [vehicle] = state.unpaidVehicles.splice(idx, 1);
    const fee = computeFee(vehicle.entryTime).fee;
    state.revenue += fee;
    state.completedTrips += 1;
    state.selectedUnpaidId = state.unpaidVehicles.length ? state.unpaidVehicles[0].id : null;

    state.activeZoneId = vehicle.zoneId;
    switchView("Structure");
    startExitGateAnimation(vehicle);
    notify(`Paid ₹${fee} for ${vehicle.plate}. Opening exit gate!`, "ok");
  }

  function renderAll() {
    renderStatusStrip();
    renderHome();
    updateParkPreview();
    renderZoneSwitcher();
    renderMotionCard();
    renderCarouselExtras();
    renderPlatformDetail();
    renderQueuePanel();
    renderRetrieveView();
    renderPaymentView();
    if (state.activeView === "Structure") {
      mountCarouselSvg(state.activeZoneId);
      updateCarouselSvg(getCarousel(state.activeZoneId));
    }
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
    });
    document.getElementById("langEnBtn").classList.toggle("active", state.lang === "en");
    document.getElementById("langTaBtn").classList.toggle("active", state.lang === "ta");
    document.documentElement.lang = state.lang;
    renderAll();
  }

  // =========================================================
  // WIRE EVENTS
  // =========================================================
  document.querySelectorAll(".nav-tab").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.nav));
  });
  document.querySelectorAll("[data-back]").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.back));
  });
  document.getElementById("dismissBannerBtn").addEventListener("click", clearNotify);
  document.getElementById("topSettingsBtn").addEventListener("click", () => switchView("Settings"));
  document.getElementById("goParkBtn").addEventListener("click", () => switchView("Park"));
  document.getElementById("goRetrieveBtn").addEventListener("click", () => switchView("Retrieve"));
  document.getElementById("goStructureBtn").addEventListener("click", () => switchView("Structure"));
  document.getElementById("unpaidPillBtn").addEventListener("click", () => switchView("Payment"));
  document.getElementById("homePayNowBtn").addEventListener("click", () => switchView("Payment"));
  document.getElementById("carouselPayBtn").addEventListener("click", (e) => {
    if (e.currentTarget.dataset.unpaidId) state.selectedUnpaidId = e.currentTarget.dataset.unpaidId;
    switchView("Payment");
  });

  // Park screen controls
  const regPlateInput = document.getElementById("regPlateInput");
  regPlateInput.addEventListener("input", () => {
    const pos = regPlateInput.selectionStart;
    regPlateInput.value = regPlateInput.value.toUpperCase();
    if (typeof pos === "number") regPlateInput.setSelectionRange(pos, pos);
    updateParkPreview();
  });
  document.querySelectorAll(".scale-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.scaleWeightKg = Number(chip.dataset.weight);
      updateParkPreview();
    });
  });
  document.getElementById("confirmParkBtn").addEventListener("click", confirmParking);
  document.getElementById("cancelParkDraftBtn").addEventListener("click", () => {
    regPlateInput.value = "";
    state.scaleWeightKg = null;
    state.parkDraft = null;
    updateParkPreview();
    switchView("Home");
  });

  // Zone switcher (single large carousel view)
  document.querySelectorAll(".zone-sw-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeZoneId = btn.dataset.zoneTab;
      state.selectedPlatformId = `Z${state.activeZoneId}-P1`;
      mountCarouselSvg(state.activeZoneId);
      renderAll();
    });
  });

  // Cancel active job before rotation
  document.getElementById("cancelActiveJobBtn").addEventListener("click", (e) => {
    const jobId = e.currentTarget.dataset.jobId;
    if (jobId) cancelJob(state.activeZoneId, jobId);
  });

  // Retrieve screen controls
  document.getElementById("lookupInput").addEventListener("input", updateRetrieveSelection);
  document.getElementById("requestRetrieveBtn").addEventListener("click", () => {
    if (state.selectedRetrievePlate) startRetrieval(state.selectedRetrievePlate);
  });

  // Payment screen
  document.getElementById("confirmPayBtn").addEventListener("click", completePayment);

  // Emergency Stop — genuine pause & resume from exact point!
  document.getElementById("topEstopBtn").addEventListener("click", () => {
    state.emergencyStop = !state.emergencyStop;
    if (state.emergencyStop) {
      notify(t("errEstopActive"), "danger");
    } else {
      lastFrameTime = performance.now(); // prevent jump on resume
      notify("Emergency Stop released — resuming from the exact position.", "ok");
    }
    renderAll();
  });

  // Settings & Accessibility
  document.getElementById("attendantBtn").addEventListener("click", () => {
    const el = document.getElementById("attendantMsg");
    el.textContent = t("attendantSent");
    el.classList.remove("hidden");
    speak(t("attendantSent"));
  });
  document.getElementById("langEnBtn").addEventListener("click", () => { state.lang = "en"; applyI18n(); });
  document.getElementById("langTaBtn").addEventListener("click", () => { state.lang = "ta"; applyI18n(); });
  document.getElementById("seniorToggle").addEventListener("change", (e) => app.classList.toggle("senior-mode", e.target.checked));
  document.getElementById("contrastToggle").addEventListener("change", (e) => app.classList.toggle("high-contrast", e.target.checked));
  const motionToggle = document.getElementById("motionToggle");
  motionToggle.checked = state.reducedMotion;
  app.classList.toggle("reduced-motion", state.reducedMotion);
  motionToggle.addEventListener("change", (e) => {
    state.reducedMotion = e.target.checked;
    app.classList.toggle("reduced-motion", state.reducedMotion);
  });
  document.getElementById("speechToggle").addEventListener("change", (e) => { state.spokenFeedback = e.target.checked; });

  document.getElementById("openGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.remove("hidden"));
  document.getElementById("closeGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.add("hidden"));
  document.getElementById("dismissGuideBtn").addEventListener("click", () => {
    try { localStorage.setItem("stack_parking_oval_guide", "1"); } catch {}
    document.getElementById("guideModal").classList.add("hidden");
  });

  // Debug / verification helper
  window.__stackParking = {
    carousels,
    state,
    allocatePlatform,
    shortestRotation,
    confirmParking,
    startRetrieval,
    completePayment,
    cancelJob,
    computeFee
  };

  applyI18n();
  try {
    if (!localStorage.getItem("stack_parking_oval_guide")) {
      document.getElementById("guideModal").classList.remove("hidden");
    }
  } catch {}
  requestAnimationFrame(tick);
})();
