(() => {
  const RATE_PER_HOUR = 40;
  const STRICT_REG_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

  const I18N = {
    en: {
      appTitle: "StackParking",
      appSubtitle: "Horizontal Shuttle • Zones A–D",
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
      guide1: "Horizontal Independent Bays across Zones A–D (1,000 to 2,500 kg simulated limits).",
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
      appSubtitle: "கிடைமட்ட ஷட்டில் • மண்டலம் A–D",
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
      guide1: "மண்டலம் A–D (1,000–2,500 கிலோ) தனித்தனி கிடைமட்ட இடங்கள்.",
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

  const ZONES = [
    { id: "A", name: "Zone A", maxKg: 1000 },
    { id: "B", name: "Zone B", maxKg: 1500 },
    { id: "C", name: "Zone C", maxKg: 2000 },
    { id: "D", name: "Zone D", maxKg: 2500 }
  ];

  // Horizontal independent bays with configured shuttle retrieval durations (seconds)
  const bays = [
    { id: "A1", zone: "A", maxKg: 1000, retrievalSec: 4.0, maintenance: false, vehicle: { reg: "TN 37 AB 1234", type: "Hatchback", weightKg: 820, owner: "Arun K", contact: "9876501122", ticketId: "SP-101", entryTime: Date.now() - 80 * 60000 } },
    { id: "A2", zone: "A", maxKg: 1000, retrievalSec: 4.5, maintenance: false, vehicle: null },
    { id: "B1", zone: "B", maxKg: 1500, retrievalSec: 5.5, maintenance: false, vehicle: null },
    { id: "B2", zone: "B", maxKg: 1500, retrievalSec: 6.0, maintenance: false, vehicle: null },
    { id: "C1", zone: "C", maxKg: 2000, retrievalSec: 7.0, maintenance: false, vehicle: { reg: "TN 38 CD 5678", type: "SUV", weightKg: 1850, owner: "Priya S", contact: "9876503344", ticketId: "SP-102", entryTime: Date.now() - 40 * 60000 } },
    { id: "C2", zone: "C", maxKg: 2000, retrievalSec: 7.5, maintenance: false, vehicle: null },
    { id: "D1", zone: "D", maxKg: 2500, retrievalSec: 8.5, maintenance: false, vehicle: null },
    { id: "D2", zone: "D", maxKg: 2500, retrievalSec: 9.0, maintenance: false, vehicle: null }
  ];

  const state = {
    lang: "en",
    activeView: "Home",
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
  function allocateOptimalBay(weightKg) {
    const eligible = bays
      .filter((b) => !b.vehicle && !b.maintenance && b.maxKg >= weightKg)
      .sort((a, b) => (a.maxKg !== b.maxKg ? a.maxKg - b.maxKg : a.retrievalSec - b.retrievalSec));

    if (eligible.length === 0) {
      return { eligible: false, bay: null, reason: t("errNoZoneFits") };
    }
    const chosen = eligible[0];
    const zoneObj = ZONES.find((z) => z.id === chosen.zone);
    return {
      eligible: true,
      bay: chosen,
      zone: zoneObj,
      reason: `Lowest suitable capacity (${chosen.maxKg.toLocaleString()} kg) for ${weightKg.toLocaleString()} kg vehicle with fastest independent retrieval (${chosen.retrievalSec.toFixed(1)}s).`
    };
  }

  function switchView(name) {
    state.activeView = name;
    ["Home", "Register", "Allocate", "Structure", "Retrieve", "Monitor", "Payment", "Admin", "Settings"].forEach((v) => {
      const el = document.getElementById(`view${v}`);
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
    const weightInput = document.getElementById("regWeightInput");
    const contactInput = document.getElementById("regContactInput");
    const plateFb = document.getElementById("regPlateFeedback");
    const weightFb = document.getElementById("regWeightFeedback");
    const contactFb = document.getElementById("regContactFeedback");
    const previewBadge = document.getElementById("previewBadge");
    const previewBody = document.getElementById("previewBody");
    const toAllocBtn = document.getElementById("toAllocateBtn");

    const pRes = validatePlate(plateInput.value);
    const wRes = validateWeight(weightInput.value);
    const phRes = validatePhoneDetails(contactInput.value);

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

    weightInput.classList.remove("is-valid", "is-invalid");
    weightFb.classList.remove("valid", "error");
    if (weightInput.value === "") {
      weightFb.classList.add("hidden");
    } else if (wRes.valid) {
      weightInput.classList.add("is-valid");
      weightFb.classList.add("hidden");
    } else {
      weightInput.classList.add("is-invalid");
      weightFb.classList.remove("hidden");
      weightFb.classList.add("error");
      weightFb.textContent = `⚠ ${t(wRes.errorKey)}`;
    }

    contactInput.classList.remove("is-valid", "is-invalid");
    contactFb.classList.remove("valid", "error");
    if (contactInput.value === "") {
      contactFb.classList.add("hidden");
    } else if (phRes.valid) {
      contactInput.classList.add("is-valid");
      contactFb.classList.remove("hidden");
      contactFb.classList.add("valid");
      contactFb.textContent = `✓ ${t("phoneValidOk")}`;
    } else {
      contactInput.classList.add("is-invalid");
      contactFb.classList.remove("hidden");
      contactFb.classList.add("error");
      contactFb.textContent = `⚠ ${t(phRes.errorKey)}`;
    }

    const dupBay = pRes.valid ? bays.find((b) => b.vehicle && b.vehicle.reg === pRes.formatted) : null;
    if (dupBay) {
      previewBadge.textContent = "Duplicate";
      previewBadge.className = "status-badge bad";
      previewBody.innerHTML = `<span>${t("errDuplicate")} <strong>${dupBay.id}</strong>.</span>`;
      toAllocBtn.disabled = true;
      return;
    }

    if (!pRes.valid || !wRes.valid) {
      previewBadge.textContent = "—";
      previewBadge.className = "status-badge";
      previewBody.innerHTML = `<span class="muted-text">${t("enterWeightPrompt")}</span>`;
      toAllocBtn.disabled = true;
      return;
    }

    const alloc = allocateOptimalBay(wRes.kg);
    if (!alloc.eligible) {
      previewBadge.textContent = "Rejected";
      previewBadge.className = "status-badge bad";
      previewBody.innerHTML = `<strong>Vehicle weight: ${wRes.kg.toLocaleString()} kg</strong><span>${alloc.reason}</span>`;
      toAllocBtn.disabled = true;
      return;
    }

    previewBadge.textContent = "Eligible";
    previewBadge.className = "status-badge ok";
    previewBody.innerHTML = `
      <div>Vehicle weight: <strong>${wRes.kg.toLocaleString()} kg</strong></div>
      <div>Recommended: <strong>${alloc.zone.name} (Bay ${alloc.bay.id})</strong> • Capacity: <strong>${alloc.bay.maxKg.toLocaleString()} kg</strong></div>
      <div class="muted-text">${alloc.reason}</div>
    `;
    state.draft = {
      reg: pRes.formatted,
      type: document.getElementById("regTypeSelect").value,
      weightKg: wRes.kg,
      owner: document.getElementById("regOwnerInput").value.trim() || "Guest Driver",
      contact: contactInput.value,
      alloc
    };
    toAllocBtn.disabled = state.emergencyStop || !phRes.valid;
  }

  function renderAllocateView() {
    if (!state.draft) return;
    const { reg, type, weightKg, owner, alloc } = state.draft;
    const decisionCard = document.getElementById("allocDecisionCard");
    decisionCard.innerHTML = `
      <div class="preview-head">
        <strong class="mono-text">${reg} (${type})</strong>
        <span class="status-badge ok">${alloc.zone.name} • ${alloc.bay.id}</span>
      </div>
      <div>Owner: <strong>${owner}</strong> • Registered Weight: <strong>${weightKg.toLocaleString()} kg</strong></div>
      <div class="muted-text">${alloc.reason}</div>
    `;

    const compareList = document.getElementById("zoneCompareList");
    compareList.innerHTML = ZONES.map((z) => {
      const freeInZone = bays.filter((b) => b.zone === z.id && !b.vehicle && !b.maintenance).length;
      const fits = z.maxKg >= weightKg;
      const isChosen = z.id === alloc.zone.id;
      const status = !fits ? "Over Capacity" : freeInZone === 0 ? "Full" : isChosen ? "Selected (Optimal)" : `${freeInZone} Free (Higher Cap)`;
      return `<div class="compare-row ${isChosen ? "chosen" : ""}">
        <span><strong>${z.name}</strong> (Max ${z.maxKg.toLocaleString()} kg)</span>
        <span>${status}</span>
      </div>`;
    }).join("");
  }

  function confirmAllocation() {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    if (!state.draft || !isValidPhoneNumber(state.draft.contact)) {
      return notify(t("errPhoneLen"), "danger");
    }
    const freshAlloc = allocateOptimalBay(state.draft.weightKg);
    if (!freshAlloc.eligible) return notify(freshAlloc.reason, "danger");

    const bay = freshAlloc.bay;
    const ticketId = `SP-${Math.floor(100 + Math.random() * 900)}`;
    bay.vehicle = {
      reg: state.draft.reg,
      type: state.draft.type,
      weightKg: state.draft.weightKg,
      owner: state.draft.owner,
      contact: state.draft.contact,
      ticketId,
      entryTime: Date.now()
    };

    const tkCard = document.getElementById("ticketOutputCard");
    const dt = new Date(bay.vehicle.entryTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    tkCard.innerHTML = `
      <div class="ticket-banner"><strong class="mono-text">${ticketId}</strong><span class="pass-badge">ACTIVE PASS</span></div>
      <div class="ticket-body-rows">
        <div class="ticket-row"><span>Vehicle</span><strong class="mono-text">${bay.vehicle.reg}</strong></div>
        <div class="ticket-row"><span>Type / Weight</span><strong>${bay.vehicle.type} • ${bay.vehicle.weightKg.toLocaleString()} kg</strong></div>
        <div class="ticket-row"><span>Assigned Bay</span><strong class="mono-text">${bay.id} (Max ${bay.maxKg.toLocaleString()} kg)</strong></div>
        <div class="ticket-row"><span>Est. Retrieval</span><strong>${bay.retrievalSec.toFixed(1)}s</strong></div>
        <div class="ticket-row"><span>Entry Time</span><strong>${dt}</strong></div>
      </div>
    `;
    tkCard.classList.remove("hidden");
    document.getElementById("confirmAllocBtn").classList.add("hidden");
    document.getElementById("allocDoneBtn").classList.remove("hidden");
    notify(`Allocated ${bay.vehicle.reg} (${bay.vehicle.weightKg} kg) to ${bay.id}`, "ok");
    renderAll();
  }

  const TOP_DOWN_CAR_SVG = `<svg width="36" height="58" viewBox="0 0 36 58" fill="none" aria-hidden="true">
    <rect x="4" y="4" width="28" height="50" rx="8" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="2"/>
    <rect x="8" y="13" width="20" height="12" rx="3" fill="currentColor" fill-opacity="0.45"/>
    <rect x="8" y="34" width="20" height="9" rx="2" fill="currentColor" fill-opacity="0.35"/>
    <rect x="7" y="5" width="6" height="3" rx="1" fill="currentColor"/>
    <rect x="23" y="5" width="6" height="3" rx="1" fill="currentColor"/>
  </svg>`;

  function renderStructure() {
    const grid = document.getElementById("structureZonesGrid");
    grid.innerHTML = ZONES.map((z) => {
      const zBays = bays.filter((b) => b.zone === z.id);
      return `
        <div class="zone-block">
          <div class="zone-block-head">
            <span>${z.name}</span>
            <span class="mono-text">Max ${z.maxKg.toLocaleString()} kg</span>
          </div>
          <div class="bays-pair">
            ${zBays.map((b) => {
              const isRetr = state.activeRetrieval && state.activeRetrieval.bayId === b.id;
              const cls = b.maintenance ? "maint" : b.vehicle ? "occ" : "free";
              return `<div class="bay-cell ${cls} ${isRetr ? "retrieving" : ""}">
                <strong class="mono-text">${b.id} • ${b.retrievalSec.toFixed(1)}s</strong>
                ${
                  b.maintenance
                    ? `<span class="vacant-slot-mark">🔧 MAINT</span><span>Max ${b.maxKg.toLocaleString()} kg</span>`
                    : b.vehicle
                    ? `<div class="car-svg-wrap" title="${b.vehicle.reg}">${TOP_DOWN_CAR_SVG}</div>
                       <span class="mono-text"><strong>${b.vehicle.reg}</strong></span>
                       <span>${b.vehicle.weightKg.toLocaleString()} / ${b.maxKg.toLocaleString()} kg</span>`
                    : `<span class="vacant-slot-mark">VACANT</span><span>Max ${b.maxKg.toLocaleString()} kg</span>`
                }
              </div>`;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");

    const shuttleBadge = document.getElementById("shuttleStatusBadge");
    const shuttleUnit = document.getElementById("shuttleUnit");
    if (state.activeRetrieval) {
      shuttleBadge.textContent = `Shuttle: ${state.activeRetrieval.bayId}`;
      const idx = bays.findIndex((b) => b.id === state.activeRetrieval.bayId);
      shuttleUnit.style.left = `${Math.min(72, 6 + idx * 9)}%`;
    } else {
      shuttleBadge.textContent = state.emergencyStop ? "Shuttle: E-STOP" : "Shuttle: Idle";
      shuttleUnit.style.left = "4px";
    }
  }

  function renderRetrieveView() {
    const chips = document.getElementById("parkedQuickChips");
    const parked = bays.filter((b) => b.vehicle);
    chips.innerHTML = parked
      .map((b) => `<button type="button" class="quick-chip" data-reg="${b.vehicle.reg}">${b.id} • ${b.vehicle.reg} (${b.vehicle.ticketId})</button>`)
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
    const bay = bays.find(
      (b) => b.vehicle && (b.vehicle.reg.replace(/\s+/g, "") === q || b.vehicle.ticketId.replace(/\s+/g, "") === q)
    );
    const card = document.getElementById("retrieveInfoCard");
    const btn = document.getElementById("requestRetrieveBtn");
    if (!bay) {
      card.classList.add("hidden");
      btn.disabled = true;
      state.selectedBayForRetrieval = null;
      return;
    }
    state.selectedBayForRetrieval = bay.id;
    card.classList.remove("hidden");
    card.innerHTML = `
      <div class="preview-head"><strong class="mono-text">${bay.vehicle.reg}</strong><span class="status-badge ok">${bay.id}</span></div>
      <div>Ticket: <strong class="mono-text">${bay.vehicle.ticketId}</strong> • Weight: <strong>${bay.vehicle.weightKg.toLocaleString()} kg</strong></div>
      <div>Est. Retrieval Time: <strong>${bay.retrievalSec.toFixed(1)}s</strong> (Independent bay, 0 cars moved)</div>
    `;
    btn.disabled = state.emergencyStop || bay.maintenance;
    if (bay.maintenance) notify(t("errBayMaint"), "danger");
  }

  // INTELLIGENT SINGLE-SHUTTLE RETRIEVAL QUEUE
  function requestRetrieval(bayId) {
    if (state.emergencyStop) return notify(t("errEstopActive"), "danger");
    const bay = bays.find((b) => b.id === bayId);
    if (!bay || !bay.vehicle) return;
    if (bay.maintenance) return notify(t("errBayMaint"), "danger");

    const alreadyQueued =
      (state.activeRetrieval && state.activeRetrieval.bayId === bayId) ||
      state.retrievalQueue.some((q) => q.bayId === bayId);
    if (alreadyQueued) {
      switchView("Monitor");
      return;
    }

    state.retrievalQueue.push({
      bayId: bay.id,
      reg: bay.vehicle.reg,
      ticketId: bay.vehicle.ticketId,
      durationSec: bay.retrievalSec,
      progress: 0,
      stage: "Queued"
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

  function renderAdmin() {
    const occ = bays.filter((b) => b.vehicle).length;
    document.getElementById("adminRevenue").textContent = `₹${state.revenue}`;
    document.getElementById("adminTrips").textContent = String(state.completedTrips);
    document.getElementById("adminOcc").textContent = `${occ}/${bays.length}`;
    const list = document.getElementById("adminBaysList");
    list.innerHTML = bays
      .map(
        (b) => `<div class="admin-bay-row">
        <div>
          <strong class="mono-text">${b.id}</strong> (${b.maxKg}kg) — ${b.maintenance ? "Maint." : b.vehicle ? `${b.vehicle.reg} (${b.vehicle.weightKg}kg)` : "Free"}
        </div>
        <div class="mini-actions">
          <button type="button" class="mini-btn" data-maint="${b.id}">${b.maintenance ? "Enable" : "Maint."}</button>
          ${b.vehicle ? `<button type="button" class="mini-btn" data-clear="${b.id}">Clear</button>` : ""}
        </div>
      </div>`
      )
      .join("");

    list.querySelectorAll("[data-maint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = bays.find((x) => x.id === btn.dataset.maint);
        b.maintenance = !b.maintenance;
        renderAll();
      });
    });
    list.querySelectorAll("[data-clear]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = bays.find((x) => x.id === btn.dataset.clear);
        b.vehicle = null;
        renderAll();
      });
    });
  }

  function renderAll() {
    const free = bays.filter((b) => !b.vehicle && !b.maintenance).length;
    document.getElementById("homeFreeCount").textContent = String(free);
    const pill = document.getElementById("homeSysPill");
    const sysTxt = document.getElementById("homeSysText");
    pill.classList.toggle("stopped", state.emergencyStop);
    sysTxt.textContent = state.emergencyStop ? t("statusStopped") : t("statusOperational");

    document.getElementById("homeZoneStrip").innerHTML = ZONES.map((z) => {
      const zFree = bays.filter((b) => b.zone === z.id && !b.vehicle && !b.maintenance).length;
      return `<div class="zone-mini"><strong>${z.name} • ${z.maxKg.toLocaleString()} kg</strong><span>${zFree}/2 Free</span></div>`;
    }).join("");

    renderStructure();
    renderRetrieveView();
    renderMonitor();
    renderPaymentView();
    renderAdmin();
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
  document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.nav)));
  document.querySelectorAll("[data-back]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.back)));
  document.getElementById("topSettingsBtn").addEventListener("click", () => switchView("Settings"));
  document.getElementById("goRegisterBtn").addEventListener("click", () => {
    document.getElementById("ticketOutputCard").classList.add("hidden");
    document.getElementById("confirmAllocBtn").classList.remove("hidden");
    document.getElementById("allocDoneBtn").classList.add("hidden");
    switchView("Register");
  });
  document.getElementById("goRetrieveBtn").addEventListener("click", () => switchView("Retrieve"));
  document.getElementById("goStructureBtn").addEventListener("click", () => switchView("Structure"));

  const regPlateInput = document.getElementById("regPlateInput");
  regPlateInput.addEventListener("input", () => {
    const pos = regPlateInput.selectionStart;
    regPlateInput.value = regPlateInput.value.toUpperCase();
    if (typeof pos === "number") regPlateInput.setSelectionRange(pos, pos);
    updateRegistrationPreview();
  });
  document.getElementById("regWeightInput").addEventListener("input", updateRegistrationPreview);
  document.getElementById("regTypeSelect").addEventListener("change", updateRegistrationPreview);
  document.getElementById("regOwnerInput").addEventListener("input", updateRegistrationPreview);
  document.getElementById("regContactInput").addEventListener("input", updateRegistrationPreview);

  document.getElementById("toAllocateBtn").addEventListener("click", () => {
    renderAllocateView();
    switchView("Allocate");
  });
  document.getElementById("confirmAllocBtn").addEventListener("click", confirmAllocation);
  document.getElementById("allocDoneBtn").addEventListener("click", () => switchView("Structure"));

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
    if (bay) bay.vehicle = null;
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

  // Expose helper for automated queue & allocation verification
  window.__stackParkingDebug = { bays, state, allocateOptimalBay, requestRetrieval };

  applyI18n();
  if (!localStorage.getItem("stack_parking_v2_guide")) {
    document.getElementById("guideModal").classList.remove("hidden");
  }
})();
