const reportData = {
  retailPulse: [
    { period: "Jan–Feb", value: 2.8 },
    { period: "Mar", value: 1.7 },
    { period: "Apr", value: 0.2 },
    { period: "May", value: -0.6 },
    { period: "Jun", value: 1.0 },
    { period: "Jul", value: 0.6 },
  ],
  retailGrowth: [
    { period: "2019", totalRetail: 8.0, onlineGoods: 19.5 },
    { period: "2020", totalRetail: -3.9, onlineGoods: 14.8 },
    { period: "2021", totalRetail: 12.5, onlineGoods: 12.0 },
    { period: "2022", totalRetail: -0.2, onlineGoods: 6.2 },
    { period: "2023", totalRetail: 7.2, onlineGoods: 8.4 },
    { period: "2024", totalRetail: 3.5, onlineGoods: 6.5 },
    { period: "2025", totalRetail: 3.7, onlineGoods: 5.2 },
    { period: "2026\nJan–Jul", totalRetail: 1.2, onlineGoods: 4.6 },
  ],
  categories: [
    { name: "Communication equipment", value: 20.4 },
    { name: "Culture & office", value: 7.4 },
    { name: "Cosmetics", value: 6.8 },
    { name: "Tobacco & liquor", value: 6.0 },
    { name: "Food", value: 5.3 },
    { name: "Daily necessities", value: 1.8 },
    { name: "Catering", value: 1.4 },
    { name: "Clothing", value: -1.0 },
    { name: "Home appliances", value: -1.9 },
    { name: "Fuel", value: -7.6 },
    { name: "Furniture", value: -8.8 },
    { name: "Jewelry", value: -10.1 },
    { name: "Sports & recreation", value: -10.6 },
    { name: "Building materials", value: -14.2 },
    { name: "Motor vehicles", value: -17.0 },
  ],
  spendingRate: [
    { period: "H1 2025", value: 65.52, realIncome: 5.4, realSpend: 5.3 },
    { period: "H1 2026", value: 64.56, realIncome: 4.2, realSpend: 2.7 },
  ],
  macro: [
    { name: "Fixed-asset investment", baseline: -3.8, current: -6.7 },
    { name: "Ex-property investment", baseline: -0.5, current: -3.7 },
    { name: "Private investment", baseline: -6.4, current: -9.4 },
    { name: "Property investment", baseline: -17.2, current: -19.2 },
    { name: "New-home sales value", baseline: -12.6, current: -13.1 },
  ],
  platforms: [
    { name: "PDD transaction services", value: 19.9, group: "Transaction / convenience" },
    { name: "JD marketplace & marketing", value: 8.3, group: "Merchant monetization" },
    { name: "Meituan merchant services", value: 3.5, group: "Merchant monetization" },
    { name: "PDD online marketing", value: 2.5, group: "Merchant monetization" },
    { name: "Alibaba CMR, like-for-like", value: 1.0, group: "Merchant monetization" },
    { name: "Meituan core local commerce", value: 0.1, group: "Group / core" },
  ],
};

const scenarios = {
  base: {
    timing: "Late 2026–H1 2027",
    title: "Weak growth stabilizes before it accelerates",
    body:
      "Retail remains soft through year-end as the 2025 subsidy base and property drag wash through. Services and online goods keep gaining share; platform margins stabilize ahead of volumes.",
    retail: "~1–3% YoY",
    online: "~4–7% YoY",
    catalyst: "Income support + easier base",
    proof: [
      "Retail ex-auto holds above 2% while the auto drag narrows.",
      "Online goods remain above total goods retail for three more prints.",
      "Private investment stops worsening even before property turns.",
    ],
  },
  down: {
    timing: "Bottom pushed beyond mid-2027",
    title: "The property shock overwhelms targeted support",
    body:
      "Home sales and private investment continue to contract at double-digit rates. Households raise saving further, trade-in categories roll over, and platform price competition returns as firms chase scarce demand.",
    retail: "≤1% YoY",
    online: "~2–4% YoY",
    catalyst: "Property + labor shock",
    proof: [
      "Retail ex-auto drops below 1% and services growth falls below goods.",
      "The household spending rate declines again in the Q3 survey.",
      "Property sales and private investment declines re-accelerate together.",
    ],
  },
  up: {
    timing: "Turn visible in Q4 2026",
    title: "Income support broadens the recovery beyond subsidies",
    body:
      "Direct household support, easier credit, and a shallower property drag lift discretionary categories. Merchant advertising demand follows transaction growth, allowing platforms to grow without restarting subsidy losses.",
    retail: ">3% YoY",
    online: ">7% YoY",
    catalyst: "Broad fiscal + confidence turn",
    proof: [
      "At least two non-subsidy discretionary categories grow above 5%.",
      "Consumption expenditure again matches or exceeds income growth.",
      "Platform monetization accelerates while promotion intensity stays disciplined.",
    ],
  },
};

