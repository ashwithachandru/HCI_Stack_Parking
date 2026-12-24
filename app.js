(() => {
  const RATE_PER_HOUR = 40;

  const I18N = {
    en: {
      appTitle: "StackParking",
      appSubtitle: "Automated 2-Level Bay",
      helpBtn: "Help",
      liveAvailability: "Live Availability",
      slotsFree: "Slots Free",
      rateTag: "₹40 per started hour",
      statusFree: "Available",
      statusOcc: "Occupied",
      statusBlocked: "Unavailable",
      parkVehicle: "Park Vehicle",
      retrieveVehicle: "Retrieve Vehicle",
      back: "Back",
      selectSlotTitle: "Select Slot",
      selectSlotHint: "Choose an available bay. Upper platforms cannot lower if the bay below is occupied.",
      continueReg: "Continue to Registration",
      regTitle: "Vehicle Registration",
      selectedBay: "Selected Bay",
      regLabel: "Registration Number",
      regHint: "Format example: TN 37 AB 1234",
      confirmPark: "Confirm & Issue Ticket",
      ticketTitle: "Parking Ticket",
      backHome: "Back to Home",
      paymentTitle: "Retrieve & Pay",
      enterRegRetrieve: "Enter Vehicle Number or Tap Parked Slot",
      calculateFee: "Calculate Fee",
      payRelease: "Pay & Release Vehicle",
      helpTitle: "Help & Settings",
      requestAttendant: "Request Bay Attendant",
      attendantSent: "Bay Attendant #4 notified (ETA ~1 min).",
      language: "Language",
      seniorMode: "Large-Text Senior Mode",
      highContrast: "High Contrast",
      reducedMotion: "Reduced Motion",
      spokenFeedback: "Spoken Feedback",
      voiceCommands: "Voice Commands & Tap Fallback",
      quickGuide: "First-Time Quick Guide",
      adminTitle: "Admin Dashboard",
      totalRevenue: "Revenue",
      completedTrips: "Completed",
      navHome: "Home",
      navSlots: "Slots",
      navTicket: "Ticket",
      navAdmin: "Admin",
      voiceTitle: "Voice Commands",
      voiceHint: "Tap Mic to speak, or choose a quick command:",
      startListening: "Start Listening",
      guide1: "3 Stacks × 2 Levels (P1–P6) are shown clearly on the Home screen.",
      guide2: "Upper platforms (P2, P4, P6) are marked Unavailable while a car is below them.",
      guide3: "Tap Park Vehicle to choose a slot, register your plate, and receive a digital ticket.",
      guide4: "Tap Help for Tamil language, Senior Mode, High Contrast, and Voice commands.",
      gotIt: "Get Started",
      levelUpper: "Upper",
      levelLower: "Lower",
      msgUpperBlocked: "Safety Block: Upper platform cannot lower while lower bay is occupied.",
      msgBadReg: "Enter a valid registration (e.g. TN 37 AB 1234).",
      msgDuplicate: "Vehicle is already parked in",
      msgParkedOk: "Vehicle parked at",
      msgNotFound: "No parked vehicle found matching that number.",
      msgPaidOk: "Payment confirmed. Vehicle released from",
      errFirstTwo: "First two characters must be alphabets.",
      errThirdFourth: "The third and fourth characters must be digits.",
      errFifthSixth: "The fifth and sixth characters must be alphabets.",
      errLastFourDigits: "The last four characters must be digits.",
      errLastFourLen: "Registration number must contain exactly four digits at the end.",
      errExact10: "Registration number must contain exactly 10 characters (excluding spaces).",
      regValidOk: "Valid registration number"
    },
    ta: {
      appTitle: "ஸ்டாக் பார்க்கிங்",
      appSubtitle: "தானியங்கி 2-அடுக்கு நிறுத்துமிடம்",
      helpBtn: "உதவி",
      liveAvailability: "தற்போதைய இடம்",
      slotsFree: "இடங்கள் காலி",
      rateTag: "மணிக்கு ₹40",
      statusFree: "காலி",
      statusOcc: "நிரம்பியது",
      statusBlocked: "கிடைக்காது",
      parkVehicle: "வாகனம் நிறுத்து",
      retrieveVehicle: "வாகனம் எடு",
      back: "பின்",
      selectSlotTitle: "இடத்தைத் தேர்ந்தெடு",
      selectSlotHint: "காலியான இடத்தைத் தேர்ந்தெடுக்கவும். கீழ் தளத்தில் கார் இருந்தால் மேல் தளம் இறங்காது.",
      continueReg: "பதிவுக்குத் தொடரவும்",
      regTitle: "வாகனப் பதிவு",
      selectedBay: "தேர்ந்தெடுத்த இடம்",
      regLabel: "வாகன எண்",
      regHint: "உதாரணம்: TN 37 AB 1234",
      confirmPark: "உறுதி செய்து டிக்கெட் பெறு",
      ticketTitle: "பார்க்கிங் டிக்கெட்",
      backHome: "முகப்புக்குச் செல்",
      paymentTitle: "கட்டணம் & எடு",
      enterRegRetrieve: "வாகன எண் அல்லது இடத்தைத் தட்டவும்",
      calculateFee: "கட்டணம் கணக்கிடு",
      payRelease: "செலுத்தி வாகனத்தை எடு",
      helpTitle: "உதவி & அமைப்புகள்",
      requestAttendant: "உதவியாளரை அழை",
      attendantSent: "உதவியாளர் #4 அழைக்கப்பட்டார் (1 நிமிடம்).",
      language: "மொழி",
      seniorMode: "பெரிய எழுத்து முறை",
      highContrast: "உயர் மாறுபாடு",
      reducedMotion: "குறைந்த அசைவு",
      spokenFeedback: "குரல் பதில்",
      voiceCommands: "குரல் கட்டளைகள்",
      quickGuide: "விரைவு வழிகாட்டி",
      adminTitle: "நிர்வாகப் பலகை",
      totalRevenue: "வருவாய்",
      completedTrips: "முடிந்தவை",
      navHome: "முகப்பு",
      navSlots: "இடங்கள்",
      navTicket: "டிக்கெட்",
      navAdmin: "நிர்வாகம்",
      voiceTitle: "குரல் கட்டளைகள்",
      voiceHint: "மைக் தட்டவும் அல்லது கட்டளையைத் தேர்ந்தெடுக்கவும்:",
      startListening: "கேட்கத் தொடங்கு",
      guide1: "முகப்பில் 3 அடுக்குகள் × 2 தளங்கள் (P1–P6) தெளிவாகக் காட்டப்படும்.",
      guide2: "கீழ் தளத்தில் கார் இருந்தால் மேல் தளம் கிடைக்காது எனக் காட்டும்.",
      guide3: "வாகனம் நிறுத்தத் தட்டி, எண்ணை உள்ளிட்டு டிக்கெட் பெறவும்.",
      guide4: "தமிழ், பெரிய எழுத்து, குரல் கட்டளைகளுக்கு உதவி திரைக்குச் செல்லவும்.",
      gotIt: "தொடங்கு",
      levelUpper: "மேல்",
      levelLower: "கீழ்",
      msgUpperBlocked: "பாதுகாப்புத் தடை: கீழ் தளத்தில் கார் உள்ளதால் மேல் தளம் இறங்காது.",
      msgBadReg: "சரியான வாகன எண்ணை உள்ளிடவும் (எ.கா. TN 37 AB 1234).",
      msgDuplicate: "இந்த வாகனம் ஏற்கனவே நிறுத்தப்பட்டுள்ளது:",
      msgParkedOk: "வாகனம் நிறுத்தப்பட்டது:",
      msgNotFound: "இந்த வாகன எண் காணப்படவில்லை.",
      msgPaidOk: "கட்டணம் செலுத்தப்பட்டது. வாகனம் விடுவிக்கப்பட்டது:",
      errFirstTwo: "முதல் இரண்டு எழுத்துக்கள் ஆங்கில எழுத்துக்களாக (A–Z) இருக்க வேண்டும்.",
      errThirdFourth: "மூன்றாவது மற்றும் நான்காவது எழுத்துக்கள் எண்களாக (0–9) இருக்க வேண்டும்.",
      errFifthSixth: "ஐந்தாவது மற்றும் ஆறாவது எழுத்துக்கள் ஆங்கில எழுத்துக்களாக (A–Z) இருக்க வேண்டும்.",
      errLastFourDigits: "கடைசி நான்கு எழுத்துக்கள் எண்களாக (0–9) இருக்க வேண்டும்.",
      errLastFourLen: "இறுதியில் சரியாக நான்கு எண்கள் இருக்க வேண்டும்.",
      errExact10: "இடைவெளி தவிர்த்து சரியாக 10 எழுத்துக்கள் இருக்க வேண்டும்.",
      regValidOk: "சரியான வாகன எண்"
    }
  };

  const slots = [
    { id: "P1", stack: 1, level: "lower", belowId: null, reg: "TN 37 AB 1234", entryTime: Date.now() - 80 * 60000, ticketId: "SP-101" },
    { id: "P2", stack: 1, level: "upper", belowId: "P1", reg: null, entryTime: null, ticketId: null },
    { id: "P3", stack: 2, level: "lower", belowId: null, reg: null, entryTime: null, ticketId: null },
    { id: "P4", stack: 2, level: "upper", belowId: "P3", reg: "TN 38 CD 5678", entryTime: Date.now() - 35 * 60000, ticketId: "SP-102" },
    { id: "P5", stack: 3, level: "lower", belowId: null, reg: null, entryTime: null, ticketId: null },
    { id: "P6", stack: 3, level: "upper", belowId: "P5", reg: null, entryTime: null, ticketId: null }
  ];

  const state = {
    lang: "en",
    activeView: "Home",
    selectedSlotId: null,
    loweringSlotId: null,
    lastTicket: {
      ticketId: "SP-101",
      slotId: "P1",
      level: "lower",
      reg: "TN 37 AB 1234",
      entryTime: Date.now() - 80 * 60000
    },
    pendingRetrieveSlotId: null,
    pendingFee: 0,
    revenue: 0,
    completedTrips: 0,
    spokenFeedback: false
  };

  const app = document.getElementById("app");
  const notifyBanner = document.getElementById("notifyBanner");
  const notifyIcon = document.getElementById("notifyIcon");
  const notifyText = document.getElementById("notifyText");
  const regInput = document.getElementById("regInput");
  const retrieveInput = document.getElementById("retrieveInput");

  const t = (k) => I18N[state.lang][k] || k;

  function speak(msg) {
    if (!state.spokenFeedback || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(msg);
    u.lang = state.lang === "ta" ? "ta-IN" : "en-US";
    window.speechSynthesis.speak(u);
  }

  function notify(msg, type = "info") {
    notifyText.textContent = msg;
    notifyBanner.classList.remove("hidden", "danger", "ok");
    if (type === "danger") {
      notifyIcon.textContent = "⛔";
      notifyBanner.classList.add("danger");
    } else if (type === "ok") {
      notifyIcon.textContent = "✅";
      notifyBanner.classList.add("ok");
    } else {
      notifyIcon.textContent = "ℹ️";
    }
    speak(msg);
  }

  function clearNotify() {
    notifyBanner.classList.add("hidden");
  }

  function isUpperBlocked(slot) {
    if (slot.level !== "upper" || !slot.belowId) return false;
    const below = slots.find((s) => s.id === slot.belowId);
    return Boolean(below && below.reg);
  }

  const STRICT_REG_REGEX = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;

  function formatCanonicalReg(compact) {
    return `${compact.slice(0, 2)} ${compact.slice(2, 4)} ${compact.slice(4, 6)} ${compact.slice(6, 10)}`;
  }

  function normalizeReg(raw) {
    const compact = raw.toUpperCase().replace(/\s+/g, "");
    if (STRICT_REG_REGEX.test(compact)) return formatCanonicalReg(compact);
    return raw.toUpperCase().replace(/\s+/g, " ").trim();
  }

  function validateRegistration(raw) {
    const compact = raw.toUpperCase().replace(/\s+/g, "");
    if (!compact.length) {
      return { valid: false, errorKey: null, formatted: "" };
    }
    if (/[^A-Z0-9]/.test(compact)) {
      return { valid: false, errorKey: "errExact10", formatted: "" };
    }
    if (compact.slice(0, 2).split("").some((ch) => !/[A-Z]/.test(ch))) {
      return { valid: false, errorKey: "errFirstTwo", formatted: "" };
    }
    if (compact.length < 2) {
      return { valid: false, errorKey: "errExact10", formatted: "" };
    }
    if (compact.length >= 3 && compact.slice(2, 4).split("").some((ch) => !/[0-9]/.test(ch))) {
      return { valid: false, errorKey: "errThirdFourth", formatted: "" };
    }
    if (compact.length >= 5 && compact.slice(4, 6).split("").some((ch) => !/[A-Z]/.test(ch))) {
      return { valid: false, errorKey: "errFifthSixth", formatted: "" };
    }
    if (compact.length > 6 && compact.slice(6, 10).split("").some((ch) => !/[0-9]/.test(ch))) {
      return { valid: false, errorKey: "errLastFourDigits", formatted: "" };
    }
    if (compact.length >= 6 && compact.length < 10) {
      return { valid: false, errorKey: "errLastFourLen", formatted: "" };
    }
    if (compact.length !== 10 || !STRICT_REG_REGEX.test(compact)) {
      return { valid: false, errorKey: "errExact10", formatted: "" };
    }
    return { valid: true, errorKey: null, formatted: formatCanonicalReg(compact) };
  }

  function updateRegValidationUI() {
    const feedback = document.getElementById("regFeedback");
    const confirmBtn = document.getElementById("parkConfirmBtn");
    const val = regInput.value;
    const res = validateRegistration(val);

    regInput.classList.remove("is-invalid", "is-valid");
    feedback.classList.remove("error", "valid");

    if (!val.trim()) {
      feedback.classList.add("hidden");
      feedback.textContent = "";
      confirmBtn.disabled = true;
      return res;
    }

    if (res.valid) {
      regInput.classList.add("is-valid");
      feedback.classList.remove("hidden");
      feedback.classList.add("valid");
      feedback.textContent = `✓ ${t("regValidOk")}: ${res.formatted}`;
      confirmBtn.disabled = false;
    } else {
      regInput.classList.add("is-invalid");
      feedback.classList.remove("hidden");
      feedback.classList.add("error");
      feedback.textContent = `⚠ ${t(res.errorKey || "errExact10")}`;
      confirmBtn.disabled = true;
    }
    return res;
  }

  function switchView(name) {
    state.activeView = name;
    ["Home", "SelectSlot", "Register", "Ticket", "Payment", "Help", "Admin"].forEach((v) => {
      document.getElementById(`view${v}`).classList.toggle("hidden", v !== name);
      document.getElementById(`view${v}`).classList.toggle("active", v === name);
    });
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      const match = tab.dataset.nav === name;
      tab.classList.toggle("active", match);
      tab.setAttribute("aria-selected", String(match));
    });
    renderAll();
  }

  function renderStackContainer(container, interactiveSelect) {
    container.innerHTML = "";
    for (let st = 1; st <= 3; st++) {
      const col = document.createElement("div");
      col.className = "stack-pillar";
      col.innerHTML = `<div class="pillar-label">S${st}</div>`;
      const upper = slots.find((s) => s.stack === st && s.level === "upper");
      const lower = slots.find((s) => s.stack === st && s.level === "lower");

      [upper, lower].forEach((slot) => {
        const occ = Boolean(slot.reg);
        const blocked = !occ && isUpperBlocked(slot);
        const statusCls = occ ? "occupied" : blocked ? "blocked" : "free";
        const statusTxt = occ ? slot.reg : blocked ? t("statusBlocked") : t("statusFree");

        const slotIcon = occ
          ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`
          : blocked
          ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`
          : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;

        const el = document.createElement("button");
        el.type = "button";
        el.className = `slot-box ${slot.level} ${statusCls} ${state.selectedSlotId === slot.id ? "selected" : ""} ${
          state.loweringSlotId === slot.id ? "lowering" : ""
        }`;
        el.innerHTML = `
          <div class="slot-top">
            <span class="slot-id">${slot.id}</span>
            <span class="slot-level">${slot.level === "upper" ? t("levelUpper") : t("levelLower")}</span>
          </div>
          <span class="slot-icon">${slotIcon}</span>
          <span class="slot-state">${statusTxt}</span>
        `;
        el.addEventListener("click", () => {
          if (!interactiveSelect) {
            if (!occ && !blocked) {
              state.selectedSlotId = slot.id;
              switchView("SelectSlot");
            } else if (occ) {
              retrieveInput.value = slot.reg;
              switchView("Payment");
            } else if (blocked) {
              notify(`${t("msgUpperBlocked")} (${slot.belowId})`, "danger");
            }
            return;
          }
          if (occ) {
            notify(`${slot.id}: ${t("statusOcc")}`, "danger");
            return;
          }
          if (blocked) {
            notify(`${t("msgUpperBlocked")} (${slot.belowId})`, "danger");
            return;
          }
          clearNotify();
          state.selectedSlotId = slot.id;
          renderAll();
        });
        col.appendChild(el);
      });
      container.appendChild(col);
    }
  }

  function renderTicket() {
    const tk = state.lastTicket;
    const card = document.getElementById("ticketCard");
    if (!tk) {
      card.innerHTML = `<p class="sub-copy">No active ticket.</p>`;
      return;
    }
    const dt = new Date(tk.entryTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    card.innerHTML = `
      <div class="ticket-banner">
        <strong class="mono-text">${tk.ticketId}</strong>
        <span class="pass-badge">ACTIVE PASS</span>
      </div>
      <div class="ticket-body-rows">
        <div class="ticket-row"><span>Vehicle</span><strong class="mono-text">${tk.reg}</strong></div>
        <div class="ticket-row"><span>Bay</span><strong class="mono-text">${tk.slotId} (${tk.level})</strong></div>
        <div class="ticket-row"><span>Entry</span><strong>${dt}</strong></div>
        <div class="ticket-row"><span>Rate</span><strong>₹${RATE_PER_HOUR} / started hr</strong></div>
      </div>
      <div class="ticket-perforation"></div>
      <div class="barcode-strip" aria-hidden="true"></div>
    `;
  }

  function renderPaymentQuickList() {
    const list = document.getElementById("parkedQuickList");
    const parked = slots.filter((s) => s.reg);
    list.innerHTML = parked
      .map((s) => `<button type="button" class="parked-chip" data-reg="${s.reg}">${s.id} • ${s.reg}</button>`)
      .join("");
    list.querySelectorAll(".parked-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        retrieveInput.value = chip.dataset.reg;
        calculateFee();
      });
    });
  }

  function renderAdmin() {
    document.getElementById("adminRevenue").textContent = `₹${state.revenue}`;
    document.getElementById("adminTrips").textContent = String(state.completedTrips);
    const list = document.getElementById("adminList");
    list.innerHTML = "";
    slots.forEach((slot) => {
      const row = document.createElement("div");
      row.className = "admin-row";
      row.innerHTML = `
        <span><strong>${slot.id}</strong> (${slot.level}) — ${slot.reg || t("statusFree")}</span>
        ${slot.reg ? `<button type="button" class="clear-bay-btn" data-clear="${slot.id}">Clear</button>` : `<span>✅</span>`}
      `;
      const btn = row.querySelector("[data-clear]");
      if (btn) {
        btn.addEventListener("click", () => {
          slot.reg = null;
          slot.entryTime = null;
          slot.ticketId = null;
          notify(`Cleared ${slot.id}`, "ok");
          renderAll();
        });
      }
      list.appendChild(row);
    });
  }

  function renderAll() {
    const freeCount = slots.filter((s) => !s.reg).length;
    document.getElementById("availCount").textContent = String(freeCount);
    renderStackContainer(document.getElementById("homeStacksPreview"), false);
    renderStackContainer(document.getElementById("selectStacksGrid"), true);

    const selSlot = slots.find((s) => s.id === state.selectedSlotId && !s.reg && !isUpperBlocked(s));
    document.getElementById("confirmSlotBtn").disabled = !selSlot;
    if (selSlot) {
      document.getElementById("regBayLabel").textContent = `${selSlot.id} • ${
        selSlot.level === "upper" ? t("levelUpper") : t("levelLower")
      }`;
    }

    renderTicket();
    renderPaymentQuickList();
    renderAdmin();
  }

  function animatePlatform(slotId, cb) {
    const slot = slots.find((s) => s.id === slotId);
    if (slot && slot.level === "upper") {
      state.loweringSlotId = slotId;
      renderAll();
      const delay = app.classList.contains("reduced-motion") ? 40 : 500;
      setTimeout(() => {
        state.loweringSlotId = null;
        cb();
      }, delay);
    } else {
      cb();
    }
  }

  function handlePark() {
    const res = updateRegValidationUI();
    if (!res.valid) return notify(t(res.errorKey || "msgBadReg"), "danger");
    const reg = res.formatted;
    const dup = slots.find((s) => s.reg === reg);
    if (dup) return notify(`${t("msgDuplicate")} ${dup.id}`, "danger");

    const slot = slots.find((s) => s.id === state.selectedSlotId);
    if (!slot || slot.reg) return;
    if (isUpperBlocked(slot)) return notify(`${t("msgUpperBlocked")} (${slot.belowId})`, "danger");

    animatePlatform(slot.id, () => {
      slot.reg = reg;
      slot.entryTime = Date.now();
      slot.ticketId = `SP-${Math.floor(100 + Math.random() * 900)}`;
      state.lastTicket = { ...slot, slotId: slot.id };
      regInput.value = "";
      updateRegValidationUI();
      state.selectedSlotId = null;
      notify(`${t("msgParkedOk")} ${slot.id}`, "ok");
      switchView("Ticket");
    });
  }

  function calculateFee() {
    const q = normalizeReg(retrieveInput.value);
    const slot = slots.find((s) => s.reg === q);
    const feeCard = document.getElementById("feeCard");
    const payBtn = document.getElementById("confirmPayBtn");

    if (!slot) {
      feeCard.classList.add("hidden");
      payBtn.classList.add("hidden");
      return notify(t("msgNotFound"), "danger");
    }
    if (isUpperBlocked(slot)) {
      feeCard.classList.add("hidden");
      payBtn.classList.add("hidden");
      return notify(`${t("msgUpperBlocked")} (${slot.belowId})`, "danger");
    }

    clearNotify();
    const hrs = Math.max(1, Math.ceil((Date.now() - slot.entryTime) / 3600000));
    const fee = hrs * RATE_PER_HOUR;
    state.pendingRetrieveSlotId = slot.id;
    state.pendingFee = fee;

    feeCard.innerHTML = `
      <div class="ticket-row"><span>Vehicle</span><strong class="mono-text">${slot.reg}</strong></div>
      <div class="ticket-row"><span>Bay</span><strong class="mono-text">${slot.id} (${slot.level})</strong></div>
      <div class="ticket-row"><span>Duration</span><strong>${hrs} started hr(s)</strong></div>
      <div class="ticket-row total-row"><span>Total Fee</span><strong>₹${fee}</strong></div>
    `;
    feeCard.classList.remove("hidden");
    payBtn.classList.remove("hidden");
  }

  function confirmPay() {
    const slot = slots.find((s) => s.id === state.pendingRetrieveSlotId);
    if (!slot) return;
    const fee = state.pendingFee;
    animatePlatform(slot.id, () => {
      const reg = slot.reg;
      slot.reg = null;
      slot.entryTime = null;
      slot.ticketId = null;
      state.revenue += fee;
      state.completedTrips += 1;
      state.pendingRetrieveSlotId = null;
      retrieveInput.value = "";
      document.getElementById("feeCard").classList.add("hidden");
      document.getElementById("confirmPayBtn").classList.add("hidden");
      notify(`${t("msgPaidOk")} ${slot.id} (${reg}, ₹${fee})`, "ok");
      switchView("Home");
    });
  }

  function runCommand(raw) {
    const cmd = raw.toLowerCase().trim();
    if (cmd.includes("park")) switchView("SelectSlot");
    else if (cmd.includes("retrieve") || cmd.includes("pay")) switchView("Payment");
    else if (cmd.includes("ticket")) switchView("Ticket");
    else if (cmd.includes("admin")) switchView("Admin");
    else if (cmd.includes("help")) switchView("Help");
    else switchView("Home");
  }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
    });
    document.getElementById("langEnBtn").classList.toggle("active", state.lang === "en");
    document.getElementById("langTaBtn").classList.toggle("active", state.lang === "ta");
    document.documentElement.lang = state.lang;
    updateRegValidationUI();
    renderAll();
  }

  // Events
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.nav));
  });
  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.back));
  });
  document.getElementById("topHelpBtn").addEventListener("click", () => switchView("Help"));
  document.getElementById("goParkBtn").addEventListener("click", () => switchView("SelectSlot"));
  document.getElementById("goRetrieveBtn").addEventListener("click", () => switchView("Payment"));
  document.getElementById("confirmSlotBtn").addEventListener("click", () => switchView("Register"));
  document.getElementById("parkConfirmBtn").addEventListener("click", handlePark);
  regInput.addEventListener("input", () => {
    const pos = regInput.selectionStart;
    regInput.value = regInput.value.toUpperCase();
    if (typeof pos === "number") regInput.setSelectionRange(pos, pos);
    updateRegValidationUI();
  });
  document.getElementById("ticketDoneBtn").addEventListener("click", () => switchView("Home"));
  document.getElementById("calcFeeBtn").addEventListener("click", calculateFee);
  document.getElementById("confirmPayBtn").addEventListener("click", confirmPay);

  document.getElementById("callAttendantBtn").addEventListener("click", () => {
    const el = document.getElementById("attendantStatus");
    el.textContent = t("attendantSent");
    el.classList.remove("hidden");
    speak(t("attendantSent"));
  });

  document.getElementById("langEnBtn").addEventListener("click", () => { state.lang = "en"; applyI18n(); });
  document.getElementById("langTaBtn").addEventListener("click", () => { state.lang = "ta"; applyI18n(); });
  document.getElementById("seniorToggle").addEventListener("change", (e) => app.classList.toggle("senior-mode", e.target.checked));
  document.getElementById("contrastToggle").addEventListener("change", (e) => app.classList.toggle("high-contrast", e.target.checked));
  document.getElementById("motionToggle").addEventListener("change", (e) => app.classList.toggle("reduced-motion", e.target.checked));
  document.getElementById("speechToggle").addEventListener("change", (e) => {
    state.spokenFeedback = e.target.checked;
    if (state.spokenFeedback) speak("Spoken feedback enabled");
  });

  document.getElementById("openVoiceBtn").addEventListener("click", () => document.getElementById("voiceModal").classList.remove("hidden"));
  document.getElementById("openGuideBtn").addEventListener("click", () => document.getElementById("guideModal").classList.remove("hidden"));
  document.getElementById("dismissGuideBtn").addEventListener("click", () => {
    localStorage.setItem("stack_parking_guide_seen", "1");
    document.getElementById("guideModal").classList.add("hidden");
  });
  document.querySelectorAll(".close-sheet").forEach((b) => {
    b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.add("hidden"));
  });
  document.getElementById("startMicBtn").addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const statusText = document.getElementById("voiceStatusText");
    if (!SpeechRec) {
      statusText.textContent = "Mic speech recognition not supported. Use quick commands below.";
      return;
    }
    const rec = new SpeechRec();
    rec.lang = state.lang === "ta" ? "ta-IN" : "en-US";
    rec.onresult = (ev) => {
      runCommand(ev.results[0][0].transcript);
      document.getElementById("voiceModal").classList.add("hidden");
    };
    rec.start();
  });
  document.querySelectorAll(".cmd-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      runCommand(chip.dataset.cmd);
      document.getElementById("voiceModal").classList.add("hidden");
    });
  });

  applyI18n();
  if (!localStorage.getItem("stack_parking_guide_seen")) {
    document.getElementById("guideModal").classList.remove("hidden");
  }
})();
