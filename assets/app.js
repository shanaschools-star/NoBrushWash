/* NoBrushWash Open Research Hub — Interactive Data & Utility Engine */
(function () {
  "use strict";

  // Verified 2026 50-State Touchless Car Wash Dataset sourced from https://nobrushwash.com/data/
  // Columns: name, code, slug, total, h24, under, price, belt ("snow" | "sun" | "mid")
  const STATE_DATA = [
    ["Alabama", "AL", "alabama", 35, 8, 7, 20.01, "sun"],
    ["Alaska", "AK", "alaska", 17, 14, 6, 15.68, "snow"],
    ["Arizona", "AZ", "arizona", 38, 34, 13, 11.24, "sun"],
    ["Arkansas", "AR", "arkansas", 18, 5, 7, 15.94, "sun"],
    ["California", "CA", "california", 57, 17, 12, 13.84, "sun"],
    ["Colorado", "CO", "colorado", 65, 49, 30, 15.97, "snow"],
    ["Connecticut", "CT", "connecticut", 24, 10, 16, 16.22, "snow"],
    ["Delaware", "DE", "delaware", 11, 10, 7, 14.84, "snow"],
    ["Florida", "FL", "florida", 48, 17, 23, 16.52, "sun"],
    ["Georgia", "GA", "georgia", 16, 5, 5, 20.69, "sun"],
    ["Hawaii", "HI", "hawaii", 3, 0, 1, 15.50, "sun"],
    ["Idaho", "ID", "idaho", 21, 7, 8, 15.65, "snow"],
    ["Illinois", "IL", "illinois", 40, 30, 26, 12.26, "snow"],
    ["Indiana", "IN", "indiana", 27, 19, 12, 14.91, "snow"],
    ["Iowa", "IA", "iowa", 43, 29, 12, 15.45, "snow"],
    ["Kansas", "KS", "kansas", 18, 12, 6, 16.50, "mid"],
    ["Kentucky", "KY", "kentucky", 39, 21, 24, 14.06, "mid"],
    ["Louisiana", "LA", "louisiana", 8, 5, 3, 12.67, "sun"],
    ["Maine", "ME", "maine", 21, 10, 5, 16.81, "snow"],
    ["Maryland", "MD", "maryland", 22, 14, 9, 15.28, "mid"],
    ["Massachusetts", "MA", "massachusetts", 58, 29, 39, 16.23, "snow"],
    ["Michigan", "MI", "michigan", 44, 27, 14, 13.89, "snow"],
    ["Minnesota", "MN", "minnesota", 13, 4, 6, 15.56, "snow"],
    ["Mississippi", "MS", "mississippi", 7, 6, 0, 14.12, "sun"],
    ["Missouri", "MO", "missouri", 23, 18, 7, 13.67, "mid"],
    ["Montana", "MT", "montana", 28, 15, 12, 16.00, "snow"],
    ["Nebraska", "NE", "nebraska", 26, 20, 15, 12.56, "snow"],
    ["Nevada", "NV", "nevada", 19, 15, 10, 13.03, "sun"],
    ["New Hampshire", "NH", "new-hampshire", 24, 16, 16, 15.57, "snow"],
    ["New Jersey", "NJ", "new-jersey", 10, 7, 4, 15.95, "snow"],
    ["New Mexico", "NM", "new-mexico", 8, 3, 2, 13.43, "sun"],
    ["New York", "NY", "new-york", 64, 43, 35, 14.81, "snow"],
    ["North Carolina", "NC", "north-carolina", 55, 24, 29, 18.94, "sun"],
    ["North Dakota", "ND", "north-dakota", 11, 7, 4, 13.74, "snow"],
    ["Ohio", "OH", "ohio", 96, 71, 42, 13.84, "snow"],
    ["Oklahoma", "OK", "oklahoma", 30, 23, 13, 16.11, "sun"],
    ["Oregon", "OR", "oregon", 30, 12, 17, 14.75, "mid"],
    ["Pennsylvania", "PA", "pennsylvania", 64, 50, 38, 13.83, "snow"],
    ["Rhode Island", "RI", "rhode-island", 10, 6, 7, 17.00, "snow"],
    ["South Carolina", "SC", "south-carolina", 35, 16, 19, 15.09, "sun"],
    ["South Dakota", "SD", "south-dakota", 15, 11, 9, 17.95, "snow"],
    ["Tennessee", "TN", "tennessee", 27, 14, 12, 15.52, "sun"],
    ["Texas", "TX", "texas", 67, 40, 21, 14.75, "sun"],
    ["Utah", "UT", "utah", 32, 19, 16, 13.14, "snow"],
    ["Vermont", "VT", "vermont", 10, 7, 7, 12.28, "snow"],
    ["Virginia", "VA", "virginia", 35, 20, 14, 16.18, "mid"],
    ["Washington", "WA", "washington", 66, 34, 27, 15.69, "mid"],
    ["West Virginia", "WV", "west-virginia", 7, 3, 1, 10.80, "snow"],
    ["Wisconsin", "WI", "wisconsin", 19, 11, 7, 13.59, "snow"],
    ["Wyoming", "WY", "wyoming", 10, 8, 1, 13.18, "snow"]
  ];

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // Paint & Finish Safety Selector
  const PAINT_PROFILES = {
    clearcoat: {
      badge: "Recommended: Verified Touchless",
      pillClass: "pill-green",
      title: "New Paint, Dark Clearcoat & Black Vehicles",
      score: 96,
      summary: "Black and dark metallic clearcoats show micro-marring immediately. Spinning cloth tunnels retain grit from prior muddy trucks and drag it across your paint. A true two-step touchless bay (alkaline pre-soak + 1,000–1,200 PSI oscillating jets) removes traffic film with zero physical contact.",
      tips: [
        "Verify the overhead bay sign explicitly reads Touchless / Touch-Free — never assume at Hybrid gas stations.",
        "Always select a package with RO (Reverse Osmosis) spot-free rinse to avoid mineral etching on hot dark panels.",
        "Pair with an annual light polish or spray sealant for easier water shedding."
      ]
    },
    ceramic: {
      badge: "Safe With One Key Rule",
      pillClass: "pill-blue",
      title: "Ceramic-Coated Vehicles",
      score: 92,
      summary: "Physically, a no-brush wash is far safer for ceramic coatings than any soft-touch tunnel because zero brushes abrade the SiO2 layer. High-pH winter presoaks will not strip a cured true ceramic coating, though frequent harsh detergents can temporarily clog hydrophobicity.",
      tips: [
        "SKIP the cheap spray-on kiosk wax/protectant — it leaves a temporary polymer film that masks your ceramic's crisp beading.",
        "Choose a wash tier focused on Pre-Soak, High-Pressure Rinse, Undercarriage, and Spot-Free RO Rinse.",
        "Every 4–6 washes, do a pH-neutral contact wash or SiO2 topper to restore maximum slickness."
      ]
    },
    ppf: {
      badge: "Ideal Zero-Friction Option",
      pillClass: "pill-green",
      title: "PPF (Paint Protection Film) & Matte Wraps",
      score: 94,
      summary: "Matte and satin wraps cannot be machine-polished if a brush tunnel swirls them — damage is permanent. Touchless bays avoid brush abrasion completely, keeping matte clear vinyl uniform and protecting PPF seams from aggressive cloth whip.",
      tips: [
        "Avoid glossy spray-wax or 'ceramic shine' kiosk tiers on matte/satin finishes — they create uneven glossy patches.",
        "If your PPF has freshly lifted corners, stay out of high-pressure jets until edges are resealed.",
        "Use undercarriage + spot-free rinse packages only when washing matte vehicles."
      ]
    },
    salt: {
      badge: "Essential Winter Defense",
      pillClass: "pill-green",
      title: "Winter Road Salt & Magnesium Chloride Brine",
      score: 98,
      summary: "In Snow-Belt states (OH, PA, NY, MI, MA, CO, IL), liquid road brine creeps into rocker panels, brake lines, and subframes. A touchless bay with floor-mounted undercarriage jets blasts corrosive salt out without grinding icy road grit across your doors.",
      tips: [
        "Wash every 7–10 days during active salting, especially when temperatures rise above 32°F (salt accelerates rust when wet).",
        "Confirm the wash menu specifically includes Undercarriage / Chassis Flush (676 of 1,514 US bays offer it).",
        "Run door handles and seals dry briefly if temperatures are below freezing after exiting."
      ]
    },
    mud: {
      badge: "Use Pre-Rinse First",
      pillClass: "pill-amber",
      title: "Heavy Dried Mud, Clay & Baked Bug Guts",
      score: 68,
      summary: "Touchless washes rely on chemistry and water pressure alone, so they struggle with thick caked-on off-road mud, road tar, and baked-on highway insects. Going straight into an automatic touchless bay often leaves a faint shadow behind.",
      tips: [
        "Spend 2 minutes in a self-serve pressure wand bay first to knock off thick mud chunks and wheel-well buildup.",
        "Then pull into the Verified Touchless bay for uniform pre-soak chemistry and spot-free rinse.",
        "For hardened tar or tree sap, apply a dedicated citrus tar remover before rinsing."
      ]
    }
  };

  const tabBtns = document.querySelectorAll("[data-paint-tab]");
  const resultEl = document.getElementById("paint-result");
  function renderPaintProfile(key) {
    if (!resultEl || !PAINT_PROFILES[key]) return;
    const p = PAINT_PROFILES[key];
    resultEl.innerHTML =
      '<div>' +
        '<span class="pill ' + p.pillClass + '">' + p.badge + '</span>' +
        '<h3 style="margin:12px 0 8px;">' + p.title + '</h3>' +
        '<p style="margin:0 0 12px;color:#475569;">' + p.summary + '</p>' +
        '<ul style="margin:0;padding-left:18px;color:#334155;font-size:0.93rem;">' +
          p.tips.map(function (t) { return '<li style="margin-bottom:5px;">' + t + '</li>'; }).join("") +
        '</ul>' +
      '</div>' +
      '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:18px;">' +
        '<div style="font-size:0.75rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#64748b;">Touchless Fit Score</div>' +
        '<div style="font-size:2.4rem;font-weight:800;color:#0f172a;line-height:1.1;margin-top:4px;">' + p.score + '<span style="font-size:1rem;color:#64748b;">/100</span></div>' +
        '<div class="score-meter"><div class="score-fill" style="width:' + p.score + '%"></div></div>' +
        '<div style="font-size:0.8rem;color:#475569;margin-bottom:14px;">Based on clearcoat safety, chemical compatibility &amp; rinse quality.</div>' +
        '<a href="https://nobrushwash.com/" class="btn btn-dark" style="width:100%;font-size:0.86rem;padding:10px 14px;">Find Verified Bays Near You →</a>' +
      '</div>';
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tabBtns.forEach(function (b) { b.classList.remove("active"); b.setAttribute("aria-selected", "false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderPaintProfile(btn.getAttribute("data-paint-tab"));
    });
  });
  if (resultEl) renderPaintProfile("clearcoat");

  // Interactive 50-State Data Explorer + SVG Bar Chart
  const tableBody = document.getElementById("state-table-body");
  const searchInput = document.getElementById("state-search");
  const filterBtns = document.querySelectorAll("[data-state-filter]");
  const countEl = document.getElementById("state-count");
  const chartContainer = document.getElementById("price-chart");

  let activeFilter = "all";
  let sortCol = "total";
  let sortDir = "desc";

  function getFilteredStates() {
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    return STATE_DATA.filter(function (row) {
      const name = row[0].toLowerCase();
      const code = row[1].toLowerCase();
      const total = row[3];
      const h24 = row[4];
      const price = row[6];
      const belt = row[7];

      if (q && name.indexOf(q) === -1 && code.indexOf(q) === -1) return false;
      if (activeFilter === "snow" && belt !== "snow") return false;
      if (activeFilter === "sun" && belt !== "sun") return false;
      if (activeFilter === "cheap" && price >= 13.5) return false;
      if (activeFilter === "h24" && (total === 0 || (h24 / total) < 0.7)) return false;
      return true;
    }).sort(function (a, b) {
      const map = { name: 0, total: 3, h24: 4, under: 5, price: 6 };
      const idx = map[sortCol];
      if (sortCol === "name") {
        return sortDir === "asc" ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]);
      }
      return sortDir === "asc" ? a[idx] - b[idx] : b[idx] - a[idx];
    });
  }

  function renderStateTable() {
    if (!tableBody) return;
    const rows = getFilteredStates();
    if (countEl) {
      countEl.textContent = "Showing " + rows.length + " of 50 US states";
    }
    if (rows.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#64748b;padding:24px;">No matching states. Try searching a full state name or 2-letter code like OH or TX.</td></tr>';
      return;
    }
    tableBody.innerHTML = rows.map(function (r) {
      const pct24 = r[3] > 0 ? Math.round((r[4] / r[3]) * 100) : 0;
      const diff = r[6] - 15.24;
      const diffLabel = diff <= -0.5 ? "pill-green" : (diff >= 1.0 ? "pill-rose" : "pill-blue");
      const diffText = (diff > 0 ? "+" : "") + "$" + diff.toFixed(2);
      return (
        '<tr>' +
          '<td><a href="https://nobrushwash.com/' + r[2] + '/" style="font-weight:700;text-decoration:none;">' + r[0] + '</a><span class="state-code">' + r[1] + '</span></td>' +
          '<td class="num"><strong>' + r[3] + '</strong></td>' +
          '<td class="num">' + r[4] + ' <span style="color:#64748b;font-size:0.78rem;">(' + pct24 + '%)</span></td>' +
          '<td class="num">' + r[5] + '</td>' +
          '<td class="num"><strong>$' + r[6].toFixed(2) + '</strong></td>' +
          '<td class="num"><span class="pill ' + diffLabel + '">' + diffText + ' vs avg</span></td>' +
        '</tr>'
      );
    }).join("");
  }

  function renderPriceChart() {
    if (!chartContainer) return;
    const cheapest = STATE_DATA.slice().sort(function (a, b) { return a[6] - b[6]; }).slice(0, 5);
    const priciest = STATE_DATA.slice().sort(function (a, b) { return b[6] - a[6]; }).slice(0, 5).reverse();
    const combined = cheapest.concat(priciest);
    const maxVal = 22;

    const bars = combined.map(function (r, i) {
      const y = 26 + i * 31;
      const w = Math.round((r[6] / maxVal) * 430);
      const isLow = i < 5;
      const fill = isLow ? "#059669" : "#2563eb";
      return (
        '<text x="135" y="' + (y + 15) + '" text-anchor="end" font-size="12.5" font-weight="600" fill="#1e293b">' + r[0] + ' (' + r[1] + ')</text>' +
        '<rect x="148" y="' + y + '" width="430" height="20" rx="5" fill="#f1f5f9"/>' +
        '<rect x="148" y="' + y + '" width="' + w + '" height="20" rx="5" fill="' + fill + '"/>' +
        '<text x="' + (156 + w) + '" y="' + (y + 15) + '" font-size="12" font-weight="700" fill="#0f172a">$' + r[6].toFixed(2) + '</text>'
      );
    }).join("");

    const avgX = 148 + Math.round((15.24 / maxVal) * 430);
    chartContainer.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<h3 style="margin:0;font-size:1.05rem;">5 Cheapest vs. 5 Most Expensive States (Avg Single Touchless Wash, 2026)</h3>' +
        '<span style="font-size:0.78rem;color:#64748b;">Dashed line = $15.24 US Mean</span>' +
      '</div>' +
      '<svg viewBox="0 0 660 355" width="100%" role="img" aria-label="Bar chart comparing the 5 cheapest and 5 most expensive US states for touchless car washes">' +
        bars +
        '<line x1="' + avgX + '" y1="16" x2="' + avgX + '" y2="338" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="4 4"/>' +
        '<text x="' + avgX + '" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">US Avg $15.24</text>' +
      '</svg>' +
      '<div style="display:flex;gap:16px;font-size:0.78rem;color:#475569;margin-top:6px;">' +
        '<span><strong style="color:#059669;">■</strong> Lowest average states</span>' +
        '<span><strong style="color:#2563eb;">■</strong> Highest average states</span>' +
        '<span>Source: <a href="https://nobrushwash.com/data/">NoBrushWash 2026 Dataset</a></span>' +
      '</div>';
  }

  if (searchInput) searchInput.addEventListener("input", renderStateTable);
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-state-filter");
      renderStateTable();
    });
  });

  document.querySelectorAll("thead th.sortable").forEach(function (th) {
    th.addEventListener("click", function () {
      const col = th.getAttribute("data-sort");
      if (sortCol === col) {
        sortDir = sortDir === "asc" ? "desc" : "asc";
      } else {
        sortCol = col;
        sortDir = col === "name" || col === "price" ? "asc" : "desc";
      }
      renderStateTable();
    });
  });

  renderPriceChart();
  renderStateTable();

  // Interactive Unlimited Pass Break-Even Calculator
  const presetEl = document.getElementById("calc-state");
  const singleEl = document.getElementById("calc-single");
  const passEl = document.getElementById("calc-pass");
  const freqEl = document.getElementById("calc-freq");
  const freqOut = document.getElementById("calc-freq-label");
  const diffOut = document.getElementById("calc-annual-diff");
  const beOut = document.getElementById("calc-breakeven");
  const perWashOut = document.getElementById("calc-effective");
  const payYearOut = document.getElementById("calc-pay-year");
  const passYearOut = document.getElementById("calc-pass-year");
  const verdictOut = document.getElementById("calc-verdict");

  if (presetEl) {
    const optDefault = document.createElement("option");
    optDefault.value = "15.24";
    optDefault.textContent = "US National Average ($15.24)";
    presetEl.appendChild(optDefault);
    STATE_DATA.forEach(function (r) {
      const opt = document.createElement("option");
      opt.value = r[6].toFixed(2);
      opt.textContent = r[0] + " — $" + r[6].toFixed(2) + " avg";
      presetEl.appendChild(opt);
    });
    presetEl.addEventListener("change", function () {
      if (singleEl) singleEl.value = presetEl.value;
      updateCalc();
    });
  }

  function updateCalc() {
    if (!singleEl || !passEl || !freqEl || !diffOut) return;
    const single = Math.max(1, parseFloat(singleEl.value) || 15.24);
    const pass = Math.max(1, parseFloat(passEl.value) || 29.95);
    const freq = Math.max(1, parseInt(freqEl.value, 10) || 4);

    const breakEven = Math.ceil(pass / single);
    const payYear = single * freq * 12;
    const passYear = pass * 12;
    const diff = payYear - passYear;
    const effective = pass / freq;

    if (freqOut) freqOut.textContent = freq + " washes / mo";
    if (beOut) beOut.textContent = breakEven + "× / mo";
    if (perWashOut) perWashOut.textContent = "$" + effective.toFixed(2);
    if (payYearOut) payYearOut.textContent = "$" + Math.round(payYear);
    if (passYearOut) passYearOut.textContent = "$" + Math.round(passYear);

    if (diff >= 0) {
      diffOut.textContent = "Save $" + Math.round(diff) + "/yr";
      diffOut.classList.remove("warn");
      if (verdictOut) {
        verdictOut.textContent = "The unlimited pass pays off! At " + freq + " washes/month, your effective cost drops to $" + effective.toFixed(2) + " per wash (break-even is " + breakEven + " washes/month).";
      }
    } else {
      diffOut.textContent = "Overpay $" + Math.round(Math.abs(diff)) + "/yr";
      diffOut.classList.add("warn");
      if (verdictOut) {
        verdictOut.textContent = "Pay per wash instead. You need at least " + breakEven + " washes/month for a $" + pass.toFixed(2) + " pass to beat paying $" + single.toFixed(2) + " individually.";
      }
    }
  }

  [singleEl, passEl, freqEl].forEach(function (el) {
    if (el) el.addEventListener("input", updateCalc);
  });
  updateCalc();

  // Interactive Spot-Check Bay Verification Checklist
  const checks = document.querySelectorAll(".bay-check");
  const checkScoreEl = document.getElementById("check-score");
  const checkStatusEl = document.getElementById("check-status");
  function updateChecklist() {
    if (!checks.length || !checkScoreEl) return;
    let count = 0;
    const saved = {};
    checks.forEach(function (cb) {
      if (cb.checked) count++;
      saved[cb.id] = cb.checked;
    });
    try { localStorage.setItem("nbw_bay_checks", JSON.stringify(saved)); } catch (e) {}
    checkScoreEl.textContent = count + " / " + checks.length + " Verified";
    if (checkStatusEl) {
      if (count >= 5) {
        checkStatusEl.className = "pill pill-green";
        checkStatusEl.textContent = "Safe — True Touchless Bay Confirmed";
      } else if (count >= 3) {
        checkStatusEl.className = "pill pill-amber";
        checkStatusEl.textContent = "Verify Overhead Signs Before Paying";
      } else {
        checkStatusEl.className = "pill pill-rose";
        checkStatusEl.textContent = "Keep Checking — Risk of Hybrid/Brush Lane";
      }
    }
  }

  if (checks.length) {
    try {
      const saved = JSON.parse(localStorage.getItem("nbw_bay_checks") || "{}");
      checks.forEach(function (cb) {
        if (saved[cb.id]) cb.checked = true;
      });
    } catch (e) {}
    checks.forEach(function (cb) { cb.addEventListener("change", updateChecklist); });
    updateChecklist();
  }
})();