const chartNodes = {
  hero: document.getElementById("heroSpark"),
  growth: document.getElementById("growthChart"),
  category: document.getElementById("categoryChart"),
  propensity: document.getElementById("propensityChart"),
  macro: document.getElementById("macroChart"),
  platform: document.getElementById("platformChart"),
};

const charts = Object.fromEntries(
  Object.entries(chartNodes).map(([key, node]) => [key, echarts.init(node, null, { renderer: "svg" })]),
);

const visibleGrowthSeries = new Set(["Total retail", "Online goods"]);

function theme() {
  const dark = document.documentElement.dataset.theme === "dark";
  return {
    dark,
    text: dark ? "#EEF1F5" : "#17202D",
    muted: dark ? "#939EAA" : "#687381",
    line: dark ? "#303846" : "#D8CCBC",
    lineStrong: dark ? "#495362" : "#BCAE9C",
    surface: dark ? "#141A23" : "#FFFAF3",
    copper: dark ? "#D4935A" : "#B5651D",
    sky: dark ? "#8FC0E4" : "#6FA8D4",
    green: dark ? "#6FC97E" : "#4CAE5C",
    slate: dark ? "#919BA8" : "#7B8794",
    plum: dark ? "#C189C4" : "#9D5BA1",
    mustard: dark ? "#EAC95C" : "#E2A53D",
    brick: dark ? "#D9817B" : "#C0524B",
    ink: dark ? "#E5EAF2" : "#2E3A52",
    tooltip: dark ? "#202938" : "#17202D",
  };
}

function axisBase(overrides = {}) {
  const t = theme();
  return {
    axisLine: { lineStyle: { color: t.lineStrong } },
    axisTick: { show: false },
    axisLabel: { color: t.muted, fontFamily: "Inter", fontSize: 11 },
    splitLine: { lineStyle: { color: t.line, width: 1 } },
    ...overrides,
  };
}

function tooltipBase() {
  const t = theme();
  return {
    backgroundColor: t.tooltip,
    borderWidth: 0,
    padding: [10, 12],
    textStyle: { color: "#F6F3ED", fontFamily: "Inter", fontSize: 12 },
    extraCssText: "box-shadow:0 12px 36px rgba(0,0,0,.24);border-radius:3px;",
  };
}

function renderHero() {
  const t = theme();
  const rows = reportData.retailPulse;
  charts.hero.setOption(
    {
      animation: false,
      backgroundColor: "transparent",
      grid: { left: 36, right: 18, top: 22, bottom: 30 },
      tooltip: {
        ...tooltipBase(),
        trigger: "axis",
        valueFormatter: (value) => `${Number(value).toFixed(1)}%`,
      },
      xAxis: axisBase({
        type: "category",
        data: rows.map((row) => row.period),
        boundaryGap: false,
        splitLine: { show: false },
      }),
      yAxis: axisBase({
        type: "value",
        min: -1,
        max: 4,
        axisLabel: { color: t.muted, fontSize: 10, formatter: "{value}%" },
      }),
      series: [
        {
          name: "Total retail YoY",
          type: "line",
          data: rows.map((row) => row.value),
          symbol: "circle",
          symbolSize: 7,
          smooth: 0.2,
          lineStyle: { width: 3, color: t.copper },
          itemStyle: { color: t.copper },
          areaStyle: { color: t.copper, opacity: 0.08 },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: t.lineStrong, type: "dashed", width: 1 },
            label: { show: false },
            data: [{ yAxis: 0 }],
          },
        },
      ],
    },
    true,
  );
}

