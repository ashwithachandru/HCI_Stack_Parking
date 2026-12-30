(() => {
  const RATE_PER_HOUR = 40;
  const STRICT_REG_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

  const I18N = {
    en: {
      appTitle: "StackParking",
      appSubtitle: "Vertical Stack Parking • Zones 1–4",
      estopShort: "E-Stop",
      systemStatus: "System Status",
      statusOperational: "Operational",
      statusStopped: "Emergency Stop",
      baysFree: "Bays Available",
      simDisclaimer: "Prototype simulation: Zone weight limits (1,000–2,500 kg) are simulated values, not certified engineering ratings.",
      btnRegisterPark: "Register & Park Vehicle",
      btnRetrieve: "Fast Vehicle Retrieval",
      btnLiveStructure: "View Live Parking Structure →",
      regTitle: "Vehicle Registration",
      regPlateLabel: "Registration Number",
      regTypeLabel: "Vehicle Type",
      regWeightLabel: "Weight (kg)",
      regOwnerLabel: "Owner Name",
      regContactLabel: "Contact No.",
      livePreview: "Live Allocation Preview",
      enterWeightPrompt: "Enter registration plate and vehicle weight to compute optimal bay.",
      reviewAlloc: "Review Smart Allocation",
      allocTitle: "Smart Allocation",
      confirmParkBtn: "Confirm Allocation & Issue Ticket",
      viewStructureBtn: "View in Live Structure",
      structureTitle: "Live Parking Structure",
      entryGate: "ENTRY →",
      exitGate: "→ EXIT",
      errPhoneChars: "Mobile number must contain digits (0–9) only, with no spaces or letters.",
      errPhoneLen: "Mobile number must contain exactly 10 digits.",
      phoneValidOk: "Valid 10-digit mobile number",
      retrieveTitle: "Vehicle Retrieval",
      lookupLabel: "Enter Plate Number or Ticket ID",
      requestRetrievalBtn: "Request Fast Retrieval",
      monitorTitle: "Retrieval Monitor",
      retrievalQueueTitle: "Retrieval Queue",
      proceedPayBtn: "Proceed to Payment",
      paymentTitle: "Payment Summary",
      confirmPayBtn: "Pay & Complete Exit",
      adminTitle: "Admin Dashboard",
      revenueLabel: "Revenue",
      tripsLabel: "Completed",
      occLabel: "Occupied",
      settingsTitle: "Settings & Accessibility",
      attendantBtn: "Request Attendant Assistance",
      attendantSent: "Bay Attendant #4 notified (ETA ~1 min).",
      language: "Language",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast Mode",
      reducedMotion: "Reduced Motion",
      spokenFeedback: "Spoken Feedback",
      quickGuide: "First-Time Quick Guide",
      navHome: "Home",
      navStructure: "Structure",
      navRetrieve: "Retrieve",
      navAdmin: "Admin",
      gotIt: "Get Started",
      guide1: "Vertical Stack Parking across Zones 1–4 (10 stacks per zone, 40 stacks total).",
      guide2: "Smart Allocation picks the lowest suitable weight zone with fastest retrieval.",
      guide3: "Retrieval uses a single automated shuttle with queue protection—no other cars are moved.",
      guide4: "Use Settings (⚙) for Tamil, High Contrast Mode, Senior Mode, and Attendant Help.",
      errWeightRequired: "Vehicle weight is required and must be greater than 0 kg.",
      errWeightInvalid: "Weight must be a positive number in kilograms.",
      errNoZoneFits: "No available bay can safely accommodate this vehicle weight.",
      errDuplicate: "Vehicle is already parked in bay",
      errEstopActive: "Emergency Stop is active. Clear E-Stop before operating.",
      errBayMaint: "Bay is under maintenance and unavailable for retrieval.",
      errFirstTwo: "First two characters must be alphabets.",
      errThirdFourth: "The third and fourth characters must be digits.",
      errFifthSixth: "The fifth and sixth characters must be alphabets.",
      errLastFourDigits: "The last four characters must be digits.",
      errLastFourLen: "Registration number must contain exactly four digits at the end.",
      errExact10: "Registration number must contain exactly 10 characters (excluding spaces).",
      regValidOk: "Valid plate"
    },
    ta: {
      appTitle: "ஸ்டாக் பார்க்கிங்",
      appSubtitle: "செங்குத்து ஸ்டாக் பார்க்கிங் • மண்டலம் 1–4",
      estopShort: "நிறுத்து",
      systemStatus: "அமைப்பு நிலை",
      statusOperational: "செயல்பாட்டில்",
      statusStopped: "அவசர நிறுத்தம்",
      baysFree: "இடங்கள் காலி",
      simDisclaimer: "மாதிரி உருவகப்படுத்துதல்: எடை வரம்புகள் (1,000–2,500 கிலோ) சோதனை மதிப்புகள் மட்டுமே.",
      btnRegisterPark: "வாகனம் பதிவு & நிறுத்து",
      btnRetrieve: "விரைவு வாகனம் எடுப்பு",
      btnLiveStructure: "நேரடி பார்க்கிங் அமைப்பு →",
      regTitle: "வாகனப் பதிவு",
      regPlateLabel: "பதிவு எண்",
      regTypeLabel: "வாகன வகை",
      regWeightLabel: "எடை (கிலோ)",
      regOwnerLabel: "உரிமையாளர் பெயர்",
      regContactLabel: "தொலைபேசி எண்",
      livePreview: "ஒதுக்கீடு முன்னோட்டம்",
      enterWeightPrompt: "சரியான இடத்தைக் கணக்கிட வாகன எண் மற்றும் எடையை உள்ளிடவும்.",
      reviewAlloc: "ஸ்மார்ட் ஒதுக்கீட்டைப் பார்",
      allocTitle: "ஸ்மார்ட் ஒதுக்கீடு",
      confirmParkBtn: "உறுதி செய்து டிக்கெட் பெறு",
      viewStructureBtn: "நேரடி அமைப்பில் பார்",
      structureTitle: "நேரடி பார்க்கிங் அமைப்பு",
      entryGate: "நுழைவு →",
      exitGate: "→ வெளியே",
      errPhoneChars: "மொபைல் எண்ணில் 0–9 எண்கள் மட்டுமே இருக்க வேண்டும் (இடைவெளி/எழுத்து கூடாது).",
      errPhoneLen: "மொபைல் எண்ணில் சரியாக 10 இலக்கங்கள் இருக்க வேண்டும்.",
      phoneValidOk: "சரியான 10 இலக்க எண்",
      retrieveTitle: "வாகனம் எடுப்பு",
      lookupLabel: "வாகன எண் அல்லது டிக்கெட் ஐடி",
      requestRetrievalBtn: "விரைவு எடுப்பு கோரு",
      monitorTitle: "எடுப்பு கண்காணிப்பு",
      retrievalQueueTitle: "எடுப்பு வரிசை",
      proceedPayBtn: "கட்டணத்திற்குச் செல்",
      paymentTitle: "கட்டணச் சுருக்கம்",
      confirmPayBtn: "செலுத்தி வெளியேறு",
      adminTitle: "நிர்வாகப் பலகை",
      revenueLabel: "வருவாய்",
      tripsLabel: "முடிந்தவை",
      occLabel: "நிரம்பியது",
      settingsTitle: "அமைப்புகள் & அணுகல்தன்மை",
      attendantBtn: "உதவியாளரை அழை",
      attendantSent: "உதவியாளர் #4 அழைக்கப்பட்டார்.",
      language: "மொழி",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      spokenFeedback: "குரல் பதில்",
      quickGuide: "விரைவு வழிகாட்டி",
      navHome: "முகப்பு",
      navStructure: "அமைப்பு",
      navRetrieve: "எடு",
      navAdmin: "நிர்வாகம்",
      gotIt: "தொடங்கு",
      guide1: "மண்டலம் 1–4 (ஒவ்வொன்றிலும் 10 அடுக்குகள், மொத்தம் 40 அடுக்குகள்).",
      guide2: "ஸ்மார்ட் ஒதுக்கீடு குறைந்த பொருத்தமான எடை மண்டலத்தைத் தேர்ந்தெடுக்கும்.",
      guide3: "மற்ற வாகனங்களை நகர்த்தாமல் ஷட்டில் மூலம் விரைவு எடுப்பு.",
      guide4: "தமிழ், உயர் மாறுபாடு மற்றும் உதவிக்கு அமைப்புகள் (⚙) செல்லவும்.",
      errWeightRequired: "வாகன எடை 0 கிலோவை விட அதிகமாக இருக்க வேண்டும்.",
      errWeightInvalid: "சரியான நேர்மறை எடையை கிலோவில் உள்ளிடவும்.",
      errNoZoneFits: "இந்த எடைக்குப் பொருத்தமான காலி இடம் இல்லை.",
      errDuplicate: "இந்த வாகனம் ஏற்கனவே நிறுத்தப்பட்டுள்ளது:",
      errEstopActive: "அவசர நிறுத்தம் இயக்கத்தில் உள்ளது.",
      errBayMaint: "இந்த இடம் பராமரிப்பில் உள்ளது.",
      errFirstTwo: "முதல் இரண்டு எழுத்துக்கள் ஆங்கில எழுத்துக்களாக (A–Z) இருக்க வேண்டும்.",
      errThirdFourth: "மூன்றாவது மற்றும் நான்காவது எழுத்துக்கள் எண்களாக (0–9) இருக்க வேண்டும்.",
      errFifthSixth: "ஐந்தாவது மற்றும் ஆறாவது எழுத்துக்கள் ஆங்கில எழுத்துக்களாக (A–Z) இருக்க வேண்டும்.",
      errLastFourDigits: "கடைசி நான்கு எழுத்துக்கள் எண்களாக (0–9) இருக்க வேண்டும்.",
      errLastFourLen: "இறுதியில் சரியாக நான்கு எண்கள் இருக்க வேண்டும்.",
      errExact10: "இடைவெளி தவிர்த்து சரியாக 10 எழுத்துக்கள் இருக்க வேண்டும்.",
      regValidOk: "சரியான எண்"
    }
  };

  const MANUFACTURER_SPECS = window.MANUFACTURER_SPECS_DB || [];
  const SAFETY_MARGIN_KG = 100;

  const ZONES = [
    { id: "1", name: "Zone 1", maxKg: 1000, maxLengthMm: 4000, maxWidthMm: 1750, maxHeightMm: 1650 },
    { id: "2", name: "Zone 2", maxKg: 1500, maxLengthMm: 4600, maxWidthMm: 1850, maxHeightMm: 1750 },
    { id: "3", name: "Zone 3", maxKg: 2000, maxLengthMm: 4900, maxWidthMm: 1950, maxHeightMm: 1850 },
    { id: "4", name: "Zone 4", maxKg: 2500, maxLengthMm: 5300, maxWidthMm: 2100, maxHeightMm: 2050 }
  ];

  // 4 Zones × 10 Stacks = 40 Stacks (Z1-S1..Z1-S10, Z2-S1..Z2-S10, Z3-S1..Z3-S10, Z4-S1..Z4-S10)
  const bays = (() => {
    const list = [];
    ZONES.forEach((z, zIdx) => {
      for (let i = 1; i <= 10; i++) {
        const id = `Z${z.id}-S${i}`;
        const isMaint = i === 6;
        const isRes = i === 4 || (zIdx === 0 && i === 7);
        const isFullOcc = i === 3;
        const isUpperOcc = i === 2 || i === 5 || (i === 1 && (z.id === "1" || z.id === "3"));
        let vehicle = null;
        if (id === "Z1-S1") {
          vehicle = { reg: "TN 37 AB 1234", type: "Maruti Suzuki", weightKg: 1150, ticketId: "SP-101", entryTime: Date.now() - 80 * 60000 };
        } else if (id === "Z3-S1") {
          vehicle = { reg: "TN 38 CD 5678", type: "Mahindra", weightKg: 1850, ticketId: "SP-102", entryTime: Date.now() - 40 * 60000 };
        } else if (isFullOcc || isUpperOcc) {
          vehicle = { reg: `TN 37 Z${z.id} ${1100 + zIdx * 100 + i}`, type: "Hyundai", weightKg: Math.min(z.maxKg - 150, 1350), ticketId: `SP-${200 + zIdx * 10 + i}`, entryTime: Date.now() - 25 * 60000 };
        }

        const positions = isMaint
          ? [{ label: "Upper", state: "unavailable", plate: null }, { label: "Lower", state: "unavailable", plate: null }]
          : isRes
          ? [{ label: "Upper", state: "reserved", plate: null }, { label: "Lower", state: i === 7 ? "reserved" : "available", plate: null }]
          : isFullOcc
          ? [{ label: "Upper", state: "occupied", plate: vehicle.reg, vehicleType: vehicle.type }, { label: "Lower", state: "occupied", plate: vehicle.reg, vehicleType: vehicle.type }]
          : isUpperOcc
          ? [{ label: "Upper", state: "occupied", plate: vehicle.reg, vehicleType: vehicle.type }, { label: "Lower", state: "available", plate: null }]
          : [{ label: "Upper", state: "available", plate: null }, { label: "Lower", state: "available", plate: null }];

        list.push({
          id,
          zone: z.id,
          stackNum: i,
          maxKg: z.maxKg,
          retrievalSec: 4.0 + zIdx * 1.2 + i * 0.2,
          maintenance: isMaint,
          reserved: isRes && positions.every((p) => p.state !== "available"),
          vehicle,
          positions
        });
      }
    });
    return list;
  })();

  const state = {
    lang: "en",
    activeView: "Home",
    structureLevel: "zones", // "zones" (Level 1) | "zone" (Level 2)
    activeZone: "1",
    selectedStackId: "Z1-S1",
    selectedMfrId: null,
    vehicleSearchQuery: "",
    emergencyStop: false,
    spokenFeedback: false,
    draft: null,
    selectedBayForRetrieval: null,
    shuttleBusy: false,
    activeRetrieval: null,
    retrievalQueue: [],
    readyForPayment: null,
    revenue: 0,
    completedTrips: 0
  };

  const t = (k) => I18N[state.lang][k] || k;
  const app = document.getElementById("app");
  const notifyBanner = document.getElementById("notifyBanner");
  const notifyText = document.getElementById("notifyText");

  function speak(msg) {
    if (!state.spokenFeedback || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = state.lang === "ta" ? "ta-IN" : "en-IN";
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
  }

  function notify(msg, type = "info") {
    notifyText.textContent = msg;
    notifyBanner.classList.remove("hidden", "danger", "ok");
    if (type === "danger") notifyBanner.classList.add("danger");
    else if (type === "ok") notifyBanner.classList.add("ok");
    speak(msg);
  }

  function clearNotify() { notifyBanner.classList.add("hidden"); }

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

  function validateWeight(raw) {
    if (raw === "" || raw === null || raw === undefined) return { valid: false, errorKey: "errWeightRequired", kg: 0 };
    const kg = Number(raw);
    if (!Number.isFinite(kg) || kg <= 0) return { valid: false, errorKey: "errWeightInvalid", kg: 0 };
    return { valid: true, errorKey: null, kg };
  }

  function isValidPhoneNumber(phone) {
    return /^[0-9]{10}$/.test(phone);
  }

  function validatePhoneDetails(raw) {
    if (raw === "" || raw === null || raw === undefined) {
      return { valid: false, errorKey: "errPhoneLen" };
    }
    if (/[^0-9]/.test(raw)) {
      return { valid: false, errorKey: "errPhoneChars" };
    }
    if (!isValidPhoneNumber(raw)) {
      return { valid: false, errorKey: "errPhoneLen" };
    }
    return { valid: true, errorKey: null };
  }

  // WEIGHT-BASED INTELLIGENT ALLOCATION ALGORITHM
  // Rules:
  // 1. Never exceed zone maxKg (bay.maxKg >= weightKg)
  // 2. Skip occupied or maintenance bays
  // 3. Pick lowest-capacity suitable zone (avoid wasting high-capacity spaces)
  // 4. Within suitable bays, prioritize fastest independent retrieval time
  // Intelligent Automatic Allocation (Applies 100 kg safety margin, fewest retrieval movements, smallest suitable zone, fastest retrieval)
  function allocateOptimalBay(weightKg) {
    const effectiveLoadKg = weightKg + SAFETY_MARGIN_KG;
    const candidates = [];
    bays.forEach((b) => {
      if (b.maintenance || b.reserved || b.maxKg < effectiveLoadKg) return;
      const lower = b.positions.find((p) => p.label === "Lower");
      const lowerOcc = lower && lower.state === "occupied";
      b.positions.forEach((pos) => {
        if (pos.state !== "available") return;
        const movementsRequired = pos.label === "Lower" ? 0 : (lowerOcc ? 1 : 0);
        candidates.push({ bay: b, pos, movementsRequired });
      });
    });

    candidates.sort((a, b) => {
      if (a.movementsRequired !== b.movementsRequired) return a.movementsRequired - b.movementsRequired;
      if (a.bay.maxKg !== b.bay.maxKg) return a.bay.maxKg - b.bay.maxKg;
      return a.bay.retrievalSec - b.bay.retrievalSec;
    });

    if (candidates.length === 0) {
      return { eligible: false, bay: null, pos: null, reason: "No suitable parking space is currently available." };
    }
    const chosen = candidates[0];
    const zoneObj = ZONES.find((z) => z.id === chosen.bay.zone);
    return {
      eligible: true,
      bay: chosen.bay,
      pos: chosen.pos,
      zone: zoneObj,
      effectiveLoadKg,
      movementsRequired: chosen.movementsRequired,
      reason: `Auto-assigned ${zoneObj.name} • ${chosen.bay.id} (${chosen.pos.label}) — ${effectiveLoadKg.toLocaleString()} kg w/ margin, ${chosen.movementsRequired} move(s).`
    };
  }

  function renderVehicleModelList() {
    const listEl = document.getElementById("vehicleModelList");
    const barEl = document.getElementById("selectedVehicleBar");
    if (!listEl) return;

    const q = state.vehicleSearchQuery.trim().toLowerCase();
    const filtered = MANUFACTURER_SPECS.filter((item) => !q || item.manufacturer.toLowerCase().includes(q));

    if (filtered.length === 0) {
      listEl.innerHTML = `<span class="muted-text" style="padding:6px">No matching manufacturer. Select "Other".</span>`;
    } else {
      listEl.innerHTML = `<div class="vm-options-wrap">
        ${filtered.map((m) => `
          <button type="button" class="vm-option${state.selectedMfrId === m.id ? " active" : ""}" data-mfr-id="${m.id}" role="option" aria-selected="${state.selectedMfrId === m.id}">
            ${m.manufacturer}
          </button>
        `).join("")}
      </div>`;

      listEl.querySelectorAll(".vm-option").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.selectedMfrId = btn.dataset.mfrId;
          renderVehicleModelList();
          updateRegistrationPreview();
        });
      });
    }

    const sel = MANUFACTURER_SPECS.find((m) => m.id === state.selectedMfrId);
    if (sel) {
      barEl.classList.remove("hidden");
      barEl.innerHTML = `<span>Manufacturer: <strong>${sel.manufacturer}</strong></span><span>✓</span>`;
    } else {
      barEl.classList.add("hidden");
    }
  }

  function findVehicleLocation(queryCompact) {
    for (const b of bays) {
      for (const pos of b.positions) {
        if (pos.state === "occupied" && pos.plate && pos.plate.replace(/\s+/g, "") === queryCompact) {
          const lower = b.positions.find((p) => p.label === "Lower");
          const moves = pos.label === "Upper" && lower && lower.state === "occupied" ? 1 : 0;
          return { bay: b, pos, movementsRequired: moves };
        }
      }
    }
    return null;
  }

  function switchView(name) {
    state.activeView = name;
    ["Home", "Register", "Allocate", "Structure", "Retrieve", "Monitor", "Payment", "Settings"].forEach((v) => {
      const el = document.getElementById(`view${v}`);
      if (!el) return;
      el.classList.toggle("hidden", v !== name);
      el.classList.toggle("active", v === name);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const match = tab.dataset.nav === name;
      tab.classList.toggle("active", match);
      tab.setAttribute("aria-selected", String(match));
    });
    renderAll();
  }

  function updateRegistrationPreview() {
    const plateInput = document.getElementById("regPlateInput");
    const plateFb = document.getElementById("regPlateFeedback");
    const detectedCard = document.getElementById("detectedWeightCard");
    const otherGroup = document.getElementById("otherFieldsGroup");
    const otherWeightInput = document.getElementById("otherWeightInput");
    const otherWeightFb = document.getElementById("otherWeightFeedback");
    const previewBadge = document.getElementById("previewBadge");
    const previewBody = document.getElementById("previewBody");
    const confirmBtn = document.getElementById("confirmParkBtn");

    const pRes = validatePlate(plateInput.value);
    const spec = MANUFACTURER_SPECS.find((m) => m.id === state.selectedMfrId) || null;
    const isOther = Boolean(spec && spec.isOther);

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

    // Conditional UI: Scenario A (Listed Manufacturer) vs Scenario B (OTHER)
    let resolvedWeightKg = null;
    let resolvedLabel = "";

    if (!spec) {
      detectedCard.classList.add("hidden");
      otherGroup.classList.add("hidden");
    } else if (isOther) {
      detectedCard.classList.add("hidden");
      otherGroup.classList.remove("hidden");
      const wRes = validateWeight(otherWeightInput.value);
      otherWeightInput.classList.remove("is-valid", "is-invalid");
      otherWeightFb.classList.remove("valid", "error");
      if (otherWeightInput.value === "") {
        otherWeightFb.classList.add("hidden");
      } else if (wRes.valid) {
        otherWeightInput.classList.add("is-valid");
        otherWeightFb.classList.add("hidden");
      } else {
        otherWeightInput.classList.add("is-invalid");
        otherWeightFb.classList.remove("hidden");
        otherWeightFb.classList.add("error");
        otherWeightFb.textContent = `⚠ ${t(wRes.errorKey)}`;
      }
      if (wRes.valid) {
        resolvedWeightKg = wRes.kg;
        resolvedLabel = "Other";
      }
    } else {
      otherGroup.classList.add("hidden");
      detectedCard.classList.remove("hidden");
      resolvedWeightKg = spec.estimatedWeightKg;
      resolvedLabel = spec.manufacturer;
      detectedCard.innerHTML = `
        <div class="preview-head"><strong>${spec.manufacturer}</strong><span class="status-badge ok">Est. ${resolvedWeightKg.toLocaleString()} kg</span></div>
        <div>Estimated Reference Weight: <strong>${resolvedWeightKg.toLocaleString()} kg</strong> (Range: ${spec.weightRangeKg})</div>
        <div class="muted-text">Conservative manufacturer-level estimate (+${SAFETY_MARGIN_KG} kg safety margin)</div>
      `;
    }

    const dupLoc = pRes.valid ? findVehicleLocation(pRes.formatted.replace(/\s+/g, "")) : null;
    if (dupLoc) {
      previewBadge.textContent = "Duplicate";
      previewBadge.className = "status-badge bad";
      previewBody.innerHTML = `<span>${t("errDuplicate")} <strong>${dupLoc.bay.id} (${dupLoc.pos.label})</strong>.</span>`;
      confirmBtn.disabled = true;
      return;
    }

    if (!pRes.valid || !spec || resolvedWeightKg === null) {
      previewBadge.textContent = "—";
      previewBadge.className = "status-badge";
      previewBody.innerHTML = `<span class="muted-text">${isOther ? "Enter approximate vehicle weight in kg." : "Enter registration number and select manufacturer."}</span>`;
      confirmBtn.disabled = true;
      return;
    }

    const alloc = allocateOptimalBay(resolvedWeightKg);
    if (!alloc.eligible) {
      previewBadge.textContent = "Unavailable";
      previewBadge.className = "status-badge bad";
      previewBody.innerHTML = `<span>No suitable parking space is currently available.</span>`;
      confirmBtn.disabled = true;
      return;
    }

    previewBadge.textContent = "Ready";
    previewBadge.className = "status-badge ok";
    previewBody.innerHTML = `
      <div>Vehicle: <strong class="mono-text">${pRes.formatted}</strong> • ${resolvedLabel} (~${resolvedWeightKg.toLocaleString()} kg)</div>
      <div>Allocated Zone: <strong>${alloc.zone.name}</strong> • Stack: <strong>${alloc.bay.id} (${alloc.pos.label})</strong></div>
      <div class="muted-text">${alloc.reason}</div>
    `;
    state.draft = {
      reg: pRes.formatted,
      type: resolvedLabel,
      weightKg: resolvedWeightKg,
      alloc
    };
    confirmBtn.disabled = state.emergencyStop;
  }

  function confirmParking() {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    if (!state.draft) return;
    if (findVehicleLocation(state.draft.reg.replace(/\s+/g, ""))) {
      return notify(`${t("errDuplicate")} ${state.draft.reg}`, "danger");
    }
    const freshAlloc = allocateOptimalBay(state.draft.weightKg);
    if (!freshAlloc.eligible) {
      notify("No suitable parking space is currently available.", "danger");
      return;
    }

    const bay = freshAlloc.bay;
    const pos = freshAlloc.pos;
    const ticketId = `SP-${Math.floor(100 + Math.random() * 900)}`;
    const entryTime = Date.now();

    pos.state = "occupied";
    pos.plate = state.draft.reg;
    pos.vehicleType = state.draft.type;
    pos.weightKg = state.draft.weightKg;
    pos.entryTime = entryTime;
    pos.ticketId = ticketId;

    bay.vehicle = {
      reg: state.draft.reg,
      type: state.draft.type,
      weightKg: state.draft.weightKg,
      ticketId,
      entryTime
    };

    state.activeZone = freshAlloc.zone.id;
    state.selectedStackId = bay.id;

    const tkCard = document.getElementById("ticketOutputCard");
    tkCard.innerHTML = `
      <div class="ticket-banner"><strong class="mono-text">${ticketId}</strong><span class="pass-badge">ASSIGNED (SIMULATED)</span></div>
      <div class="ticket-body-rows">
        <div class="ticket-row"><span>Vehicle Registration</span><strong class="mono-text">${state.draft.reg}</strong></div>
        <div class="ticket-row"><span>Vehicle Model</span><strong>${state.draft.type}</strong></div>
        <div class="ticket-row"><span>Reference Weight</span><strong>${state.draft.weightKg.toLocaleString()} kg</strong></div>
        <div class="ticket-row"><span>Allocated Zone</span><strong>${freshAlloc.zone.name}</strong></div>
        <div class="ticket-row"><span>Allocated Stack</span><strong class="mono-text">${bay.id} (${pos.label})</strong></div>
        <div class="ticket-row"><span>Parking Status</span><strong>Assigned</strong></div>
      </div>
    `;
    tkCard.classList.remove("hidden");
    document.getElementById("confirmParkBtn").classList.add("hidden");
    document.getElementById("allocDoneBtn").classList.remove("hidden");
    notify(`Assigned ${state.draft.reg} (${state.draft.type}) to ${freshAlloc.zone.name} • ${bay.id}`, "ok");
    renderAll();
  }

  const CAR_ICON_SVG = `<svg width="20" height="12" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l2-5h14l2 5"/><rect x="2" y="9" width="20" height="3.5" rx="1"/><circle cx="6.5" cy="12.5" r="1.5" fill="currentColor"/><circle cx="17.5" cy="12.5" r="1.5" fill="currentColor"/></svg>`;
  const BAY_ICON_SVG = `<svg width="16" height="12" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2" aria-hidden="true"><rect x="3" y="2" width="18" height="10" rx="2"/></svg>`;
  const MAINT_ICON_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 8l8 8"/></svg>`;

  function getStackStatus(stack) {
    const states = stack.positions.map((p) => p.state);
    if (states.every((s) => s === "unavailable")) return "unavailable";
    if (states.some((s) => s === "available")) return "available";
    if (states.every((s) => s === "occupied")) return "occupied";
    if (states.some((s) => s === "reserved")) return "reserved";
    return "occupied";
  }

  function statusMeta(st) {
    if (st === "available") return { cls: "avail", label: "Available" };
    if (st === "occupied") return { cls: "occ", label: "Occupied" };
    if (st === "reserved") return { cls: "res", label: "Reserved" };
    return { cls: "unavail", label: "Unavailable" };
  }

  function renderStructure() {
    const level1 = document.getElementById("zoneSelectLevel");
    const level2 = document.getElementById("zoneDetailLevel");
    const isZoneLevel = state.structureLevel === "zone";
    level1.classList.toggle("hidden", isZoneLevel);
    level2.classList.toggle("hidden", !isZoneLevel);

    // LEVEL 1: Four Separate Zone Cards
    const cardsGrid = document.getElementById("zoneCardsGrid");
    cardsGrid.innerHTML = "";
    ZONES.forEach((z) => {
      const zStacks = bays.filter((b) => b.zone === z.id);
      const availStacks = zStacks.filter((s) => getStackStatus(s) === "available").length;
      const occStacks = zStacks.filter((s) => getStackStatus(s) === "occupied").length;
      const resStacks = zStacks.filter((s) => getStackStatus(s) === "reserved").length;

      const card = document.createElement("button");
      card.type = "button";
      card.className = "zone-select-card";
      card.dataset.zone = z.id;
      card.innerHTML = `
        <div class="zone-card-head">
          <span class="zone-card-title">ZONE ${z.id}</span>
          <span class="zone-card-cap">Total stacks: 10 • Max ${z.maxKg.toLocaleString()} kg</span>
        </div>
        <div class="pk-zone-stats">
          <span class="pk-stat-pill avail">Available: <strong>${availStacks}</strong></span>
          <span class="pk-stat-pill occ">Occupied: <strong>${occStacks}</strong></span>
          <span class="pk-stat-pill res">Reserved: <strong>${resStacks}</strong></span>
        </div>
      `;
      card.addEventListener("click", () => {
        state.activeZone = z.id;
        state.selectedStackId = `Z${z.id}-S1`;
        state.structureLevel = "zone";
        renderStructure();
      });
      cardsGrid.appendChild(card);
    });

    if (!isZoneLevel) return;

    // LEVEL 2: Selected Zone's 10 Vertical Stacks
    document.getElementById("zoneDetailHeading").textContent = `ZONE ${state.activeZone} – PARKING STRUCTURE`;
    const zoneStacks = bays.filter((b) => b.zone === state.activeZone);
    const grid = document.getElementById("structureZonesGrid");
    grid.className = "pk-stacks-grid vert";
    grid.innerHTML = "";

    zoneStacks.forEach((stack) => {
      const st = getStackStatus(stack);
      const meta = statusMeta(st);
      const availCnt = stack.positions.filter((p) => p.state === "available").length;
      const occCnt = stack.positions.filter((p) => p.state === "occupied").length;

      const card = document.createElement("button");
      card.type = "button";
      card.className = `pk-stack-card${state.selectedStackId === stack.id ? " selected" : ""}`;
      card.dataset.stackId = stack.id;
      card.setAttribute("aria-label", `Stack ${stack.stackNum}, ${stack.id}, ${meta.label}`);

      const posHtml = stack.positions
        .map((pos) => {
          const pm = statusMeta(pos.state);
          const icon = pos.state === "available" ? BAY_ICON_SVG : pos.state === "unavailable" ? MAINT_ICON_SVG : CAR_ICON_SVG;
          const info = pos.state === "occupied" && pos.plate
            ? `<span>${pos.label} · ${pos.plate}</span><span>${pos.vehicleType || "Vehicle"}</span>`
            : `<span>${pos.label} · ${pm.label}</span>`;
          return `<div class="pk-pos ${pm.cls}">${icon}${info}</div>`;
        })
        .join("");

      card.innerHTML = `
        <div class="pk-stack-head">
          <span class="pk-stack-id">Stack ${stack.stackNum}</span>
          <span class="pk-orient-tag">${stack.id}</span>
        </div>
        <div class="pk-positions vert">${posHtml}</div>
        <div class="pk-stack-foot">
          <span>${availCnt} Avail · ${occCnt} Occ</span>
          <span class="pk-status-badge ${meta.cls}">${meta.label}</span>
        </div>
      `;
      card.addEventListener("click", () => {
        state.selectedStackId = stack.id;
        renderStructure();
      });
      grid.appendChild(card);
    });

    const selStack = zoneStacks.find((s) => s.id === state.selectedStackId) || zoneStacks[0];
    if (selStack) {
      const sm = statusMeta(getStackStatus(selStack));
      const detBadge = document.getElementById("detStackStatus");
      detBadge.textContent = sm.label;
      detBadge.className = `pk-status-badge ${sm.cls}`;

      const availCnt = selStack.positions.filter((p) => p.state === "available").length;
      const occPos = selStack.positions.filter((p) => p.state === "occupied");
      const resCnt = selStack.positions.filter((p) => p.state === "reserved").length;
      const vehInfo = occPos.length
        ? occPos.map((p) => `${p.label}: ${p.plate} (${p.vehicleType || "Vehicle"})`).join(", ")
        : "None";

      document.getElementById("stackDetailBody").innerHTML = `
        <div class="pk-det-item"><span class="eyebrow">Zone</span><strong>${selStack.zone}</strong></div>
        <div class="pk-det-item"><span class="eyebrow">Stack</span><strong>${selStack.stackNum}</strong></div>
        <div class="pk-det-item"><span class="eyebrow">Stack ID</span><strong>${selStack.id}</strong></div>
        <div class="pk-det-item"><span class="eyebrow">Total Positions</span><strong>${selStack.positions.length}</strong></div>
        <div class="pk-det-item"><span class="eyebrow">Available</span><strong>${availCnt}</strong></div>
        <div class="pk-det-item"><span class="eyebrow">Occupied / Reserved</span><strong>${occPos.length} / ${resCnt}</strong></div>
        <div class="pk-det-item" style="grid-column: 1 / -1;"><span class="eyebrow">Current Vehicle Info</span><strong>${vehInfo}</strong></div>
      `;
    }
  }

  function renderRetrieveView() {
    const chips = document.getElementById("parkedQuickChips");
    const parked = [];
    bays.forEach((b) => {
      b.positions.forEach((p) => {
        if (p.state === "occupied" && p.plate) {
          parked.push({ bayId: b.id, reg: p.plate, type: p.vehicleType || "Vehicle" });
        }
      });
    });
    chips.innerHTML = parked.slice(0, 6)
      .map((item) => `<button type="button" class="quick-chip" data-reg="${item.reg}">${item.bayId} • ${item.reg}</button>`)
      .join("");
    chips.querySelectorAll(".quick-chip").forEach((c) => {
      c.addEventListener("click", () => {
        document.getElementById("lookupInput").value = c.dataset.reg;
        lookupVehicle();
      });
    });
  }

  function lookupVehicle() {
    const q = document.getElementById("lookupInput").value.toUpperCase().replace(/\s+/g, "");
    const loc = q ? findVehicleLocation(q) : null;
    const card = document.getElementById("retrieveInfoCard");
    const btn = document.getElementById("requestRetrieveBtn");
    if (!loc) {
      card.classList.add("hidden");
      btn.disabled = true;
      state.selectedBayForRetrieval = null;
      return;
    }
    const { bay, pos, movementsRequired } = loc;
    const estSec = bay.retrievalSec + movementsRequired * 2.5 + state.retrievalQueue.length * 4.0;
    state.selectedBayForRetrieval = { bayId: bay.id, reg: pos.plate, posLabel: pos.label, estSec, movementsRequired };
    card.classList.remove("hidden");
    card.innerHTML = `
      <div class="preview-head"><strong class="mono-text">${pos.plate}</strong><span class="status-badge ok">Zone ${bay.zone} • ${bay.id}</span></div>
      <div>Position: <strong>${pos.label}</strong> • Status: <strong>Parked (Simulated)</strong></div>
      <div>Estimated Retrieval Time: <strong>${estSec.toFixed(1)}s</strong> (${movementsRequired} movement(s) required)</div>
    `;
    btn.disabled = state.emergencyStop || bay.maintenance;
    if (bay.maintenance) notify(t("errBayMaint"), "danger");
  }

  // INTELLIGENT SINGLE-SHUTTLE RETRIEVAL QUEUE
  function requestRetrieval(sel) {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    const bayId = typeof sel === "string" ? sel : sel.bayId;
    const bay = bays.find((b) => b.id === bayId);
    if (!bay) return;
    if (bay.maintenance) return notify(t("errBayMaint"), "danger");
    const reg = typeof sel === "object" && sel.reg ? sel.reg : (bay.vehicle ? bay.vehicle.reg : "");
    const durationSec = typeof sel === "object" && sel.estSec ? sel.estSec : bay.retrievalSec;

    const alreadyQueued =
      (state.activeRetrieval && state.activeRetrieval.reg === reg) ||
      state.retrievalQueue.some((q) => q.reg === reg);
    if (alreadyQueued) {
      switchView("Monitor");
      return;
    }

    state.retrievalQueue.push({
      bayId: bay.id,
      reg,
      durationSec,
      progress: 0,
      stage: "Retrieval requested (Simulated)"
    });
    switchView("Monitor");
    processRetrievalQueue();
  }

  function processRetrievalQueue() {
    if (state.shuttleBusy || state.emergencyStop || state.retrievalQueue.length === 0) {
      renderMonitor();
      return;
    }
    const job = state.retrievalQueue.shift();
    state.shuttleBusy = true;
    state.activeRetrieval = { ...job, stage: "Shuttle moving to bay", progress: 25 };
    renderAll();

    const stepMs = app.classList.contains("reduced-motion") ? 80 : Math.round((job.durationSec * 1000) / 3);
    setTimeout(() => {
      if (state.emergencyStop || !state.activeRetrieval || state.activeRetrieval.bayId !== job.bayId) return;
      state.activeRetrieval.stage = "Transferring vehicle to Exit Gate";
      state.activeRetrieval.progress = 70;
      renderAll();

      setTimeout(() => {
        if (state.emergencyStop || !state.activeRetrieval || state.activeRetrieval.bayId !== job.bayId) return;
        state.activeRetrieval.stage = "Vehicle Ready at Exit Gate";
        state.activeRetrieval.progress = 100;
        const bay = bays.find((b) => b.id === job.bayId);
        state.readyForPayment = { bayId: job.bayId, vehicle: bay.vehicle };
        state.shuttleBusy = false;
        notify(`Vehicle ${job.reg} from ${job.bayId} is ready at Exit Gate!`, "ok");
        renderAll();
        if (state.retrievalQueue.length > 0) {
          setTimeout(() => processRetrievalQueue(), 400);
        }
      }, stepMs);
    }, stepMs);
  }

  function renderMonitor() {
    const card = document.getElementById("activeRetrievalCard");
    const payBtn = document.getElementById("goPaymentBtn");
    if (state.activeRetrieval) {
      card.innerHTML = `
        <div class="preview-head"><strong class="mono-text">${state.activeRetrieval.reg} (${state.activeRetrieval.bayId})</strong><span>${state.activeRetrieval.progress}%</span></div>
        <div>${state.activeRetrieval.stage}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${state.activeRetrieval.progress}%"></div></div>
      `;
    } else {
      card.innerHTML = `<span class="muted-text">No active shuttle operation.</span>`;
    }
    payBtn.classList.toggle("hidden", !state.readyForPayment);

    const qList = document.getElementById("retrievalQueueList");
    if (state.retrievalQueue.length === 0) {
      qList.innerHTML = `<span class="muted-text">Queue empty</span>`;
    } else {
      qList.innerHTML = state.retrievalQueue
        .map((q, i) => `<div class="queue-item"><span>#${i + 1} • ${q.bayId} (${q.reg})</span><span>${q.durationSec.toFixed(1)}s</span></div>`)
        .join("");
    }
  }

  function renderPaymentView() {
    const card = document.getElementById("paymentCard");
    if (!state.readyForPayment) {
      card.innerHTML = `<div class="ticket-body-rows"><span class="muted-text">No vehicle awaiting payment.</span></div>`;
      return;
    }
    const { bayId, vehicle } = state.readyForPayment;
    const hrs = Math.max(1, Math.ceil((Date.now() - vehicle.entryTime) / 3600000));
    const fee = hrs * RATE_PER_HOUR;
    card.dataset.fee = String(fee);
    card.innerHTML = `
      <div class="ticket-banner"><strong class="mono-text">${vehicle.ticketId}</strong><span class="pass-badge">READY</span></div>
      <div class="ticket-body-rows">
        <div class="ticket-row"><span>Vehicle</span><strong class="mono-text">${vehicle.reg}</strong></div>
        <div class="ticket-row"><span>Bay</span><strong class="mono-text">${bayId}</strong></div>
        <div class="ticket-row"><span>Started Hours</span><strong>${hrs} hr(s)</strong></div>
        <div class="ticket-row"><span>Rate</span><strong>₹${RATE_PER_HOUR} / started hr</strong></div>
        <div class="ticket-row"><span>Total Fee</span><strong>₹${fee}</strong></div>
      </div>
    `;
  }

  function renderAll() {
    const free = bays.filter((b) => !b.vehicle && !b.maintenance && !b.reserved).length;
    document.getElementById("homeFreeCount").textContent = String(free);
    const pill = document.getElementById("homeSysPill");
    const sysTxt = document.getElementById("homeSysText");
    pill.classList.toggle("stopped", state.emergencyStop);
    sysTxt.textContent = state.emergencyStop ? t("statusStopped") : t("statusOperational");

    document.getElementById("homeZoneStrip").innerHTML = ZONES.map((z) => {
      const zFree = bays.filter((b) => b.zone === z.id && !b.vehicle && !b.maintenance && !b.reserved).length;
      return `<div class="zone-mini"><strong>${z.name} • ${z.maxKg.toLocaleString()} kg</strong><span>${zFree}/10 Free</span></div>`;
    }).join("");

    renderStructure();
    renderRetrieveView();
    renderMonitor();
    renderPaymentView();
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
    });
    document.getElementById("langEnBtn").classList.toggle("active", state.lang === "en");
    document.getElementById("langTaBtn").classList.toggle("active", state.lang === "ta");
    document.documentElement.lang = state.lang;
    updateRegistrationPreview();
    renderAll();
  }

  // Wire events
  document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => {
    if (b.dataset.nav === "Structure") state.structureLevel = "zones";
    switchView(b.dataset.nav);
  }));
  document.querySelectorAll("[data-back]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.back)));
  document.getElementById("topSettingsBtn").addEventListener("click", () => switchView("Settings"));
  document.getElementById("goRegisterBtn").addEventListener("click", () => {
    document.getElementById("ticketOutputCard").classList.add("hidden");
    document.getElementById("confirmParkBtn").classList.remove("hidden");
    document.getElementById("allocDoneBtn").classList.add("hidden");
    switchView("Register");
  });
  document.getElementById("goRetrieveBtn").addEventListener("click", () => switchView("Retrieve"));
  document.getElementById("goStructureBtn").addEventListener("click", () => {
    state.structureLevel = "zones";
    switchView("Structure");
  });

  const regPlateInput = document.getElementById("regPlateInput");
  regPlateInput.addEventListener("input", () => {
    const pos = regPlateInput.selectionStart;
    regPlateInput.value = regPlateInput.value.toUpperCase();
    if (typeof pos === "number") regPlateInput.setSelectionRange(pos, pos);
    updateRegistrationPreview();
  });
  document.getElementById("vehicleSearchInput").addEventListener("input", (e) => {
    state.vehicleSearchQuery = e.target.value;
    renderVehicleModelList();
  });
  document.getElementById("otherWeightInput").addEventListener("input", updateRegistrationPreview);
  document.getElementById("confirmParkBtn").addEventListener("click", confirmParking);
  document.getElementById("allocDoneBtn").addEventListener("click", () => {
    state.structureLevel = "zone";
    switchView("Structure");
  });

  document.getElementById("lookupInput").addEventListener("input", lookupVehicle);
  document.getElementById("requestRetrieveBtn").addEventListener("click", () => {
    if (state.selectedBayForRetrieval) requestRetrieval(state.selectedBayForRetrieval);
  });
  document.getElementById("goPaymentBtn").addEventListener("click", () => switchView("Payment"));
  document.getElementById("confirmPayBtn").addEventListener("click", () => {
    if (!state.readyForPayment) return;
    const fee = Number(document.getElementById("paymentCard").dataset.fee || RATE_PER_HOUR);
    const bay = bays.find((b) => b.id === state.readyForPayment.bayId);
    const reg = state.readyForPayment.vehicle.reg;
    if (bay) {
      bay.vehicle = null;
      bay.positions.forEach((p) => { if (p.state === "occupied" && p.plate === reg) { p.state = "available"; p.plate = null; } });
    }
    state.revenue += fee;
    state.completedTrips += 1;
    if (state.activeRetrieval && state.activeRetrieval.bayId === state.readyForPayment.bayId) {
      state.activeRetrieval = null;
    }
    state.readyForPayment = null;
    notify(`Payment of ₹${fee} confirmed for ${reg}. Exit complete.`, "ok");
    switchView("Home");
  });

  document.getElementById("topEstopBtn").addEventListener("click", (e) => {
    state.emergencyStop = !state.emergencyStop;
    e.currentTarget.setAttribute("aria-pressed", String(state.emergencyStop));
    if (state.emergencyStop) notify(t("errEstopActive"), "danger");
    else clearNotify();
    updateRegistrationPreview();
    renderAll();
  });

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
  document.getElementById("motionToggle").addEventListener("change", (e) => app.classList.toggle("reduced-motion", e.target.checked));
  document.getElementById("speechToggle").addEventListener("change", (e) => { state.spokenFeedback = e.target.checked; });

  document.getElementById("openGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.remove("hidden"));
  document.getElementById("closeGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.add("hidden"));
  document.getElementById("dismissGuideBtn").addEventListener("click", () => {
    localStorage.setItem("stack_parking_v2_guide", "1");
    document.getElementById("guideModal").classList.add("hidden");
  });

  document.getElementById("backToZonesBtn").addEventListener("click", () => {
    state.structureLevel = "zones";
    renderStructure();
  });
  // Expose helper for automated queue & allocation verification
  window.__stackParkingDebug = { bays, state, MANUFACTURER_SPECS, allocateOptimalBay, requestRetrieval };

  renderVehicleModelList();
  applyI18n();
  if (!localStorage.getItem("stack_parking_v2_guide")) {
    document.getElementById("guideModal").classList.remove("hidden");
  }
})();
