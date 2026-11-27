document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  navToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 2. Shared Tab Switcher
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  const phoneItems = document.querySelectorAll(".phone-menu-item");
  const guideSection = document.getElementById("wellness-guide");

  function activateTab(tabName, scrollToGuide = false) {
    tabBtns.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${tabName}`);
    });

    phoneItems.forEach((item) => {
      item.classList.toggle("active", item.dataset.targetTab === tabName);
    });

    if (scrollToGuide && guideSection) {
      guideSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.tab));
  });

  phoneItems.forEach((item) => {
    item.addEventListener("click", () => activateTab(item.dataset.targetTab, true));
  });

  document.querySelectorAll("[data-open-tab]").forEach((card) => {
    card.addEventListener("click", () => activateTab(card.dataset.openTab, true));
  });

  // 3. Personalized Health Tips Generator (WHO & CDC aligned)
  const tipsForm = document.getElementById("tipsForm");
  const personalizedTipList = document.getElementById("personalizedTipList");

  const lifeStageAdvice = {
    youth: "Protect posture, eyesight, and energy by taking regular screen breaks, eating a balanced breakfast, and aiming for 60 minutes of daily active movement or sports.",
    adult: "Aim for 150–300 minutes of moderate aerobic activity per week plus strength exercises on 2+ days, and break up desk sitting every hour.",
    older: "Stay proactively hydrated even before feeling thirsty, target 7–9 hours of sleep, and include gentle walking plus balance and strength exercises."
  };

  const focusAdvice = {
    energy: "Choose whole grains (oats, brown rice, whole wheat, millets) paired with legumes, nuts, or lean protein, and aim for 400 g (~5 servings) of produce daily.",
    heart: "Keep salt below 5 g (~1 teaspoon) per day, total fat under 30% of daily calories, favor unsaturated oils over saturated fats, and avoid trans fats.",
    stress: "Practice 4-4-6 deep breathing, step away from stressful news/social feeds before bed, and maintain regular social connection.",
    immunity: "Combine 7+ hours of nightly sleep with 20-second soap handwashing before meals and colorful vitamin-rich vegetables and fruits."
  };

  tipsForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const stage = document.getElementById("ageGroup").value;
    const focus = document.getElementById("healthGoal").value;
    const glasses = Math.max(0, Number(document.getElementById("waterGlasses").value) || 0);

    const hydrationMsg =
      glasses < 8
        ? `You logged ${glasses} glass(es) today. Try adding ${8 - glasses} more glass(es) of plain water spaced evenly through the day, and avoid sugary drinks.`
        : `Great hydration at ${glasses} glasses today! Keep choosing plain water or unsweetened tea over sugary beverages.`;

    personalizedTipList.innerHTML = "";
    [
      { label: "Hydration Habit", text: hydrationMsg },
      { label: "Life Stage Focus", text: lifeStageAdvice[stage] },
      { label: "Goal Action", text: focusAdvice[focus] },
      {
        label: "Preventive Care",
        text: "Turn off screens 30–60 minutes before sleep and keep up with regular handwashing and dental brushing."
      }
    ].forEach(({ label, text }) => {
      const li = document.createElement("li");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      li.append(strong, text);
      personalizedTipList.appendChild(li);
    });
  });

  // 4. Water Intake Estimator
  const calcWaterBtn = document.getElementById("calcWaterBtn");
  const waterResult = document.getElementById("waterResult");

  calcWaterBtn?.addEventListener("click", () => {
    const weight = Number(document.getElementById("weightForWater").value);
    if (!weight || weight < 20 || weight > 250) {
      waterResult.textContent = "Please enter a valid weight between 20 kg and 250 kg.";
      return;
    }
    const liters = ((weight * 35) / 1000).toFixed(2);
    const glasses = Math.round((weight * 35) / 250);
    waterResult.innerHTML = `Recommended daily fluid baseline: <strong>${liters} Liters</strong> (~${glasses} glasses/day, prioritizing plain water).`;
  });

  // 5. BMI & WHO Physical Activity Plan
  const calcBmiBtn = document.getElementById("calcBmiBtn");
  const bmiResult = document.getElementById("bmiResult");
  const fitnessPlanList = document.getElementById("fitnessPlanList");

  const fitnessPlans = {
    beginner: [
      "Weekly Aerobic Goal: Start with 20–25 minutes of brisk walking daily and build toward 150+ minutes per week.",
      "Strength (2 Days/Week): Perform 2 sets of bodyweight squats, wall push-ups, and glute bridges.",
      "Reduce Sedentary Time: Stand up and walk or stretch for 3 minutes every hour—some activity is better than none.",
      "Warm-Up & Cool-Down: Include 5 minutes of gentle joint mobility before and slow stretches after exercise."
    ],
    intermediate: [
      "Weekly Aerobic Target: Hit 150–300 minutes of moderate activity (brisk walk, cycling, swimming) or 75–150 minutes vigorous activity.",
      "Strength (2+ Days/Week): Train all major muscle groups with squats, lunges, push-ups, rows, and core planks.",
      "Active Breaks: Replace prolonged sitting with stairs, active errands, or short mobility breaks.",
      "Recovery: Pair workouts with hydration, protein-rich whole foods, and 7+ hours of sleep."
    ],
    gentle: [
      "Daily Gentle Movement: Enjoy 15–25 minutes of flat-surface walking, water exercise, or gentle yoga/stretching.",
      "Balance & Strength (2–3 Days/Week): Practice heel-to-toe walks, supported chair sit-to-stands, and light resistance exercises.",
      "Safe Pacing: Start slowly, keep posture comfortable, and stop if you experience dizziness or sharp pain.",
      "Consistency: Short 10-minute movement sessions spaced through the day add up effectively."
    ]
  };

  calcBmiBtn?.addEventListener("click", () => {
    const cm = Number(document.getElementById("bmiHeight").value);
    const kg = Number(document.getElementById("bmiWeight").value);
    const level = document.getElementById("fitnessLevel").value;

    if (!cm || !kg || cm < 90 || kg < 20) {
      bmiResult.textContent = "Please enter valid height (cm) and weight (kg).";
      return;
    }

    const m = cm / 100;
    const bmi = (kg / (m * m)).toFixed(1);
    let category = "Normal range";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 25 && bmi < 30) category = "Overweight";
    else if (bmi >= 30) category = "Obesity range";

    bmiResult.innerHTML = `Estimated BMI: <strong>${bmi}</strong> (${category})`;

    fitnessPlanList.innerHTML = "";
    fitnessPlans[level].forEach((step) => {
      const li = document.createElement("li");
      const [prefix, rest] = step.split(": ");
      const strong = document.createElement("strong");
      strong.textContent = `${prefix}: `;
      li.append(strong, rest);
      fitnessPlanList.appendChild(li);
    });
  });

  // 6. Guided 4-4-6 Breathing Timer + Local Gratitude Log
  const breathCircle = document.getElementById("breathCircle");
  const breathLabel = document.getElementById("breathLabel");
  const startBreathBtn = document.getElementById("startBreathBtn");
  const stopBreathBtn = document.getElementById("stopBreathBtn");
  let breathTimeout = null;
  let breathingActive = false;

  function runBreathCycle() {
    if (!breathingActive) return;
    breathLabel.textContent = "Inhale (4s)";
    breathCircle.classList.add("expand");

    breathTimeout = setTimeout(() => {
      if (!breathingActive) return;
      breathLabel.textContent = "Hold (4s)";

      breathTimeout = setTimeout(() => {
        if (!breathingActive) return;
        breathLabel.textContent = "Exhale (6s)";
        breathCircle.classList.remove("expand");

        breathTimeout = setTimeout(() => {
          if (breathingActive) runBreathCycle();
        }, 6000);
      }, 4000);
    }, 4000);
  }

  startBreathBtn?.addEventListener("click", () => {
    if (breathingActive) return;
    breathingActive = true;
    runBreathCycle();
  });

  stopBreathBtn?.addEventListener("click", () => {
    breathingActive = false;
    clearTimeout(breathTimeout);
    breathCircle.classList.remove("expand");
    breathLabel.textContent = "Ready";
  });

  // Gratitude log persisted in localStorage
  const GRATITUDE_KEY = "healthtech_gratitude_notes";
  const gratitudeInput = document.getElementById("gratitudeInput");
  const saveGratitudeBtn = document.getElementById("saveGratitudeBtn");
  const gratitudeList = document.getElementById("gratitudeList");

  function loadGratitude() {
    try {
      return JSON.parse(localStorage.getItem(GRATITUDE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function renderGratitude() {
    if (!gratitudeList) return;
    const notes = loadGratitude();
    gratitudeList.innerHTML = "";
    notes.forEach((note, idx) => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = note;
      const del = document.createElement("button");
      del.type = "button";
      del.className = "gratitude-del";
      del.textContent = "✕";
      del.setAttribute("aria-label", "Remove note");
      del.addEventListener("click", () => {
        const updated = loadGratitude().filter((_, i) => i !== idx);
        localStorage.setItem(GRATITUDE_KEY, JSON.stringify(updated));
        renderGratitude();
      });
      li.append(span, del);
      gratitudeList.appendChild(li);
    });
  }

  saveGratitudeBtn?.addEventListener("click", () => {
    const val = gratitudeInput.value.trim();
    if (!val) return;
    const notes = [val, ...loadGratitude()].slice(0, 5);
    localStorage.setItem(GRATITUDE_KEY, JSON.stringify(notes));
    gratitudeInput.value = "";
    renderGratitude();
  });

  renderGratitude();

  // 7. Sleep Cycle Bedtime Calculator
  const calcSleepBtn = document.getElementById("calcSleepBtn");
  const sleepResult = document.getElementById("sleepResult");

  function formatTime(totalMinutes) {
    const mins = ((totalMinutes % 1440) + 1440) % 1440;
    const h24 = Math.floor(mins / 60);
    const m = mins % 60;
    const period = h24 >= 12 ? "PM" : "AM";
    const h12 = h24 % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${period}`;
  }

  calcSleepBtn?.addEventListener("click", () => {
    const wakeVal = document.getElementById("wakeTimeInput").value;
    if (!wakeVal) return;
    const [hh, mm] = wakeVal.split(":").map(Number);
    const wakeMins = hh * 60 + mm;

    const sixCycles = formatTime(wakeMins - (540 + 15));
    const fiveCycles = formatTime(wakeMins - (450 + 15));

    sleepResult.innerHTML = `Recommended bedtimes (with ~15 min to fall asleep): <strong>${sixCycles}</strong> (6 cycles / 9 hrs) or <strong>${fiveCycles}</strong> (5 cycles / 7.5 hrs).`;
  });

  // 8. Hygiene Checklist with localStorage Persistence
  const HYGIENE_KEY = "healthtech_hygiene_state";
  const hygieneChecklist = document.getElementById("hygieneChecklist");
  const hygieneScore = document.getElementById("hygieneScore");

  function restoreHygiene() {
    if (!hygieneChecklist) return;
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(HYGIENE_KEY) || "{}");
    } catch {
      saved = {};
    }
    hygieneChecklist.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      const id = box.dataset.hygieneId;
      if (id && id in saved) {
        box.checked = Boolean(saved[id]);
      }
    });
    updateHygieneCount();
  }

  function updateHygieneCount() {
    if (!hygieneChecklist || !hygieneScore) return;
    const boxes = Array.from(hygieneChecklist.querySelectorAll('input[type="checkbox"]'));
    const state = {};
    let checked = 0;
    boxes.forEach((box) => {
      if (box.checked) checked += 1;
      if (box.dataset.hygieneId) state[box.dataset.hygieneId] = box.checked;
    });
    localStorage.setItem(HYGIENE_KEY, JSON.stringify(state));
    hygieneScore.innerHTML = `Completed: <strong>${checked} of ${boxes.length}</strong> daily habits`;
  }

  hygieneChecklist?.addEventListener("change", updateHygieneCount);
  restoreHygiene();

  // 9. AI Wellness Assistant Chat
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  function appendMessage(text, isUser) {
    const wrapper = document.createElement("div");
    wrapper.className = `msg ${isUser ? "msg-user" : "msg-bot"}`;

    const avatar = document.createElement("div");
    avatar.className = "msg-avatar";
    avatar.textContent = isUser ? "You" : "🤖";

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";
    bubble.textContent = text;

    wrapper.append(avatar, bubble);
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotReply(query) {
    const q = query.toLowerCase();

    if (q.includes("chest pain") || q.includes("emergency") || q.includes("high fever") || q.includes("severe")) {
      return "If you or someone nearby has severe symptoms, high fever, breathing trouble, or chest pain, please seek qualified medical care or emergency services right away. This tool is for general wellness education only.";
    }
    if (q.includes("nutrition") || q.includes("diet") || q.includes("food") || q.includes("water") || q.includes("hydration")) {
      return "WHO & CDC Nutrition Tips: Aim for at least 400 g (~5 servings) of colorful fruits and vegetables daily, include whole grains (oats, brown rice, millets) and legumes/lean proteins, keep salt under 5 g (~1 tsp/day), limit free sugars below 10%, avoid trans fats, and make plain water your primary drink.";
    }
    if (q.includes("sleep") || q.includes("insomnia") || q.includes("bedtime") || q.includes("rest")) {
      return "CDC Sleep Support Tips: Aim for 7+ hours of sleep each night on a consistent sleep/wake schedule (even on weekends). Keep your bedroom cool, dark, and quiet, shut off screens 30–60 minutes before bed, and avoid afternoon/evening caffeine, heavy meals, and alcohol.";
    }
    if (q.includes("fitness") || q.includes("workout") || q.includes("exercise") || q.includes("activity") || q.includes("bmi")) {
      return "WHO & CDC Fitness Guidelines: Target 150–300 minutes of moderate aerobic activity (or 75–150 minutes vigorous) each week, add muscle-strengthening exercises on 2+ days per week, and break up long periods of sitting—every bit of movement helps!";
    }
    if (q.includes("stress") || q.includes("mental") || q.includes("anxiety") || q.includes("calm") || q.includes("mind")) {
      return "Mental Well-being Tips: Regular physical activity helps reduce anxiety and improve mood. Try 4-4-6 slow breathing, unplug from overwhelming news/social feeds, jot down one gratitude note daily, stay connected with supportive people, and seek professional support if stress persists.";
    }
    if (q.includes("hygiene") || q.includes("wash") || q.includes("oral") || q.includes("clean") || q.includes("teeth")) {
      return "CDC Hygiene & Care Tips: Wash hands with soap and clean running water for at least 20 seconds (backs, between fingers, under nails) before meals and after restroom use, or use ≥60% alcohol sanitizer. Brush teeth twice daily for 2 minutes with fluoride toothpaste, floss daily, and cover coughs with a tissue or inner elbow.";
    }

    return "Ask me about any of the core wellness pillars—Nutrition & Hydration, Weekly Fitness Planning, Sleep Support, Mental Well-being, or Hygiene & Care—or use the interactive calculators and trackers above!";
  }

  function handleUserPrompt(promptText) {
    const trimmed = promptText.trim();
    if (!trimmed) return;
    appendMessage(trimmed, true);
    setTimeout(() => {
      appendMessage(getBotReply(trimmed), false);
    }, 200);
  }

  chatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserPrompt(chatInput.value);
    chatInput.value = "";
  });

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      handleUserPrompt(chip.dataset.prompt || chip.textContent);
    });
  });
});