function buildGrowthLegend() {
  const legend = document.getElementById("growthLegend");
  const t = theme();
  const entries = [
    ["Total retail", t.copper],
    ["Online goods", t.sky],
  ];
  legend.innerHTML = "";
  for (const [name, color] of entries) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.style.setProperty("--legend-color", color);
    button.setAttribute("aria-pressed", String(visibleGrowthSeries.has(name)));
    button.addEventListener("click", () => {
      if (visibleGrowthSeries.has(name) && visibleGrowthSeries.size > 1) visibleGrowthSeries.delete(name);
      else visibleGrowthSeries.add(name);
      buildGrowthLegend();
      renderGrowth();
    });
    legend.appendChild(button);
  }
}

function renderGrowth() {
  const t = theme();
  const rows = reportData.retailGrowth;
  const allSeries = [
    {
      name: "Total retail",
      data: rows.map((row) => row.totalRetail),
      color: t.copper,
      symbol: "circle",
    },
    {
      name: "Online goods",
      data: rows.map((row) => row.onlineGoods),
      color: t.sky,
      symbol: "diamond",
    },
  ];
  charts.growth.setOption(
    {
      animationDurationUpdate: 260,
      backgroundColor: "transparent",
      grid: { left: 58, right: 32, top: 20, bottom: 62 },
      tooltip: {
        ...tooltipBase(),
        trigger: "axis",
        valueFormatter: (value) => `${Number(value).toFixed(1)}%`,
      },
      xAxis: axisBase({
        type: "category",
        data: rows.map((row) => row.period),
        boundaryGap: false,
        splitLine: { show: false },
        axisLabel: { color: t.muted, fontSize: 11, lineHeight: 15 },
      }),
      yAxis: axisBase({
        type: "value",
        min: -5,
        max: 22,
        name: "Year-on-year growth (%)",
        nameLocation: "middle",
        nameGap: 42,
        nameTextStyle: { color: t.muted, fontSize: 11 },
        axisLabel: { color: t.muted, fontSize: 11, formatter: "{value}%" },
      }),
      series: allSeries
        .filter((series) => visibleGrowthSeries.has(series.name))
        .map((series) => ({
          name: series.name,
          type: "line",
          data: series.data,
          smooth: 0.22,
          symbol: series.symbol,
          symbolSize: 8,
          showSymbol: true,
          lineStyle: { width: 3, color: series.color },
          itemStyle: { color: series.color, borderColor: t.surface, borderWidth: 2 },
          endLabel: {
            show: true,
            color: series.color,
            formatter: ({ value }) => `${Number(value).toFixed(1)}%`,
            fontWeight: 600,
            fontSize: 11,
          },
          labelLayout: { moveOverlap: "shiftY" },
          markLine:
            series.name === "Total retail"
              ? {
                  silent: true,
                  symbol: "none",
                  lineStyle: { color: t.lineStrong, type: "dashed", width: 1 },
                  label: { show: false },
                  data: [{ yAxis: 0 }],
                }
              : undefined,
        })),
    },
    true,
  );
}

function renderCategory() {
  const t = theme();
  const rows = [...reportData.categories].sort((a, b) => a.value - b.value);
  charts.category.setOption(
    {
      animation: false,
      backgroundColor: "transparent",
      grid: { left: 154, right: 40, top: 16, bottom: 40 },
      tooltip: {
        ...tooltipBase(),
        trigger: "item",
        formatter: ({ name, value }) => `${name}<br/><strong>${Number(value) > 0 ? "+" : ""}${Number(value).toFixed(1)}%</strong> YoY`,
      },
      xAxis: axisBase({
        type: "value",
        min: -20,
        max: 25,
        name: "YoY growth (%)",
        nameLocation: "middle",
        nameGap: 28,
        nameTextStyle: { color: t.muted, fontSize: 10 },
        axisLabel: { color: t.muted, fontSize: 10, formatter: "{value}%" },
      }),
      yAxis: axisBase({
        type: "category",
        data: rows.map((row) => row.name),
        splitLine: { show: false },
        axisLabel: { color: t.muted, fontSize: 10, width: 134, overflow: "truncate" },
      }),
      series: [
        {
          type: "bar",
          data: rows.map((row) => ({
            value: row.value,
            itemStyle: { color: row.value >= 0 ? t.copper : t.brick },
            label: { position: row.value >= 0 ? "right" : "left" },
          })),
          barWidth: 12,
          label: {
            show: true,
            position: "right",
            color: t.text,
            fontSize: 10,
            formatter: ({ value }) => `${value > 0 ? "+" : ""}${Number(value).toFixed(1)}%`,
          },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: t.lineStrong, width: 1 },
            label: { show: false },
            data: [{ xAxis: 0 }],
          },
        },
      ],
    },
    true,
  );
}

