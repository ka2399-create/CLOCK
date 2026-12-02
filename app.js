(() => {
  "use strict";

  // =========================================================
  // 全域常數與狀態
  // =========================================================
  const STORAGE_KEY = "clock_grade1_stars_v1";
  const HOUR_WORDS = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
  const HOUR_WORDS_SPOKEN = ["", "一", "兩", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
  const HOUR_ZHUYIN = [
    "",
    "ㄧ",
    "ㄦˋ",
    "ㄙㄢ",
    "ㄙˋ",
    "ㄨˇ",
    "ㄌㄧㄡˋ",
    "ㄑㄧ",
    "ㄅㄚ",
    "ㄐㄧㄡˇ",
    "ㄕˊ",
    "ㄕˊ ㄧ",
    "ㄕˊ ㄦˋ"
  ];

  // 一年級貼近生活的作息資料庫（分白天 am 與晚上 pm）
  const ROUTINES = [
    { hour: 7, minute: 0, period: "am", emoji: "🪥", title: "早上 7 點・起床刷牙洗臉", desc: "太陽公公出來了！刷刷牙、換好衣服，準備吃營養早餐。" },
    { hour: 7, minute: 30, period: "am", emoji: "🎒", title: "早上 7 點半・背書包上學去", desc: "檢查聯絡簿和水壺都帶好了嗎？開開心心走進校門！" },
    { hour: 8, minute: 30, period: "am", emoji: "📖", title: "早上 8 點半・開始上第一節課", desc: "坐在座位上專心聽老師講故事、認識新知識。" },
    { hour: 10, minute: 0, period: "am", emoji: "⚽", title: "上午 10 點・下課操場玩遊戲", desc: "和好朋友一起跳繩、溜滑梯，記得補充水分喔！" },
    { hour: 12, minute: 0, period: "am", emoji: "🍱", title: "中午 12 點・吃香噴噴的午餐", desc: "洗手排隊盛飯菜，不挑食才能長得又高又壯。" },
    { hour: 12, minute: 30, period: "pm", emoji: "😴", title: "中午 12 點半・趴著午休睡覺", desc: "輕輕閉上眼睛休息一下，下午才會有滿滿的精力。" },
    { hour: 3, minute: 30, period: "pm", emoji: "🏫", title: "下午 3 點半・整理書包放學囉", desc: "和老師、同學說再見，回家可以吃點健康小點心。" },
    { hour: 5, minute: 0, period: "pm", emoji: "🚲", title: "下午 5 點・公園散步運動時間", desc: "到戶外跑一跑或騎腳踏車，看看傍晚橘紅色的天空。" },
    { hour: 6, minute: 30, period: "pm", emoji: "🍲", title: "晚上 6 點半・全家一起吃晚餐", desc: "和爸爸媽媽分享今天在學校發生的有趣事情！" },
    { hour: 7, minute: 30, period: "pm", emoji: "✏️", title: "晚上 7 點半・寫功課與整理書包", desc: "把作業寫整齊，再把明天要帶的課本放進書包。" },
    { hour: 8, minute: 30, period: "pm", emoji: "🛁", title: "晚上 8 點半・洗香香準備聽故事", desc: "洗完澡好舒服，挑一本最喜歡的繪本一起共讀。" },
    { hour: 9, minute: 0, period: "pm", emoji: "🌙", title: "晚上 9 點・關燈蓋被子睡覺", desc: "晚安！早睡早起身體好，祝你有個甜甜的美夢。" }
  ];

  // 配對遊戲使用的精選作息池（時刻不重複且有代表性）
  const MATCH_POOL = [
    { hour: 7, minute: 0, periodLabel: "早上", emoji: "🪥", title: "起床刷牙", story: "早上七點，起床刷牙洗臉囉！" },
    { hour: 7, minute: 30, periodLabel: "早上", emoji: "🎒", title: "背書包上學", story: "早上七點半，背著書包上學去！" },
    { hour: 8, minute: 30, periodLabel: "早上", emoji: "📖", title: "第一節上課", story: "早上八點半，專心開始上課！" },
    { hour: 10, minute: 0, periodLabel: "上午", emoji: "⚽", title: "大下課玩耍", story: "上午十點，到操場跑跑跳跳！" },
    { hour: 12, minute: 0, periodLabel: "中午", emoji: "🍱", title: "吃營養午餐", story: "中午十二點，準備吃午餐囉！" },
    { hour: 12, minute: 30, periodLabel: "中午", emoji: "😴", title: "趴桌午休", story: "中午十二點半，安靜睡午覺！" },
    { hour: 3, minute: 30, periodLabel: "下午", emoji: "🏫", title: "開心放學", story: "下午三點半，整理書包放學！" },
    { hour: 5, minute: 0, periodLabel: "下午", emoji: "🚲", title: "公園運動", story: "下午五點，出門散步運動！" },
    { hour: 6, minute: 30, periodLabel: "晚上", emoji: "🍲", title: "全家吃晚餐", story: "晚上六點半，開開心心吃晚餐！" },
    { hour: 7, minute: 30, periodLabel: "晚上", emoji: "✏️", title: "寫功課", story: "晚上七點半，認真寫完作業！" },
    { hour: 9, minute: 0, periodLabel: "晚上", emoji: "🌙", title: "關燈睡覺", story: "晚上九點，準時上床睡覺！" },
    { hour: 4, minute: 0, periodLabel: "下午", emoji: "🍎", title: "吃下午點心", story: "下午四點，吃點水果補充能量！" }
  ];

  const state = {
    stars: Number(localStorage.getItem(STORAGE_KEY) || 0),
    soundOn: true,
    voiceOn: true,
    activeTab: "explore",
    explore: {
      hour: 3,
      minute: 0,
      period: "pm",
      showHelper: true
    },
    read: {
      mode: "mixed", // oclock | half | mixed
      showDigital: true,
      target: { hour: 3, minute: 30 },
      options: [],
      solved: false,
      streak: 0,
      showHint: false,
      lastKey: ""
    },
    set: {
      mode: "mixed",
      target: { hour: 7, minute: 30 },
      userHour: 12,
      userMinute: 0,
      showGhost: false,
      solved: false,
      streak: 0,
      lastKey: ""
    },
    match: {
      showDigital: true,
      pairs: [],
      rightOrder: [],
      selectedLeftIdx: null,
      matchedIds: new Set(),
      pairColorMap: {}
    },
    quiz: {
      mode: "mixed",
      questions: [],
      index: 0,
      score: 0,
      answered: false,
      userHour: 12,
      userMinute: 0,
      history: []
    }
  };

  // =========================================================
  // 音效與語音模組
  // =========================================================
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.14, type = "sine", gainVal = 0.14, delay = 0) {
    if (!state.soundOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playTick() {
    playTone(880, 0.045, "triangle", 0.08, 0);
  }

  function playPop() {
    playTone(587.33, 0.1, "triangle", 0.12, 0);
  }

  function playSuccess() {
    playTone(523.25, 0.12, "triangle", 0.15, 0);
    playTone(659.25, 0.12, "triangle", 0.15, 0.09);
    playTone(783.99, 0.22, "triangle", 0.17, 0.18);
  }

  function playFanfare() {
    playTone(523.25, 0.13, "triangle", 0.16, 0);
    playTone(659.25, 0.13, "triangle", 0.16, 0.1);
    playTone(783.99, 0.13, "triangle", 0.16, 0.2);
    playTone(1046.5, 0.34, "triangle", 0.19, 0.32);
  }

  function playWrong() {
    playTone(260, 0.14, "sawtooth", 0.06, 0);
    playTone(215, 0.18, "sawtooth", 0.06, 0.11);
  }

  function speak(text) {
    if (!state.voiceOn || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-TW";
      utter.rate = 0.94;
      utter.pitch = 1.08;
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => v.lang && v.lang.toLowerCase().includes("zh-tw")) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("zh"));
      if (zhVoice) utter.voice = zhVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // 忽略不支援語音的瀏覽器
    }
  }

  function addStars(n = 1) {
    state.stars += n;
    localStorage.setItem(STORAGE_KEY, String(state.stars));
    document.getElementById("total-stars").textContent = String(state.stars);
  }

  function burstConfetti(count = 28) {
    const layer = document.getElementById("confetti-layer");
    if (!layer) return;
    const colors = ["#ff6b6b", "#4ea8de", "#06d6a0", "#ffd166", "#9b5de5"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "confetti-piece";
      el.style.left = `${Math.random() * 100}%`;
      el.style.background = colors[i % colors.length];
      el.style.animationDelay = `${Math.random() * 0.35}s`;
      el.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 2300);
    }
  }

  // =========================================================
  // 時間格式化與出題小工具
  // =========================================================
  function normalizeHour(h) {
    const mod = ((h - 1) % 12 + 12) % 12 + 1;
    return mod;
  }

  function nextHourOf(h) {
    return h === 12 ? 1 : h + 1;
  }

  function formatTimeCN(hour, minute) {
    return minute === 0 ? `${hour} 點整` : `${hour} 點半`;
  }

  function formatTimeSpeech(hour, minute) {
    const w = HOUR_WORDS_SPOKEN[hour];
    return minute === 0 ? `${w}點整` : `${w}點半`;
  }

  function formatTimeZhuyin(hour, minute) {
    const zy = HOUR_ZHUYIN[hour];
    return minute === 0 ? `${zy}  ㄉㄧㄢˇ  ㄓㄥˇ` : `${zy}  ㄉㄧㄢˇ  ㄅㄢˋ`;
  }

  function formatDigital(hour, minute) {
    const hh = String(hour).padStart(2, "0");
    const mm = minute === 0 ? "00" : "30";
    return `${hh}:${mm}`;
  }

  function timeKey(hour, minute) {
    return `${hour}:${minute}`;
  }

  function pickRandomTime(mode, excludeKey = "") {
    const hours = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const mins = mode === "oclock" ? [0] : mode === "half" ? [30] : [0, 30];
    const pool = [];
    for (const h of hours) {
      for (const m of mins) {
        if (timeKey(h, m) !== excludeKey) {
          pool.push({ hour: h, minute: m });
        }
      }
    }
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildTimeDistractors(targetHour, targetMinute, mode = "mixed") {
    const targetK = timeKey(targetHour, targetMinute);
    const candidates = [];
    const addCandidate = (h, m) => {
      const nh = normalizeHour(h);
      const k = timeKey(nh, m);
      if (k !== targetK && !candidates.some((c) => timeKey(c.hour, c.minute) === k)) {
        candidates.push({ hour: nh, minute: m });
      }
    };

    // 設計符合一年級常見迷思的誘答選項
    if (targetMinute === 30) {
      addCandidate(nextHourOf(targetHour), 30); // 常誤判成下一個半點
      if (mode !== "half") {
        addCandidate(targetHour, 0); // 忘記是半點看成整點
        addCandidate(nextHourOf(targetHour), 0);
      }
      addCandidate(6, targetHour === 6 ? 0 : 30); // 短長針搞混
    } else {
      if (mode !== "oclock") {
        addCandidate(targetHour, 30);
        addCandidate(nextHourOf(targetHour), 30);
      }
      addCandidate(nextHourOf(targetHour), 0);
      addCandidate(targetHour - 1, 0);
    }

    while (candidates.length < 3) {
      const rand = pickRandomTime(mode, targetK);
      addCandidate(rand.hour, rand.minute);
    }

    return shuffle([{ hour: targetHour, minute: targetMinute }, ...candidates.slice(0, 3)]);
  }

  // =========================================================
  // 互動 SVG 時鐘元件 (支援拖曳、點擊數字、半點區間扇形與鬼影提示)
  // =========================================================
  function polarToXY(cx, cy, r, angleDeg) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + r * Math.cos(rad),
      y: cy + r * Math.sin(rad)
    };
  }

  function describeSector(cx, cy, r, startDeg, endDeg) {
    const p1 = polarToXY(cx, cy, r, startDeg);
    const p2 = polarToXY(cx, cy, r, endDeg);
    return `M ${cx} ${cy} L ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} Z`;
  }

  function createClockWidget(mountEl, options = {}) {
    const {
      interactive = false,
      showHelperSector = false,
      showMinuteMarkers = true,
      mini = false,
      onChange = null
    } = options;

    let currentHour = 12;
    let currentMinute = 0;
    let helperEnabled = showHelperSector;
    let ghostTime = null;
    let dragState = null; // { mode: 'minute'|'hour', prevAngle, accumMinutes }

    const cx = 160;
    const cy = 160;
    const outerR = 142;
    const faceR = 130;

    // 建構靜態底盤與動態群組
    let ticksSVG = "";
    for (let i = 0; i < 60; i++) {
      const isHour = i % 5 === 0;
      if (mini && !isHour) continue;
      const deg = i * 6;
      const pOuter = polarToXY(cx, cy, faceR - 4, deg);
      const pInner = polarToXY(cx, cy, isHour ? faceR - 16 : faceR - 10, deg);
      ticksSVG += `<line x1="${pInner.x.toFixed(1)}" y1="${pInner.y.toFixed(1)}" x2="${pOuter.x.toFixed(1)}" y2="${pOuter.y.toFixed(1)}" stroke="${isHour ? "#475569" : "#CBD5E1"}" stroke-width="${isHour ? (mini ? 4 : 3.5) : 1.8}" stroke-linecap="round"/>`;
    }

    let numbersSVG = "";
    for (let n = 1; n <= 12; n++) {
      const deg = n * 30;
      const pos = polarToXY(cx, cy, mini ? faceR - 30 : faceR - 32, deg);
      const isTopOrBottom = n === 12 || n === 6;
      const badgeColor = n === 12 ? "#ecfdf5" : n === 6 ? "#eef8ff" : "transparent";
      const badgeStroke = n === 12 ? "#10b981" : n === 6 ? "#4ea8de" : "transparent";
      numbersSVG += `
        <g class="${interactive ? "clock-num-btn" : ""}" data-num="${n}">
          <circle class="num-hit-bg" cx="${pos.x.toFixed(1)}" cy="${pos.y.toFixed(1)}" r="${mini ? 14 : 17}" fill="${showMinuteMarkers && isTopOrBottom ? badgeColor : "transparent"}" stroke="${showMinuteMarkers && isTopOrBottom ? badgeStroke : "transparent"}" stroke-width="2"/>
          <text x="${pos.x.toFixed(1)}" y="${(pos.y + (mini ? 6 : 7)).toFixed(1)}" text-anchor="middle" font-family="Fredoka, Noto Sans TC, sans-serif" font-weight="700" font-size="${mini ? 20 : 22}" fill="#1e293b">${n}</text>
        </g>`;
    }

    const svgNS = "http://www.w3.org/2000/svg";
    mountEl.innerHTML = `
      <svg class="clock-svg ${interactive ? "interactive" : ""}" viewBox="0 0 320 320" role="img" aria-label="指針時鐘">
        <defs>
          <filter id="hand-shadow-${Math.random().toString(36).slice(2, 7)}" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0f172a" flood-opacity="0.18"/>
          </filter>
        </defs>
        <!-- 外框 -->
        <circle cx="${cx}" cy="${cy}" r="${outerR}" fill="#FFD166" stroke="#E0A82E" stroke-width="5"/>
        <circle cx="${cx}" cy="${cy}" r="${faceR}" fill="#FFFFFF" stroke="#FDE68A" stroke-width="3"/>
        <!-- 輔助扇形層 -->
        <path class="helper-sector" d="" fill="#FF6B6B" opacity="0.14" style="display:none"/>
        <!-- 刻度與數字 -->
        ${ticksSVG}
        ${numbersSVG}
        <!-- 12 與 6 小標籤（大鐘專屬） -->
        ${!mini && showMinuteMarkers ? `
          <text x="160" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">整點</text>
          <text x="160" y="259" text-anchor="middle" font-size="11" font-weight="800" fill="#0284c7">半點</text>
        ` : ""}
        <!-- 鬼影提示指針層 -->
        <g class="ghost-hands" style="display:none" opacity="0.35">
          <line class="ghost-hour" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 68}" stroke="#FF6B6B" stroke-width="11" stroke-linecap="round" stroke-dasharray="6 6"/>
          <line class="ghost-min" x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 102}" stroke="#4EA8DE" stroke-width="7" stroke-linecap="round" stroke-dasharray="6 6"/>
        </g>
        <!-- 短針（時針） -->
        <g class="hour-hand-group">
          <line class="hour-hand" x1="${cx}" y1="${cy + 10}" x2="${cx}" y2="${cy - 66}" stroke="#FF6B6B" stroke-width="${mini ? 11 : 12}" stroke-linecap="round"/>
          ${interactive ? `<circle class="hour-handle" cx="${cx}" cy="${cy - 54}" r="12" fill="#FF6B6B" stroke="#FFFFFF" stroke-width="2.5" opacity="0.92"/>` : ""}
        </g>
        <!-- 長針（分針） -->
        <g class="min-hand-group">
          <line class="min-hand" x1="${cx}" y1="${cy + 14}" x2="${cx}" y2="${cy - 100}" stroke="#4EA8DE" stroke-width="${mini ? 7.5 : 8}" stroke-linecap="round"/>
          ${interactive ? `<circle class="min-handle" cx="${cx}" cy="${cy - 92}" r="13" fill="#4EA8DE" stroke="#FFFFFF" stroke-width="3"/>` : ""}
        </g>
        <!-- 中心軸釘 -->
        <circle cx="${cx}" cy="${cy}" r="9" fill="#2B2D42" stroke="#FFFFFF" stroke-width="3"/>
      </svg>
    `;

    const svgEl = mountEl.querySelector("svg");
    const hourGroup = svgEl.querySelector(".hour-hand-group");
    const minGroup = svgEl.querySelector(".min-hand-group");
    const helperPath = svgEl.querySelector(".helper-sector");
    const ghostGroup = svgEl.querySelector(".ghost-hands");
    const ghostHour = svgEl.querySelector(".ghost-hour");
    const ghostMin = svgEl.querySelector(".ghost-min");

    function renderAngles(hourFloat, minDeg) {
      const hourDeg = (hourFloat % 12) * 30;
      hourGroup.setAttribute("transform", `rotate(${hourDeg.toFixed(2)} ${cx} ${cy})`);
      minGroup.setAttribute("transform", `rotate(${minDeg.toFixed(2)} ${cx} ${cy})`);
    }

    function updateHelperSector() {
      if (!helperEnabled) {
        helperPath.style.display = "none";
        return;
      }
      if (currentMinute === 30) {
        const startDeg = (currentHour % 12) * 30;
        const endDeg = startDeg + 30;
        helperPath.setAttribute("d", describeSector(cx, cy, faceR - 18, startDeg, endDeg));
        helperPath.setAttribute("fill", "#FF6B6B");
        helperPath.style.display = "block";
      } else {
        const startDeg = (currentHour % 12) * 30 - 6;
        const endDeg = startDeg + 12;
        helperPath.setAttribute("d", describeSector(cx, cy, faceR - 18, startDeg, endDeg));
        helperPath.setAttribute("fill", "#06D6A0");
        helperPath.style.display = "block";
      }
    }

    function updateGhost() {
      if (!ghostTime) {
        ghostGroup.style.display = "none";
        return;
      }
      ghostGroup.style.display = "block";
      const gHourDeg = ((ghostTime.hour % 12) + ghostTime.minute / 60) * 30;
      const gMinDeg = ghostTime.minute * 6;
      ghostHour.setAttribute("transform", `rotate(${gHourDeg.toFixed(2)} ${cx} ${cy})`);
      ghostMin.setAttribute("transform", `rotate(${gMinDeg.toFixed(2)} ${cx} ${cy})`);
    }

    function setTime(hour, minute, emit = false) {
      currentHour = normalizeHour(hour);
      currentMinute = minute === 30 ? 30 : 0;
      const hourFloat = (currentHour % 12) + currentMinute / 60;
      const minDeg = currentMinute * 6;
      renderAngles(hourFloat, minDeg);
      updateHelperSector();
      if (emit && onChange) {
        onChange(currentHour, currentMinute);
      }
    }

    function getPointerInfo(evt) {
      const rect = svgEl.getBoundingClientRect();
      const px = ((evt.clientX - rect.left) / rect.width) * 320;
      const py = ((evt.clientY - rect.top) / rect.height) * 320;
      const dx = px - cx;
      const dy = py - cy;
      const dist = Math.hypot(dx, dy);
      let angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      if (angle < 0) angle += 360;
      return { angle, dist };
    }

    if (interactive) {
      // 點擊數字直接切換小時
      svgEl.querySelectorAll(".clock-num-btn").forEach((btn) => {
        btn.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
          const num = Number(btn.dataset.num);
          playTick();
          setTime(num, currentMinute, true);
        });
      });

      svgEl.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".clock-num-btn")) return;
        const { angle, dist } = getPointerInfo(e);
        if (dist < 16) return;

        // 判斷使用者想拖動短針還是長針
        const targetIsHour = Boolean(e.target.closest(".hour-hand-group"));
        const targetIsMin = Boolean(e.target.closest(".min-hand-group"));
        let mode = "minute";
        if (targetIsHour && !targetIsMin) {
          mode = "hour";
        } else if (!targetIsMin && dist < 74) {
          // 靠近內圈且沒點到長針，視為調短針
          const curHourDeg = (((currentHour % 12) + currentMinute / 60) * 30) % 360;
          const diffH = Math.min(Math.abs(angle - curHourDeg), 360 - Math.abs(angle - curHourDeg));
          if (diffH < 45) mode = "hour";
        }

        const accumMinutes = (currentHour % 12) * 60 + currentMinute;
        dragState = { mode, prevAngle: angle, accumMinutes };
        svgEl.classList.add("dragging");
        svgEl.setPointerCapture(e.pointerId);
      });

      svgEl.addEventListener("pointermove", (e) => {
        if (!dragState) return;
        const { angle } = getPointerInfo(e);

        if (dragState.mode === "minute") {
          let delta = angle - dragState.prevAngle;
          if (delta > 180) delta -= 360;
          if (delta < -180) delta += 360;
          dragState.prevAngle = angle;
          dragState.accumMinutes += delta / 6;

          const normTotal = ((dragState.accumMinutes % 720) + 720) % 720;
          const hourFloat = normTotal / 60;
          const minDeg = (normTotal % 60) * 6;
          renderAngles(hourFloat, minDeg);

          // 跨越整點或半點時即時發音提示
          const snapped = Math.round(normTotal / 30) * 30;
          const newHour = normalizeHour(Math.floor((snapped % 720) / 60) || 12);
          const newMinute = snapped % 60 === 30 ? 30 : 0;
          if (newHour !== currentHour || newMinute !== currentMinute) {
            currentHour = newHour;
            currentMinute = newMinute;
            updateHelperSector();
            playTick();
            if (onChange) onChange(currentHour, currentMinute);
          }
        } else {
          // 拖曳短針
          const offset = currentMinute === 30 ? 15 : 0;
          const rawHr = Math.round(((angle - offset + 360) % 360) / 30);
          const snappedHr = normalizeHour(rawHr === 0 ? 12 : rawHr);
          if (snappedHr !== currentHour) {
            currentHour = snappedHr;
            playTick();
          }
          const smoothHourFloat = ((angle - offset + 360) % 360) / 30;
          renderAngles(smoothHourFloat, currentMinute * 6);
          updateHelperSector();
          if (onChange) onChange(currentHour, currentMinute);
        }
      });

      const endDrag = (e) => {
        if (!dragState) return;
        dragState = null;
        svgEl.classList.remove("dragging");
        try {
          svgEl.releasePointerCapture(e.pointerId);
        } catch (_) {}
        // 放開手指時吸附到乾淨的整點 / 半點位置
        setTime(currentHour, currentMinute, true);
      };

      svgEl.addEventListener("pointerup", endDrag);
      svgEl.addEventListener("pointercancel", endDrag);
    }

    setTime(12, 0, false);

    return {
      setTime,
      getTime: () => ({ hour: currentHour, minute: currentMinute }),
      setHelperSector: (enabled) => {
        helperEnabled = enabled;
        updateHelperSector();
      },
      setGhost: (timeObj) => {
        ghostTime = timeObj;
        updateGhost();
      },
      celebrate: () => {
        svgEl.classList.remove("celebrate");
        void svgEl.offsetWidth;
        svgEl.classList.add("celebrate");
      }
    };
  }

  // =========================================================
  // 單元 1：認識時鐘 (Explore)
  // =========================================================
  let exploreClock = null;

  function findRoutineFor(hour, minute, period) {
    const exact = ROUTINES.find((r) => r.hour === hour && r.minute === minute && r.period === period);
    if (exact) return exact;

    const anyPeriod = ROUTINES.find((r) => r.hour === hour && r.minute === minute);
    if (anyPeriod) return anyPeriod;

    // 沒有精確條目時，依白天/晚上產生友善生活小語
    const cn = formatTimeCN(hour, minute);
    if (period === "am") {
      if (hour >= 1 && hour <= 5) {
        return { emoji: "🌌", title: `凌晨 ${cn}・安靜熟睡中`, desc: "夜深了，大家都還在溫暖的被窩裡做美夢喔！" };
      }
      if (hour >= 6 && hour <= 11) {
        return { emoji: "☀️", title: `上午 ${cn}・元氣滿滿的一天`, desc: "白天的太陽高高掛，是認真學習和運動的好時光！" };
      }
      return { emoji: "🌞", title: `中午 ${cn}・太陽在頭頂上`, desc: "到了中午時間，記得吃飽飯、休息一下！" };
    } else {
      if (hour === 12 || (hour >= 1 && hour <= 5)) {
        return { emoji: "🌤️", title: `下午 ${cn}・快樂的午後時光`, desc: "下午時間可以寫作業、玩遊戲或幫忙做家事。" };
      }
      return { emoji: "🌙", title: `晚上 ${cn}・星星和月亮出來了`, desc: "忙碌的一天快結束了，晚上適合和家人聊天與休息。" };
    }
  }

  function renderExplore() {
    const { hour, minute, period, showHelper } = state.explore;
    exploreClock.setHelperSector(showHelper);
    exploreClock.setTime(hour, minute, false);

    const cnText = formatTimeCN(hour, minute);
    document.getElementById("explore-cn-time").textContent = cnText;
    document.getElementById("explore-zy-hint").textContent = formatTimeZhuyin(hour, minute);
    document.getElementById("explore-digital").textContent = formatDigital(hour, minute);

    const typePill = document.getElementById("explore-type-pill");
    if (minute === 0) {
      typePill.textContent = "整點";
      typePill.className = "type-pill pill-oclock";
    } else {
      typePill.textContent = "半點（30 分）";
      typePill.className = "type-pill pill-half";
    }

    const periodPill = document.getElementById("explore-period-pill");
    if (period === "am") {
      periodPill.textContent = hour === 12 ? "🌞 中午 / 上午" : hour <= 5 ? "🌌 凌晨" : "☀️ 早上 / 上午";
    } else {
      periodPill.textContent = hour === 12 || hour <= 5 ? "🌤️ 下午" : "🌙 晚上";
    }

    const explainEl = document.getElementById("explore-explain-text");
    if (minute === 0) {
      explainEl.innerHTML = `藍色<strong>長針指在 12</strong>（代表整點），紅色<strong>短針正指著 ${hour}</strong>，所以現在是 <strong>${cnText}</strong>！`;
    } else {
      const nextH = nextHourOf(hour);
      explainEl.innerHTML = `藍色<strong>長針指在 6</strong>（代表半點），紅色<strong>短針走過 ${hour}、還沒到 ${nextH}</strong>（在 ${hour} 和 ${nextH} 正中間），所以是 <strong>${cnText}</strong>！`;
    }

    const routine = findRoutineFor(hour, minute, period);
    document.getElementById("explore-routine-emoji").textContent = routine.emoji;
    document.getElementById("explore-routine-title").textContent = routine.title;
    document.getElementById("explore-routine-desc").textContent = routine.desc;
  }

  function initExplore() {
    exploreClock = createClockWidget(document.getElementById("explore-clock-mount"), {
      interactive: true,
      showHelperSector: state.explore.showHelper,
      onChange: (h, m) => {
        state.explore.hour = h;
        state.explore.minute = m;
        renderExplore();
      }
    });

    document.getElementById("explore-period-am").addEventListener("click", () => {
      state.explore.period = "am";
      document.getElementById("explore-period-am").classList.add("active");
      document.getElementById("explore-period-pm").classList.remove("active");
      playPop();
      renderExplore();
    });

    document.getElementById("explore-period-pm").addEventListener("click", () => {
      state.explore.period = "pm";
      document.getElementById("explore-period-pm").classList.add("active");
      document.getElementById("explore-period-am").classList.remove("active");
      playPop();
      renderExplore();
    });

    document.getElementById("explore-prev-hr").addEventListener("click", () => {
      state.explore.hour = normalizeHour(state.explore.hour - 1);
      playTick();
      renderExplore();
    });

    document.getElementById("explore-next-hr").addEventListener("click", () => {
      state.explore.hour = normalizeHour(state.explore.hour + 1);
      playTick();
      renderExplore();
    });

    document.getElementById("explore-toggle-half").addEventListener("click", () => {
      state.explore.minute = state.explore.minute === 0 ? 30 : 0;
      playTick();
      renderExplore();
    });

    document.getElementById("explore-random").addEventListener("click", () => {
      const picked = pickRandomTime("mixed", timeKey(state.explore.hour, state.explore.minute));
      state.explore.hour = picked.hour;
      state.explore.minute = picked.minute;
      playPop();
      renderExplore();
    });

    document.getElementById("explore-helper-check").addEventListener("change", (e) => {
      state.explore.showHelper = e.target.checked;
      renderExplore();
    });

    document.getElementById("explore-speak-btn").addEventListener("click", () => {
      const { hour, minute } = state.explore;
      const sp = formatTimeSpeech(hour, minute);
      if (minute === 0) {
        speak(`現在是${sp}。長針指著12，短針指著${HOUR_WORDS_SPOKEN[hour]}。`);
      } else {
        const nextH = HOUR_WORDS_SPOKEN[nextHourOf(hour)];
        speak(`現在是${sp}。長針指著6，短針在${HOUR_WORDS_SPOKEN[hour]}和${nextH}的中間。`);
      }
    });

    // 建立快速作息按鈕
    const presetsEl = document.getElementById("explore-presets");
    const featuredPresets = [ROUTINES[0], ROUTINES[2], ROUTINES[4], ROUTINES[6], ROUTINES[8], ROUTINES[11]];
    featuredPresets.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-chip";
      btn.innerHTML = `<span>${item.emoji}</span><span>${formatTimeCN(item.hour, item.minute)}</span>`;
      btn.addEventListener("click", () => {
        state.explore.hour = item.hour;
        state.explore.minute = item.minute;
        state.explore.period = item.period;
        document.getElementById("explore-period-am").classList.toggle("active", item.period === "am");
        document.getElementById("explore-period-pm").classList.toggle("active", item.period === "pm");
        playPop();
        renderExplore();
        speak(item.title);
      });
      presetsEl.appendChild(btn);
    });

    renderExplore();
  }

  // =========================================================
  // 單元 2：看鐘讀時 (Read)
  // =========================================================
  let readClock = null;

  function loadReadQuestion() {
    const picked = pickRandomTime(state.read.mode, state.read.lastKey);
    state.read.target = picked;
    state.read.lastKey = timeKey(picked.hour, picked.minute);
    state.read.options = buildTimeDistractors(picked.hour, picked.minute, state.read.mode);
    state.read.solved = false;
    state.read.showHint = false;

    readClock.setHelperSector(false);
    readClock.setTime(picked.hour, picked.minute, false);

    const fb = document.getElementById("read-feedback");
    fb.className = "feedback-banner";
    fb.textContent = "先看看長針指在 12 還是 6，再點選答案喔！";

    renderReadOptions();
  }

  function renderReadOptions() {
    const grid = document.getElementById("read-options-grid");
    grid.innerHTML = "";
    const targetK = timeKey(state.read.target.hour, state.read.target.minute);

    state.read.options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "time-opt-btn";
      const digHtml = state.read.showDigital
        ? `<span class="opt-dig">${formatDigital(opt.hour, opt.minute)}</span>`
        : "";
      btn.innerHTML = `<span class="opt-cn">${formatTimeCN(opt.hour, opt.minute)}</span>${digHtml}`;

      btn.addEventListener("click", () => {
        if (state.read.solved) return;
        const optK = timeKey(opt.hour, opt.minute);
        const fb = document.getElementById("read-feedback");

        if (optK === targetK) {
          state.read.solved = true;
          state.read.streak += 1;
          document.getElementById("read-streak").textContent = String(state.read.streak);
          btn.classList.add("correct");
          grid.querySelectorAll("button").forEach((b) => (b.disabled = true));
          readClock.setHelperSector(true);
          readClock.celebrate();
          addStars(1);
          playSuccess();
          fb.className = "feedback-banner success";
          fb.textContent = `🎉 答對了！就是 ${formatTimeCN(opt.hour, opt.minute)}（${formatDigital(opt.hour, opt.minute)}），獲得 1 顆星星！`;
          speak(`答對了！現在是${formatTimeSpeech(opt.hour, opt.minute)}。`);
        } else {
          state.read.streak = 0;
          document.getElementById("read-streak").textContent = "0";
          btn.classList.add("wrong");
          btn.disabled = true;
          playWrong();
          readClock.setHelperSector(true);

          const { hour, minute } = state.read.target;
          fb.className = "feedback-banner retry";
          if (minute === 30) {
            fb.textContent = `差一點點！提示：長針指在 6 是「半點」，短針走過 ${hour}、還沒到 ${nextHourOf(hour)}，所以是幾點半呢？`;
          } else {
            fb.textContent = `再試一次！提示：長針指在 12 是「整點」，再看看短針正指著哪個數字呢？`;
          }
        }
      });
      grid.appendChild(btn);
    });
  }

  function initRead() {
    readClock = createClockWidget(document.getElementById("read-clock-mount"), {
      interactive: false,
      showHelperSector: false
    });

    document.querySelectorAll(".read-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".read-filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.read.mode = btn.dataset.mode;
        playPop();
        loadReadQuestion();
      });
    });

    document.getElementById("read-show-digital").addEventListener("change", (e) => {
      state.read.showDigital = e.target.checked;
      renderReadOptions();
    });

    document.getElementById("read-hint-btn").addEventListener("click", () => {
      state.read.showHint = !state.read.showHint;
      readClock.setHelperSector(state.read.showHint);
      playPop();
      const { hour, minute } = state.read.target;
      const msg =
        minute === 30
          ? `小提示：長針在 6 代表「半點」，短針走在 ${hour} 和 ${nextHourOf(hour)} 中間！`
          : `小提示：長針在 12 代表「整點」，短針正指著 ${hour} 喔！`;
      document.getElementById("read-feedback").className = "feedback-banner retry";
      document.getElementById("read-feedback").textContent = msg;
    });

    document.getElementById("read-speak-btn").addEventListener("click", () => {
      const { minute } = state.read.target;
      speak(
        minute === 30
          ? "看看長針指著6，短針在哪兩個數字中間呢？選出正確的時間。"
          : "看看長針指著12，短針指著哪個數字呢？選出正確的時間。"
      );
    });

    document.getElementById("read-next-btn").addEventListener("click", () => {
      playPop();
      loadReadQuestion();
    });

    loadReadQuestion();
  }

  // =========================================================
  // 單元 3：動手撥鐘 (Set)
  // =========================================================
  let setClock = null;

  function loadSetQuestion() {
    const picked = pickRandomTime(state.set.mode, state.set.lastKey);
    state.set.target = picked;
    state.set.lastKey = timeKey(picked.hour, picked.minute);
    state.set.solved = false;
    state.set.showGhost = false;

    // 讓起始時間和目標不一樣，避免一出來就過關
    let startHour = normalizeHour(picked.hour + 4);
    let startMin = picked.minute === 0 ? 30 : 0;
    state.set.userHour = startHour;
    state.set.userMinute = startMin;

    setClock.setGhost(null);
    setClock.setHelperSector(false);
    setClock.setTime(startHour, startMin, false);

    document.getElementById("set-current-preview").textContent = formatTimeCN(startHour, startMin);
    document.getElementById("set-target-cn").textContent = formatTimeCN(picked.hour, picked.minute);
    document.getElementById("set-target-digital").textContent = formatDigital(picked.hour, picked.minute);

    const story = findRoutineFor(picked.hour, picked.minute, picked.hour >= 6 && picked.hour <= 11 ? "am" : "pm");
    document.getElementById("set-target-story").textContent = `${story.emoji} ${story.title}`;

    const fb = document.getElementById("set-feedback");
    fb.className = "feedback-banner";
    fb.textContent = "拖動藍色長針指到 12（整點）或 6（半點），再調整紅色短針喔！";

    document.getElementById("set-check-btn").style.display = "";
    document.getElementById("set-next-btn").style.display = "none";
  }

  function initSet() {
    setClock = createClockWidget(document.getElementById("set-clock-mount"), {
      interactive: true,
      showHelperSector: false,
      onChange: (h, m) => {
        state.set.userHour = h;
        state.set.userMinute = m;
        document.getElementById("set-current-preview").textContent = formatTimeCN(h, m);
      }
    });

    document.querySelectorAll(".set-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".set-filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.set.mode = btn.dataset.mode;
        playPop();
        loadSetQuestion();
      });
    });

    document.getElementById("set-prev-hr").addEventListener("click", () => {
      if (state.set.solved) return;
      state.set.userHour = normalizeHour(state.set.userHour - 1);
      playTick();
      setClock.setTime(state.set.userHour, state.set.userMinute, true);
    });

    document.getElementById("set-next-hr").addEventListener("click", () => {
      if (state.set.solved) return;
      state.set.userHour = normalizeHour(state.set.userHour + 1);
      playTick();
      setClock.setTime(state.set.userHour, state.set.userMinute, true);
    });

    document.getElementById("set-toggle-half").addEventListener("click", () => {
      if (state.set.solved) return;
      state.set.userMinute = state.set.userMinute === 0 ? 30 : 0;
      playTick();
      setClock.setTime(state.set.userHour, state.set.userMinute, true);
    });

    document.getElementById("set-hint-btn").addEventListener("click", () => {
      state.set.showGhost = !state.set.showGhost;
      setClock.setGhost(state.set.showGhost ? state.set.target : null);
      playPop();
    });

    document.getElementById("set-check-btn").addEventListener("click", () => {
      if (state.set.solved) return;
      const { userHour, userMinute, target } = state.set;
      const fb = document.getElementById("set-feedback");

      if (userHour === target.hour && userMinute === target.minute) {
        state.set.solved = true;
        state.set.streak += 1;
        document.getElementById("set-streak").textContent = String(state.set.streak);
        setClock.setHelperSector(true);
        setClock.setGhost(null);
        setClock.celebrate();
        addStars(1);
        playSuccess();
        fb.className = "feedback-banner success";
        fb.textContent = `🌟 太棒了！你成功撥出 ${formatTimeCN(target.hour, target.minute)} 了！獲得 1 顆星星！`;
        speak(`太棒了！你成功撥出${formatTimeSpeech(target.hour, target.minute)}。`);
        document.getElementById("set-check-btn").style.display = "none";
        document.getElementById("set-next-btn").style.display = "";
      } else {
        state.set.streak = 0;
        document.getElementById("set-streak").textContent = "0";
        playWrong();
        fb.className = "feedback-banner retry";

        if (userMinute !== target.minute && userHour === target.hour) {
          fb.textContent =
            target.minute === 30
              ? `短針的位置對囉！但是「半點」的藍色長針要指在 6 喔！`
              : `短針的位置對囉！但是「整點」的藍色長針要指在 12 喔！`;
        } else if (userMinute === target.minute && userHour !== target.hour) {
          fb.textContent =
            target.minute === 30
              ? `長針在 6 對了！再調一下紅色短針，讓它走到 ${target.hour} 和 ${nextHourOf(target.hour)} 中間喔！`
              : `長針在 12 對了！再調一下紅色短針，讓它指著 ${target.hour} 喔！`;
        } else {
          fb.textContent = `目前是 ${formatTimeCN(userHour, userMinute)}，題目想要的是 ${formatTimeCN(target.hour, target.minute)}，再撥撥看！`;
        }
      }
    });

    document.getElementById("set-next-btn").addEventListener("click", () => {
      playPop();
      loadSetQuestion();
    });

    document.getElementById("set-speak-btn").addEventListener("click", () => {
      const { hour, minute } = state.set.target;
      speak(`請把時鐘撥到${formatTimeSpeech(hour, minute)}。`);
    });

    loadSetQuestion();
  }

  // =========================================================
  // 單元 4：作息配對 (Match)
  // =========================================================
  function startMatchRound() {
    const picked = shuffle(MATCH_POOL).slice(0, 4);
    state.match.pairs = picked.map((item, idx) => ({ ...item, id: idx }));
    state.match.rightOrder = shuffle(state.match.pairs);
    state.match.selectedLeftIdx = null;
    state.match.matchedIds = new Set();
    state.match.pairColorMap = {};

    document.getElementById("match-done-count").textContent = "0";
    document.getElementById("match-status-pill").textContent = "👇 請先選一張左邊的生活卡片";
    const fb = document.getElementById("match-feedback");
    fb.className = "feedback-banner";
    fb.textContent = "配對全部完成可以獲得 2 顆星星喔！";

    renderMatchBoard();
  }

  function renderMatchBoard() {
    const leftCol = document.getElementById("match-left-col");
    const rightCol = document.getElementById("match-right-col");
    leftCol.innerHTML = "";
    rightCol.innerHTML = "";

    state.match.pairs.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "match-story-card";
      const isMatched = state.match.matchedIds.has(item.id);
      if (isMatched) {
        btn.classList.add(`pair-color-${state.match.pairColorMap[item.id]}`);
        btn.disabled = true;
      } else if (state.match.selectedLeftIdx === idx) {
        btn.classList.add("selected");
      }

      const digPart = state.match.showDigital ? `（${formatDigital(item.hour, item.minute)}）` : "";
      btn.innerHTML = `
        <div class="match-story-emoji" aria-hidden="true">${item.emoji}</div>
        <div class="match-story-info">
          <div class="match-story-title">${item.periodLabel}・${item.title}</div>
          <div class="match-story-time">${formatTimeCN(item.hour, item.minute)} ${digPart}</div>
        </div>
      `;

      btn.addEventListener("click", () => {
        if (isMatched) return;
        state.match.selectedLeftIdx = idx;
        playPop();
        document.getElementById("match-status-pill").textContent = `已選「${item.title}」，請點右邊對應的時鐘！`;
        speak(item.story);
        renderMatchBoard();
      });
      leftCol.appendChild(btn);
    });

    state.match.rightOrder.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "match-clock-card";
      const isMatched = state.match.matchedIds.has(item.id);
      if (isMatched) {
        card.classList.add(`pair-color-${state.match.pairColorMap[item.id]}`);
        card.disabled = true;
      }

      const mount = document.createElement("div");
      card.appendChild(mount);
      const miniClock = createClockWidget(mount, {
        interactive: false,
        mini: true,
        showMinuteMarkers: false
      });
      miniClock.setTime(item.hour, item.minute, false);

      card.addEventListener("click", () => {
        if (isMatched) return;
        const selIdx = state.match.selectedLeftIdx;
        const fb = document.getElementById("match-feedback");

        if (selIdx === null) {
          fb.className = "feedback-banner retry";
          fb.textContent = "請先點選一張左邊的生活卡片，再來點時鐘喔！";
          playPop();
          return;
        }

        const leftItem = state.match.pairs[selIdx];
        if (leftItem.id === item.id) {
          const colorIdx = state.match.matchedIds.size;
          state.match.matchedIds.add(item.id);
          state.match.pairColorMap[item.id] = colorIdx;
          state.match.selectedLeftIdx = null;
          document.getElementById("match-done-count").textContent = String(state.match.matchedIds.size);

          if (state.match.matchedIds.size === 4) {
            addStars(2);
            playFanfare();
            burstConfetti(26);
            document.getElementById("match-status-pill").textContent = "🎉 全部配對完成！";
            fb.className = "feedback-banner success";
            fb.textContent = "太厲害了！四組生活作息全部配對成功，獲得 2 顆星星！點「換一組作息」可以繼續玩！";
            speak("太厲害了！全部配對成功！");
          } else {
            playSuccess();
            document.getElementById("match-status-pill").textContent = "👇 繼續選下一張生活卡片吧！";
            fb.className = "feedback-banner success";
            fb.textContent = `配對成功！「${leftItem.title}」就是 ${formatTimeCN(leftItem.hour, leftItem.minute)}！`;
          }
          renderMatchBoard();
        } else {
          playWrong();
          card.classList.add("wrong-flash");
          setTimeout(() => card.classList.remove("wrong-flash"), 420);
          fb.className = "feedback-banner retry";
          fb.textContent = `這個時鐘是 ${formatTimeCN(item.hour, item.minute)}，不是 ${formatTimeCN(leftItem.hour, leftItem.minute)} 喔，再找找看！`;
        }
      });

      rightCol.appendChild(card);
    });
  }

  function initMatch() {
    document.getElementById("match-show-digital").addEventListener("change", (e) => {
      state.match.showDigital = e.target.checked;
      renderMatchBoard();
    });

    document.getElementById("match-new-round").addEventListener("click", () => {
      playPop();
      startMatchRound();
    });

    startMatchRound();
  }

  // =========================================================
  // 單元 5：闖關挑戰 (Quiz - 8 題綜合測驗)
  // =========================================================
  function generateQuizQuestions() {
    const mode = state.quiz.mode;
    const usedKeys = new Set();
    const questions = [];

    const nextUniqueTime = () => {
      let t = pickRandomTime(mode);
      let guard = 0;
      while (usedKeys.has(timeKey(t.hour, t.minute)) && guard < 30) {
        t = pickRandomTime(mode);
        guard++;
      }
      usedKeys.add(timeKey(t.hour, t.minute));
      return t;
    };

    // 8 題混合三種題型：read (看鐘選時間)、pickClock (看時間選時鐘)、set (動手撥鐘)
    const types = ["read", "pickClock", "set", "read", "pickClock", "set", "read", "set"];

    types.forEach((qType, idx) => {
      const t = nextUniqueTime();
      const routine = findRoutineFor(t.hour, t.minute, t.hour >= 6 && t.hour <= 11 ? "am" : "pm");
      if (qType === "read") {
        questions.push({
          type: "read",
          hour: t.hour,
          minute: t.minute,
          prompt: `第 ${idx + 1} 關：請看左邊的時鐘，現在是幾點？`,
          options: buildTimeDistractors(t.hour, t.minute, mode)
        });
      } else if (qType === "pickClock") {
        questions.push({
          type: "pickClock",
          hour: t.hour,
          minute: t.minute,
          routine,
          prompt: `第 ${idx + 1} 關：${routine.emoji} ${routine.title.split("・")[1] || routine.title}！哪一個時鐘是「${formatTimeCN(t.hour, t.minute)}」？`,
          options: buildTimeDistractors(t.hour, t.minute, mode)
        });
      } else {
        questions.push({
          type: "set",
          hour: t.hour,
          minute: t.minute,
          prompt: `第 ${idx + 1} 關：請把時鐘撥到「${formatTimeCN(t.hour, t.minute)}」（${formatDigital(t.hour, t.minute)}）！`
        });
      }
    });

    return questions;
  }

  function startQuiz() {
    state.quiz.questions = generateQuizQuestions();
    state.quiz.index = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.history = [];

    document.getElementById("quiz-stage").style.display = "";
    document.getElementById("quiz-summary").style.display = "none";
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const q = state.quiz.questions[state.quiz.index];
    state.quiz.answered = false;

    document.getElementById("quiz-q-num").textContent = String(state.quiz.index + 1);
    document.getElementById("quiz-score").textContent = String(state.quiz.score);
    document.getElementById("quiz-progress-fill").style.width = `${((state.quiz.index + 1) / state.quiz.questions.length) * 100}%`;
    document.getElementById("quiz-footer-actions").style.display = "none";

    const fb = document.getElementById("quiz-feedback");
    fb.className = "feedback-banner";
    fb.textContent = "仔細觀察長針和短針再作答喔！";

    const body = document.getElementById("quiz-body");
    body.innerHTML = "";

    const visualPane = document.createElement("div");
    visualPane.className = "quiz-visual-pane";
    const questionPane = document.createElement("div");
    questionPane.className = "quiz-question-pane";

    const titleEl = document.createElement("h3");
    titleEl.className = "quiz-q-title";
    titleEl.textContent = q.prompt;
    questionPane.appendChild(titleEl);

    if (q.type === "read") {
      const mount = document.createElement("div");
      mount.className = "clock-mount";
      visualPane.appendChild(mount);
      const clock = createClockWidget(mount, { interactive: false });
      clock.setTime(q.hour, q.minute, false);

      const grid = document.createElement("div");
      grid.className = "time-options-grid";
      q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "time-opt-btn";
        btn.innerHTML = `
          <span class="opt-cn">${formatTimeCN(opt.hour, opt.minute)}</span>
          <span class="opt-dig">${formatDigital(opt.hour, opt.minute)}</span>
        `;
        btn.addEventListener("click", () => {
          if (state.quiz.answered) return;
          state.quiz.answered = true;
          grid.querySelectorAll("button").forEach((b) => (b.disabled = true));
          const ok = opt.hour === q.hour && opt.minute === q.minute;
          if (ok) {
            btn.classList.add("correct");
            clock.celebrate();
          } else {
            btn.classList.add("wrong");
            // 標示正解
            Array.from(grid.children).forEach((child, ci) => {
              const co = q.options[ci];
              if (co.hour === q.hour && co.minute === q.minute) {
                child.classList.add("correct");
              }
            });
          }
          finishQuizStep(ok, q, formatTimeCN(opt.hour, opt.minute));
        });
        grid.appendChild(btn);
      });
      questionPane.appendChild(grid);
    } else if (q.type === "pickClock") {
      const storyCard = document.createElement("div");
      storyCard.className = "quiz-story-card";
      storyCard.innerHTML = `
        <div class="quiz-story-emoji" aria-hidden="true">${q.routine.emoji}</div>
        <div class="cn-time-big">${formatTimeCN(q.hour, q.minute)}</div>
        <div style="margin-top:8px; display:inline-block;" class="target-digital-pill">${formatDigital(q.hour, q.minute)}</div>
      `;
      visualPane.appendChild(storyCard);

      const grid = document.createElement("div");
      grid.className = "quiz-mini-clocks-grid";
      q.options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-clock-opt-btn";
        const mount = document.createElement("div");
        btn.appendChild(mount);
        const mini = createClockWidget(mount, { interactive: false, mini: true, showMinuteMarkers: false });
        mini.setTime(opt.hour, opt.minute, false);

        btn.addEventListener("click", () => {
          if (state.quiz.answered) return;
          state.quiz.answered = true;
          grid.querySelectorAll("button").forEach((b) => (b.disabled = true));
          const ok = opt.hour === q.hour && opt.minute === q.minute;
          if (ok) {
            btn.classList.add("correct");
          } else {
            btn.classList.add("wrong");
            Array.from(grid.children).forEach((child, ci) => {
              const co = q.options[ci];
              if (co.hour === q.hour && co.minute === q.minute) {
                child.classList.add("correct");
              }
            });
          }
          finishQuizStep(ok, q, formatTimeCN(opt.hour, opt.minute));
        });
        grid.appendChild(btn);
      });
      questionPane.appendChild(grid);
    } else {
      // set 撥鐘題型
      const startH = normalizeHour(q.hour + 5);
      const startM = q.minute === 0 ? 30 : 0;
      state.quiz.userHour = startH;
      state.quiz.userMinute = startM;

      const mount = document.createElement("div");
      mount.className = "clock-mount";
      visualPane.appendChild(mount);

      const preview = document.createElement("div");
      preview.className = "mini-status";
      preview.innerHTML = `目前撥到：<strong>${formatTimeCN(startH, startM)}</strong>`;
      visualPane.appendChild(preview);

      const clock = createClockWidget(mount, {
        interactive: true,
        onChange: (h, m) => {
          if (state.quiz.answered) return;
          state.quiz.userHour = h;
          state.quiz.userMinute = m;
          preview.innerHTML = `目前撥到：<strong>${formatTimeCN(h, m)}</strong>`;
        }
      });
      clock.setTime(startH, startM, false);

      const controls = document.createElement("div");
      controls.className = "clock-controls-row";
      controls.innerHTML = `
        <button class="ctrl-btn" data-act="prev" type="button">⬅️ 短針 -1</button>
        <button class="ctrl-btn ctrl-accent" data-act="half" type="button">🔄 12 / 6</button>
        <button class="ctrl-btn" data-act="next" type="button">短針 +1 ➡️</button>
      `;
      controls.querySelector('[data-act="prev"]').addEventListener("click", () => {
        if (state.quiz.answered) return;
        state.quiz.userHour = normalizeHour(state.quiz.userHour - 1);
        playTick();
        clock.setTime(state.quiz.userHour, state.quiz.userMinute, true);
      });
      controls.querySelector('[data-act="next"]').addEventListener("click", () => {
        if (state.quiz.answered) return;
        state.quiz.userHour = normalizeHour(state.quiz.userHour + 1);
        playTick();
        clock.setTime(state.quiz.userHour, state.quiz.userMinute, true);
      });
      controls.querySelector('[data-act="half"]').addEventListener("click", () => {
        if (state.quiz.answered) return;
        state.quiz.userMinute = state.quiz.userMinute === 0 ? 30 : 0;
        playTick();
        clock.setTime(state.quiz.userHour, state.quiz.userMinute, true);
      });
      questionPane.appendChild(controls);

      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "primary-btn btn-mint";
      submitBtn.textContent = "✅ 確定送出";
      submitBtn.addEventListener("click", () => {
        if (state.quiz.answered) return;
        state.quiz.answered = true;
        submitBtn.disabled = true;
        const ok = state.quiz.userHour === q.hour && state.quiz.userMinute === q.minute;
        if (ok) {
          clock.celebrate();
        } else {
          clock.setGhost({ hour: q.hour, minute: q.minute });
        }
        finishQuizStep(ok, q, formatTimeCN(state.quiz.userHour, state.quiz.userMinute));
      });
      questionPane.appendChild(submitBtn);
    }

    body.appendChild(visualPane);
    body.appendChild(questionPane);
  }

  function finishQuizStep(isCorrect, q, userText) {
    const fb = document.getElementById("quiz-feedback");
    const ansText = formatTimeCN(q.hour, q.minute);

    if (isCorrect) {
      state.quiz.score += 1;
      document.getElementById("quiz-score").textContent = String(state.quiz.score);
      addStars(1);
      playSuccess();
      fb.className = "feedback-banner success";
      fb.textContent = `🎉 太棒了！答案就是 ${ansText}！獲得 1 顆星星！`;
    } else {
      playWrong();
      fb.className = "feedback-banner retry";
      fb.textContent = `可惜差一點！你選的是 ${userText}，正確時間是 ${ansText}（${formatDigital(q.hour, q.minute)}）喔！`;
    }

    state.quiz.history.push({
      num: state.quiz.index + 1,
      prompt: q.prompt,
      correctAns: ansText,
      userAns: userText,
      ok: isCorrect
    });

    const footer = document.getElementById("quiz-footer-actions");
    footer.style.display = "flex";
    const nextBtn = document.getElementById("quiz-next-btn");
    nextBtn.textContent = state.quiz.index === state.quiz.questions.length - 1 ? "看成績與頒獎 🏆" : "下一關 ➡️";
  }

  function showQuizSummary() {
    document.getElementById("quiz-stage").style.display = "none";
    const summaryEl = document.getElementById("quiz-summary");
    summaryEl.style.display = "block";

    const score = state.quiz.score;
    const total = state.quiz.questions.length;
    let badge = "🌟";
    let title = "勇敢小挑戰家";
    if (score === total) {
      badge = "🏆";
      title = "滿分時間大魔法師！";
      addStars(3);
      burstConfetti(42);
      playFanfare();
    } else if (score >= 6) {
      badge = "🥇";
      title = "超厲害小小鐘錶師！";
      addStars(2);
      burstConfetti(26);
      playFanfare();
    } else {
      playSuccess();
    }

    const reviewHtml = state.quiz.history
      .map(
        (h) => `
        <div class="review-item ${h.ok ? "ok" : "miss"}">
          <span>第 ${h.num} 關（正解：${h.correctAns}）</span>
          <span>${h.ok ? "✅ 答對了" : `❌ 你答：${h.userAns}`}</span>
        </div>`
      )
      .join("");

    summaryEl.innerHTML = `
      <div class="trophy-big">${badge}</div>
      <h3 class="summary-title">${title}</h3>
      <p class="summary-score-line">這次答對了 <strong>${score}</strong> / ${total} 題！</p>
      <div class="review-list">${reviewHtml}</div>
      <button id="quiz-play-again" class="primary-btn" type="button">🔄 再挑戰一次</button>
    `;

    document.getElementById("quiz-play-again").addEventListener("click", () => {
      playPop();
      startQuiz();
    });

    speak(`挑戰完成！你答對了${score}題，真是太棒了！`);
  }

  function initQuiz() {
    document.querySelectorAll(".quiz-filter").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".quiz-filter").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.quiz.mode = btn.dataset.mode;
        playPop();
        startQuiz();
      });
    });

    document.getElementById("quiz-restart-btn").addEventListener("click", () => {
      playPop();
      startQuiz();
    });

    document.getElementById("quiz-next-btn").addEventListener("click", () => {
      playPop();
      if (state.quiz.index < state.quiz.questions.length - 1) {
        state.quiz.index += 1;
        renderQuizQuestion();
      } else {
        showQuizSummary();
      }
    });

    startQuiz();
  }

  // =========================================================
  // 全域切換（分頁、聲音、語音）與初始化
  // =========================================================
  function initGlobalUI() {
    document.getElementById("total-stars").textContent = String(state.stars);

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab;
        state.activeTab = target;
        document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        document.querySelectorAll(".module-panel").forEach((p) => p.classList.remove("active"));
        document.getElementById(`tab-${target}`).classList.add("active");
        playPop();
      });
    });

    const voiceBtn = document.getElementById("toggle-voice");
    voiceBtn.addEventListener("click", () => {
      state.voiceOn = !state.voiceOn;
      voiceBtn.classList.toggle("active", state.voiceOn);
      voiceBtn.setAttribute("aria-pressed", String(state.voiceOn));
      voiceBtn.querySelector("span:last-child").textContent = state.voiceOn ? "語音：開" : "語音：關";
      if (!state.voiceOn && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      playPop();
    });

    const soundBtn = document.getElementById("toggle-sound");
    soundBtn.addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      soundBtn.classList.toggle("active", state.soundOn);
      soundBtn.setAttribute("aria-pressed", String(state.soundOn));
      soundBtn.querySelector("span:last-child").textContent = state.soundOn ? "音效：開" : "音效：關";
      if (state.soundOn) playPop();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initGlobalUI();
    initExplore();
    initRead();
    initSet();
    initMatch();
    initQuiz();
  });
})();
