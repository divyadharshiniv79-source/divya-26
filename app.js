const PROJECTS = {
  "voltage-divider": {
    title: "Voltage Divider & Ohm's Law Verification",
    discipline: "Electronics & Circuits Lab",
    setupSummary:
      "Your uploaded breadboard setup places R1 (1 kOhm) and R2 (2.2 kOhm) in series across a 5.0 V DC supply, with the multimeter probing across R2 to measure V_out.",
    contextualNote:
      "Ensure the multimeter black probe shares the same negative breadboard rail as the power supply ground, and set the dial to DC Volts (20 V range) before energizing.",
    components: [
      {
        name: "DC Bench Power Supply",
        spec: "0–12 V Regulated",
        usage: "Provides a stable input voltage (V_in = 5.0 V) across the series resistor network."
      },
      {
        name: "Fixed Resistor R1",
        spec: "1.0 kOhm, 0.25 W",
        usage: "Upper series resistor dropping part of the supply voltage proportional to its resistance."
      },
      {
        name: "Fixed Resistor R2",
        spec: "2.2 kOhm, 0.25 W",
        usage: "Lower resistor across which the divided output voltage V_out is measured."
      },
      {
        name: "Digital Multimeter (DMM)",
        spec: "DC Voltage & Resistance",
        usage: "Verifies actual resistor tolerances before wiring and measures V_in and V_out under load."
      }
    ],
    steps: [
      "Measure actual values of R1 and R2 individually with the multimeter before inserting them into the breadboard.",
      "Insert R1 and R2 in series on adjacent breadboard rows so they share one common midpoint node.",
      "Connect the +5 V lead to the free end of R1 and the GND lead to the free end of R2.",
      "Set the DMM to DC Volts and measure V_out between the midpoint node and GND.",
      "Record V_in, V_out, and actual resistor values for post-lab error analysis."
    ],
    mistakes: [
      {
        issue: "Multimeter read 0.00 V across R2 despite power supply showing 5.0 V.",
        resolution:
          "R1 and R2 were plugged into the same vertical breadboard terminal strip (shorted). Moving R2's second leg to an isolated row restored the series divider."
      },
      {
        issue: "Measured current reading blew the multimeter mA fuse.",
        resolution:
          "The meter was connected in parallel while set to current mode. Always break the circuit loop and wire the ammeter in series."
      }
    ],
    observations: {
      formula: "V_out (theoretical) = V_in * (R2 / (R1 + R2))",
      rows: [
        { trial: "Trial 1 (V_in = 5.00 V)", measured: "3.41 V", theoretical: "3.44 V" },
        { trial: "Trial 2 (V_in = 9.00 V)", measured: "6.15 V", theoretical: "6.19 V" },
        { trial: "Trial 3 (V_in = 12.00 V)", measured: "8.20 V", theoretical: "8.25 V" }
      ]
    },
    viva: [
      {
        origin: "Experiment Core",
        question: "Why did your measured V_out differ slightly from the nominal 1 kOhm / 2.2 kOhm calculation?",
        answer:
          "Standard carbon-film resistors carry a +/-5% tolerance, and the multimeter's finite input impedance slightly loads the divider."
      },
      {
        origin: "From Mistake Journal",
        question: "Why does connecting an ammeter in parallel across a resistor blow the fuse?",
        answer:
          "An ammeter has near-zero internal resistance; placing it in parallel creates a low-resistance short across the voltage source, drawing excessive current."
      },
      {
        origin: "From Mistake Journal",
        question: "How are internal breadboard rails connected in the central IC area versus the power rails?",
        answer:
          "Central rows connect groups of 5 holes vertically across each half, whereas outer power rails run horizontally along the length of the board."
      }
    ]
  },

  ultrasonic: {
    title: "Arduino Ultrasonic Distance Meter (HC-SR04)",
    discipline: "Embedded Systems Project",
    setupSummary:
      "Your project photo shows an Arduino Uno wired to an HC-SR04 ultrasonic sensor via breadboard jumpers: VCC to 5V, GND to GND, TRIG to Pin 9, and ECHO to Pin 10.",
    contextualNote:
      "Keep the sensor face perpendicular to a flat target surface at least 5 cm away; soft or angled surfaces scatter the 40 kHz pulse and cause erratic readings.",
    components: [
      {
        name: "Arduino Uno R3",
        spec: "ATmega328P, 5 V Logic",
        usage: "Generates the 10 us trigger pulse and times the returning echo pulse via pulseIn()."
      },
      {
        name: "HC-SR04 Ultrasonic Sensor",
        spec: "2 cm – 400 cm, 40 kHz",
        usage: "Transmits ultrasonic bursts and outputs a HIGH pulse on ECHO proportional to round-trip time."
      },
      {
        name: "Solderless Breadboard & Jumpers",
        spec: "400-tie board, M-M wires",
        usage: "Provides clean mechanical mounting and reliable signal routing to the microcontroller."
      }
    ],
    steps: [
      "Seat the HC-SR04 firmly into four separate breadboard rows so VCC, TRIG, ECHO, and GND never bridge.",
      "Wire VCC to Arduino 5V and GND to Arduino GND before connecting signal pins.",
      "Connect TRIG to Digital Pin 9 and ECHO to Digital Pin 10.",
      "Upload the sketch sending a 10 microsecond HIGH pulse on TRIG and reading ECHO duration.",
      "Test against a ruler at 10 cm, 25 cm, and 50 cm and log readings in After Lab."
    ],
    mistakes: [
      {
        issue: "Serial Monitor printed 0 cm continuously.",
        resolution:
          "TRIG and ECHO wires were swapped on Pins 9 and 10. Swapping them back enabled pulseIn() to receive the echo pulse."
      },
      {
        issue: "Distance read double the actual ruler distance.",
        resolution:
          "Forgot to divide speed-of-sound travel by 2. The pulse travels to the target and back, so Distance = (Duration * 0.0343) / 2."
      }
    ],
    observations: {
      formula: "Distance (cm) = (Echo Duration us * 0.0343 cm/us) / 2",
      rows: [
        { trial: "Target at 10.0 cm", measured: "10.2 cm", theoretical: "10.0 cm" },
        { trial: "Target at 25.0 cm", measured: "25.4 cm", theoretical: "25.0 cm" },
        { trial: "Target at 50.0 cm", measured: "50.6 cm", theoretical: "50.0 cm" }
      ]
    },
    viva: [
      {
        origin: "Experiment Core",
        question: "Why must the HC-SR04 TRIG pin receive at least a 10 microsecond HIGH pulse?",
        answer:
          "The sensor's internal controller looks for a 10 us rising-to-falling trigger window before emitting its eight-cycle 40 kHz sonic burst."
      },
      {
        origin: "From Mistake Journal",
        question: "Why do we divide the calculated sound travel distance by 2?",
        answer:
          "The measured echo duration represents the round-trip time from sensor to object and back again, which is twice the one-way distance."
      }
    ]
  },

  titration: {
    title: "Acid-Base Titration (NaOH vs. HCl)",
    discipline: "Analytical Chemistry Lab",
    setupSummary:
      "Your bench setup photo shows a 50 mL burette clamped vertically above a conical flask containing 25.0 mL HCl and 2 drops of phenolphthalein indicator.",
    contextualNote:
      "Verify no air bubble is trapped in the burette tip below the stopcock before recording the initial meniscus reading at eye level.",
    components: [
      {
        name: "50 mL Glass Burette",
        spec: "0.1 mL graduations",
        usage: "Delivers standardized NaOH titrant drop-by-drop with precise volume tracking."
      },
      {
        name: "25.0 mL Volumetric Pipette",
        spec: "Class A +/-0.03 mL",
        usage: "Transfers an accurate aliquot of unknown HCl analyte into the conical flask."
      },
      {
        name: "Phenolphthalein Indicator",
        spec: "pH 8.2 – 10.0 transition",
        usage: "Signals the endpoint by shifting from colorless to pale persistent pink."
      }
    ],
    steps: [
      "Rinse the burette with distilled water, then condition it with a small amount of standardized NaOH.",
      "Fill the burette, remove any air bubble from the tip, and record the initial lower meniscus reading.",
      "Pipette 25.0 mL of HCl into a clean conical flask and add 2–3 drops of phenolphthalein.",
      "Titrate while swirling until a faint pink color persists for at least 30 seconds.",
      "Perform three concordant trials within 0.10 mL and compute HCl molarity."
    ],
    mistakes: [
      {
        issue: "Flask turned deep magenta instead of faint pink on Trial 1.",
        resolution:
          "Overshot the endpoint by adding NaOH in a stream near neutralization. Slow to single drops and rinse flask walls with distilled water near the end."
      }
    ],
    observations: {
      formula: "M_HCl * V_HCl = M_NaOH * V_NaOH (1:1 stoichiometry, M_NaOH = 0.100 M)",
      rows: [
        { trial: "Concordant Trial 1 (V_NaOH = 24.8 mL)", measured: "0.0992 M", theoretical: "0.1000 M" },
        { trial: "Concordant Trial 2 (V_NaOH = 24.9 mL)", measured: "0.0996 M", theoretical: "0.1000 M" },
        { trial: "Concordant Trial 3 (V_NaOH = 24.8 mL)", measured: "0.0992 M", theoretical: "0.1000 M" }
      ]
    },
    viva: [
      {
        origin: "Experiment Core",
        question: "Why does rinsing the inner walls of the conical flask with distilled water not alter the titration result?",
        answer:
          "Adding distilled water changes solution volume but does not change the number of moles of HCl already pipetted into the flask."
      },
      {
        origin: "From Mistake Journal",
        question: "What causes a deep magenta solution at the end of titration and how does it affect calculated molarity?",
        answer:
          "Overshooting the endpoint adds excess NaOH, inflating the recorded burette volume and falsely increasing the calculated acid molarity."
      }
    ]
  }
};