function renderPropensity() {
  const t = theme();
  const rows = reportData.spendingRate;
  charts.propensity.setOption(
    {
      animation: false,
      backgroundColor: "transparent",
      grid: { left: 86, right: 56, top: 36, bottom: 62 },
      tooltip: {
        ...tooltipBase(),
        trigger: "item",
        formatter: ({ dataIndex }) => {
          const row = rows[dataIndex];
          return `${row.period}<br/><strong>${row.value.toFixed(1)}%</strong> spending / income<br/>Real income +${row.realIncome.toFixed(1)}%<br/>Real spending +${row.realSpend.toFixed(1)}%`;
        },
      },
      xAxis: axisBase({
        type: "value",
        min: 60,
        max: 68,
        interval: 2,
        name: "Consumption expenditure / disposable income (%)",
        nameLocation: "middle",
        nameGap: 36,
        nameTextStyle: { color: t.muted, fontSize: 10 },
        axisLabel: { color: t.muted, fontSize: 10, formatter: "{value}%" },
      }),
      yAxis: axisBase({
        type: "category",
        data: rows.map((row) => row.period),
        splitLine: { show: false },
        axisLabel: { color: t.text, fontSize: 11, fontWeight: 600 },
      }),
      series: [
        {
          type: "line",
          data: rows.map((row, index) => [row.value, index]),
          symbol: "none",
          lineStyle: { color: t.lineStrong, width: 3 },
          silent: true,
        },
        {
          type: "scatter",
          data: rows.map((row, index) => ({ value: [row.value, index], itemStyle: { color: index === 0 ? t.sky : t.copper } })),
          symbol: "circle",
          symbolSize: 22,
          label: {
            show: true,
            position: "right",
            distance: 10,
            color: t.text,
            fontWeight: 700,
            formatter: ({ value }) => `${Number(value[0]).toFixed(1)}%`,
          },
        },
      ],
      graphic: [
        {
          type: "text",
          right: 26,
          top: 12,
          style: { text: "−1.0 pp", fill: t.brick, font: "600 13px Inter" },
        },
      ],
    },
    true,
  );
}

function renderMacro() {
  const t = theme();
  const inInkSection = true;
  const text = inInkSection ? "#EDF0F5" : t.text;
  const muted = inInkSection ? "#AAB4C1" : t.muted;
  const line = inInkSection ? "#303846" : t.line;
  const rows = reportData.macro;
  charts.macro.setOption(
    {
      animation: false,
      backgroundColor: "transparent",
      grid: { left: 168, right: 36, top: 42, bottom: 48 },
      legend: {
        top: 0,
        right: 26,
        itemWidth: 14,
        itemHeight: 7,
        textStyle: { color: muted, fontSize: 10 },
        data: ["2025 full year", "2026 Jan–Jul"],
      },
      tooltip: {
        ...tooltipBase(),
        trigger: "axis",
        axisPointer: { type: "shadow" },
        valueFormatter: (value) => `${Number(value).toFixed(1)}%`,
      },
      xAxis: {
        type: "value",
        min: -22,
        max: 2,
        axisLine: { lineStyle: { color: "#4D5867" } },
        axisTick: { show: false },
        axisLabel: { color: muted, fontSize: 10, formatter: "{value}%" },
        splitLine: { lineStyle: { color: line } },
      },
      yAxis: {
        type: "category",
        data: rows.map((row) => row.name),
        axisLine: { lineStyle: { color: "#4D5867" } },
        axisTick: { show: false },
        axisLabel: { color: text, fontSize: 10, width: 146, overflow: "truncate" },
        splitLine: { show: false },
      },
      series: [
        {
          name: "2025 full year",
          type: "bar",
          data: rows.map((row) => row.baseline),
          barWidth: 12,
          itemStyle: { color: "#7B8794" },
        },
        {
          name: "2026 Jan–Jul",
          type: "bar",
          data: rows.map((row) => row.current),
          barWidth: 12,
          itemStyle: { color: "#D9817B" },
          label: {
            show: true,
            position: "left",
            color: "#EDF0F5",
            fontSize: 10,
            formatter: ({ value }) => `${Number(value).toFixed(1)}%`,
          },
        },
      ],
    },
    true,
  );
}