const RECURRING_GAPS = [
  {
    topic: "Circuit & Pinout Verification Before Power-On",
    score: 78,
    occurrences: "Flagged across 3 of last 5 labs",
    note: "Repeated swapped signal leads or breadboard row shorts; recommend a 30-second continuity check before energizing."
  },
  {
    topic: "Factor-of-2 & Unit Scaling in Formulas",
    score: 62,
    occurrences: "Flagged across 2 of last 5 labs",
    note: "Occasional missed unit conversions (mA vs. A, round-trip time vs. one-way distance)."
  },
  {
    topic: "Instrument Loading & Tolerance Awareness",
    score: 45,
    occurrences: "Flagged in 1 lab + 2 Viva reviews",
    note: "Review how component tolerances and meter internal resistance explain slight deviations from ideal values."
  }
];

let activeProjectKey = "voltage-divider";
let activeTab = "project-selection";
let uploadedPhotoUrl = "";
const checkedSteps = {};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getProject() {
  return PROJECTS[activeProjectKey];
}

function renderPanel() {
  const panel = document.getElementById("sandboxPanel");
  const project = getProject();

  if (activeTab === "project-selection") {
    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 1: Project Selection</h3>
          <p>Upload your project name and bench setup photo to receive immediate contextual guidance.</p>
        </div>
        <span class="comp-spec">${escapeHtml(project.discipline)}</span>
      </div>
      <div class="panel-grid">
        <div class="panel-box">
          <h4>Student Input: Project Name &amp; Setup Photo</h4>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin-top:0;">
            Selected Project: <strong>${escapeHtml(project.title)}</strong>
          </p>
          <div class="upload-zone">
            <div><strong>Upload Setup Photo (Optional Demo)</strong></div>
            <div style="font-size:0.84rem;color:var(--ink-soft);">Select any local image to preview how Lab Partner AI attaches your bench photo.</div>
            <input id="photoUploadInput" type="file" accept="image/*" />
            ${uploadedPhotoUrl ? `<img class="preview-img" src="${uploadedPhotoUrl}" alt="Uploaded lab setup preview" />` : ""}
          </div>
        </div>
        <div class="panel-box">
          <h4>Contextual AI Explanation</h4>
          <p style="margin-top:0;">${escapeHtml(project.setupSummary)}</p>
          <div style="padding:0.75rem;border-radius:8px;background:var(--primary-soft);color:var(--primary-dark);font-size:0.9rem;">
            <strong>Pre-Check Advice:</strong> ${escapeHtml(project.contextualNote)}
          </div>
        </div>
      </div>
    `;

    const input = document.getElementById("photoUploadInput");
    if (input) {
      input.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          uploadedPhotoUrl = String(reader.result || "");
          renderPanel();
        };
        reader.readAsDataURL(file);
      });
    }
    return;
  }

  if (activeTab === "components") {
    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 2: Components</h3>
          <p>Automatically retrieved bill of materials and practical usage guide for ${escapeHtml(project.title)}.</p>
        </div>
      </div>
      <div class="comp-list">
        ${project.components
          .map(
            (c) => `
          <div class="comp-item">
            <strong>${escapeHtml(c.name)}</strong>
            <span class="comp-spec">${escapeHtml(c.spec)}</span>
            <p>${escapeHtml(c.usage)}</p>
          </div>`
          )
          .join("")}
      </div>
    `;
    return;
  }

  if (activeTab === "process") {
    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 3: Process</h3>
          <p>Step-by-step instructions to execute the experiment safely and accurately.</p>
        </div>
      </div>
      <div class="step-list">
        ${project.steps
          .map((step, idx) => {
            const key = `${activeProjectKey}:${idx}`;
            const done = Boolean(checkedSteps[key]);
            return `
              <label class="step-item ${done ? "done" : ""}">
                <input type="checkbox" data-step-idx="${idx}" ${done ? "checked" : ""} />
                <div>
                  <strong>Step ${idx + 1}:</strong> ${escapeHtml(step)}
                </div>
              </label>`;
          })
          .join("")}
      </div>
    `;

    panel.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", (e) => {
        const idx = e.target.getAttribute("data-step-idx");
        checkedSteps[`${activeProjectKey}:${idx}`] = e.target.checked;
        renderPanel();
      });
    });
    return;
  }

  if (activeTab === "mistake-journal") {
    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 4: Mistake Journal</h3>
          <p>Log errors encountered during the lab to get root-cause explanations and save them for Viva prep.</p>
        </div>
      </div>
      <form id="mistakeForm" class="mistake-form">
        <input id="mistakeIssueInput" type="text" placeholder="Describe what went wrong (e.g., Output stayed 0 V after wiring)..." required />
        <textarea id="mistakeResolutionInput" rows="2" placeholder="Optional note or resolution discovered..."></textarea>
        <div>
          <button type="submit" class="btn btn-sm btn-primary">Record in Mistake Journal</button>
        </div>
      </form>
      <div>
        ${project.mistakes
          .map(
            (m) => `
          <div class="mistake-entry">
            <span class="tag-err">Recorded Mistake</span>
            <div><strong>What Happened:</strong> ${escapeHtml(m.issue)}</div>
            <div style="margin-top:0.35rem;color:var(--ink-muted);"><strong>Resolution &amp; Why:</strong> ${escapeHtml(m.resolution)}</div>
          </div>`
          )
          .join("")}
      </div>
    `;

    const form = document.getElementById("mistakeForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const issueEl = document.getElementById("mistakeIssueInput");
      const resEl = document.getElementById("mistakeResolutionInput");
      const issue = issueEl.value.trim();
      if (!issue) return;
      const resolution =
        resEl.value.trim() ||
        "Logged for guided check: verify power rails, pin polarity, and measurement range before re-testing.";
      project.mistakes.unshift({ issue, resolution });
      renderPanel();
    });
    return;
  }

  if (activeTab === "after-lab") {
    const rowsHtml = project.observations.rows
      .map((r) => {
        const mNum = parseFloat(r.measured);
        const tNum = parseFloat(r.theoretical);
        const errPct =
          Number.isFinite(mNum) && Number.isFinite(tNum) && tNum !== 0
            ? `${Math.abs(((mNum - tNum) / tNum) * 100).toFixed(2)}%`
            : "—";
        return `
          <tr>
            <td>${escapeHtml(r.trial)}</td>
            <td>${escapeHtml(r.measured)}</td>
            <td>${escapeHtml(r.theoretical)}</td>
            <td>${escapeHtml(errPct)}</td>
          </tr>`;
      })
      .join("");

    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 5: After Lab</h3>
          <p>Organizes actual bench observations alongside theoretical calculations and percentage error.</p>
        </div>
      </div>
      <div class="panel-box" style="margin-bottom:1rem;">
        <strong>Calculation Formula:</strong> <code>${escapeHtml(project.observations.formula)}</code>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th>Observation Trial</th>
            <th>Actual Measured</th>
            <th>Theoretical Value</th>
            <th>% Error</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
    return;
  }

  if (activeTab === "viva-predictor") {
    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 6: Viva Predictor</h3>
          <p>Generates oral exam questions derived from both the experiment theory and your Mistake Journal entries.</p>
        </div>
      </div>
      <div>
        ${project.viva
          .map(
            (v) => `
          <div class="viva-card">
            <span class="viva-origin">${escapeHtml(v.origin)}</span>
            <div><strong>Q:</strong> ${escapeHtml(v.question)}</div>
            <div class="viva-answer"><strong>Suggested Answer:</strong> ${escapeHtml(v.answer)}</div>
          </div>`
          )
          .join("")}
      </div>
    `;
    return;
  }

  if (activeTab === "personal-progress") {
    panel.innerHTML = `
      <div class="panel-header">
        <div>
          <h3>Module 7: Personal Progress</h3>
          <p>Analyzes patterns across multiple experiments to surface recurring knowledge gaps and focus areas.</p>
        </div>
      </div>
      <div class="panel-box">
        ${RECURRING_GAPS.map(
          (g) => `
          <div class="gap-row">
            <div class="gap-meta">
              <span>${escapeHtml(g.topic)}</span>
              <span>${escapeHtml(g.occurrences)}</span>
            </div>
            <div class="gap-bar-track">
              <div class="gap-bar-fill" style="width:${g.score}%"></div>
            </div>
            <div class="gap-note">${escapeHtml(g.note)}</div>
          </div>`
        ).join("")}
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("sampleProjectSelect");
  const tabBtns = document.querySelectorAll(".tab-btn");

  select.addEventListener("change", (e) => {
    activeProjectKey = e.target.value;
    renderPanel();
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      activeTab = btn.getAttribute("data-tab");
      renderPanel();
    });
  });

  renderPanel();
});