function renderPlatform() {
  const rows = [...reportData.platforms].sort((a, b) => a.value - b.value);
  charts.platform.setOption(
    {
      animation: false,
      backgroundColor: "transparent",
      grid: { left: 166, right: 52, top: 32, bottom: 42 },
      tooltip: {
        ...tooltipBase(),
        trigger: "item",
        formatter: ({ name, value, data }) => `${name}<br/><strong>${Number(value) > 0 ? "+" : ""}${Number(value).toFixed(1)}%</strong> YoY<br/>${data.group}`,
      },
      xAxis: {
        type: "value",
        min: 0,
        max: 22,
        axisLine: { lineStyle: { color: "#4D5867" } },
        axisTick: { show: false },
        axisLabel: { color: "#AAB4C1", fontSize: 10, formatter: "{value}%" },
        splitLine: { lineStyle: { color: "#303846" } },
      },
      yAxis: {
        type: "category",
        data: rows.map((row) => row.name),
        axisLine: { lineStyle: { color: "#4D5867" } },
        axisTick: { show: false },
        axisLabel: { color: "#C5CDD7", fontSize: 10, width: 148, overflow: "truncate" },
        splitLine: { show: false },
      },
      series: [
        {
          type: "bar",
          data: rows.map((row) => ({
            value: row.value,
            group: row.group,
            itemStyle: { color: row.group === "Transaction / convenience" ? "#D4935A" : row.group === "Merchant monetization" ? "#8FC0E4" : "#919BA8" },
            label: { position: row.value >= 0 ? "right" : "left" },
          })),
          barWidth: 16,
          label: {
            show: true,
            position: "right",
            color: "#EDF0F5",
            fontSize: 10,
            formatter: ({ value }) => `${value > 0 ? "+" : ""}${Number(value).toFixed(1)}%`,
          },
          markLine: {
            silent: true,
            symbol: "none",
            lineStyle: { color: "#4D5867", width: 1 },
            label: { show: false },
            data: [{ xAxis: 0 }],
          },
        },
      ],
    },
    true,
  );
}

function renderAllCharts() {
  renderHero();
  buildGrowthLegend();
  renderGrowth();
  renderCategory();
  renderPropensity();
  renderMacro();
  renderPlatform();
}

function setTheme(nextTheme, persist = true) {
  document.documentElement.dataset.theme = nextTheme;
  const toggle = document.getElementById("themeToggle");
  toggle.setAttribute("aria-label", `Switch to ${nextTheme === "light" ? "dark" : "light"} theme`);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", nextTheme === "light" ? "#f7f1e8" : "#0d1118");
  if (persist) localStorage.setItem("china-consumer-theme", nextTheme);
  renderAllCharts();
}

function bindTheme() {
  const stored = localStorage.getItem("china-consumer-theme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  setTheme(stored || preferred, false);
  document.getElementById("themeToggle").addEventListener("click", () => {
    setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });
}

function bindScenarios() {
  const buttons = document.querySelectorAll("[data-scenario]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const scenario = scenarios[button.dataset.scenario];
      for (const peer of buttons) peer.setAttribute("aria-selected", String(peer === button));
      document.getElementById("scenarioTiming").textContent = scenario.timing;
      document.getElementById("scenarioTitle").textContent = scenario.title;
      document.getElementById("scenarioBody").textContent = scenario.body;
      document.getElementById("scenarioRetail").textContent = scenario.retail;
      document.getElementById("scenarioOnline").textContent = scenario.online;
      document.getElementById("scenarioCatalyst").textContent = scenario.catalyst;
      document.getElementById("scenarioProof").innerHTML = scenario.proof.map((item) => `<li>${item}</li>`).join("");
    });
  }
}

let resizeFrame;
window.addEventListener("resize", () => {
  cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => Object.values(charts).forEach((chart) => chart.resize()));
});

bindTheme();
bindScenarios();
