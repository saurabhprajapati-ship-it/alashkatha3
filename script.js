const STORAGE_KEY = "alaskatha_edits_v1";
const THEME_KEY = "smartClassTheme";
const STICKER_KEY  = "alaskatha_stickers_v1";

const STICKER_CATEGORIES = [
  {
    id: "stars", label: "â­ Stars",
    emojis: ["â­","ðŸŒŸ","âœ¨","ðŸ’«","ðŸŒ ","âš¡","ðŸŽ‡","ðŸŽ†"]
  },
  {
    id: "hearts", label: "â¤ï¸ Hearts",
    emojis: ["â¤ï¸","ðŸ§¡","ðŸ’›","ðŸ’š","ðŸ’™","ðŸ’œ","ðŸ–¤","ðŸ¤","ðŸ’•","ðŸ’–","ðŸ’—","ðŸ’“","ðŸ’","ðŸ’˜","ðŸ’ž","ðŸ’”"]
  },
  {
    id: "happy", label: "ðŸ˜Š Happy",
    emojis: ["ðŸ˜Š","ðŸ˜„","ðŸ¤—","ðŸ˜","ðŸ¥³","ðŸ˜‚","ðŸ¤©","ðŸ˜Ž","ðŸ˜","ðŸ¥°"]
  },
  {
    id: "like", label: "ðŸ‘ Like",
    emojis: ["ðŸ‘","ðŸ‘","ðŸ™Œ","ðŸ’ª","ðŸ”¥","âœ…","ðŸŽ‰","ðŸŽŠ","ðŸ¤œ","âœŒï¸"]
  },
  {
    id: "subscribe", label: "ðŸ”” Award",
    emojis: ["ðŸ””","ðŸ“¢","ðŸ“£","ðŸ†","ðŸ¥‡","ðŸŽ–ï¸","ðŸ…","ðŸ‘‘"]
  },
  {
    id: "misc", label: "ðŸŒˆ Fun",
    emojis: ["ðŸš€","ðŸ’¡","ðŸ“š","ðŸŽ¯","ðŸŒˆ","ðŸ’Ž","ðŸŒº","ðŸŽ­","ðŸ¦‹","ðŸŒ¸"]
  }
];

const themes = [
  { id: "royal", name: "Royal Blue" },
  { id: "black", name: "Pure Black" },
  { id: "green", name: "Disha Green" },
  { id: "cyber", name: "Cyber Dark" },
  { id: "gold", name: "Warm Gold" }
];

const vocabDictionary = {
  "à¤…à¤²à¤¸à¤ƒ": "à¤†à¤²à¤¸à¥€ / à¤¨à¤¿à¤•à¤®à¥à¤®à¤¾",
  "à¤•à¤¾à¤°à¥à¤£à¤¿à¤•à¤ƒ": "à¤¦à¤¯à¤¾à¤²à¥ / à¤¦à¤¯à¤¾à¤µà¤¾à¤¨",
  "à¤¦à¥à¤°à¥à¤—à¤¤à¥‡à¤­à¥à¤¯à¤ƒ": "à¤¸à¤‚à¤•à¤Ÿà¤—à¥à¤°à¤¸à¥à¤¤à¥‹à¤‚ à¤•à¥‹ / à¤¨à¤¿à¤°à¥à¤§à¤¨à¥‹à¤‚ à¤•à¥‹",
  "à¤ªà¥à¤°à¤¤à¥à¤¯à¤¹à¤®à¥": "à¤ªà¥à¤°à¤¤à¤¿à¤¦à¤¿à¤¨ / à¤¹à¤° à¤°à¥‹à¤œ",
  "à¤°à¤¿à¤ªà¥à¤ƒ": "à¤¶à¤¤à¥à¤°à¥ / à¤¦à¥à¤¶à¥à¤®à¤¨",
  "à¤œà¤¾à¤ à¤°à¥‡à¤£": "à¤‰à¤¦à¤° à¤¸à¤®à¥à¤¬à¤¨à¥à¤§à¥€ / à¤ªà¥‡à¤Ÿ à¤•à¥€ à¤†à¤—",
  "à¤¤à¥à¤¨à¥à¤¦à¤ªà¤°à¤¿à¤®à¥ƒà¤œà¤¾à¤ƒ": "à¤¤à¥‹à¤‚à¤¦ à¤¬à¤¢à¤¼à¤¾à¤¨à¥‡ à¤µà¤¾à¤²à¥‡ / à¤†à¤²à¤¸à¥€ à¤¹à¥‹à¤¨à¥‡ à¤•à¤¾ à¤¨à¤¾à¤Ÿà¤• à¤•à¤°à¤¨à¥‡ à¤µà¤¾à¤²à¥‡",
  "à¤¸à¥Œà¤•à¤°à¥à¤¯à¤®à¥‚à¤²à¤¾": "à¤¸à¥à¤µà¤¿à¤§à¤¾à¤œà¤¨à¤• / à¤¸à¥à¤– à¤•à¤¾ à¤®à¥‚à¤²",
  "à¤¸à¤œà¤¾à¤¤à¥€à¤¨à¤¾à¤®à¥": "à¤…à¤ªà¤¨à¥€ à¤œà¤¾à¤¤à¤¿à¤¯à¥‹à¤‚ à¤•à¤¾ / à¤…à¤ªà¤¨à¥‡ à¤¸à¤®à¤¾à¤¨ à¤²à¥‹à¤—à¥‹à¤‚ à¤•à¤¾",
  "à¤•à¥ƒà¤¤à¥à¤°à¤¿à¤®à¤¾à¤²à¤¸à¥à¤¯à¤®à¥": "à¤¬à¤¨à¤¾à¤µà¤Ÿà¥€ à¤†à¤²à¤¸à¥à¤¯",
  "à¤¬à¤¹à¥à¤¦à¥à¤°à¤µà¥à¤¯à¤µà¥à¤¯à¤¯à¤®à¥": "à¤…à¤§à¤¿à¤• à¤§à¤¨ à¤•à¤¾ à¤–à¤°à¥à¤š",
  "à¤ªà¤°à¤¾à¤®à¥ƒà¤·à¥à¤Ÿà¤®à¥": "à¤µà¤¿à¤šà¤¾à¤° à¤•à¤¿à¤¯à¤¾ à¤—à¤¯à¤¾",
  "à¤¬à¥à¤¦à¥à¤§à¥à¤¯à¤¾": "à¤¬à¥à¤¦à¥à¤§à¤¿ à¤¸à¥‡ / à¤®à¤¤à¤¿ à¤¸à¥‡",
  "à¤ªà¥à¤°à¤®à¤¾à¤¦à¤ƒ": "à¤­à¥‚à¤² / à¤…à¤¸à¤¾à¤µà¤§à¤¾à¤¨à¥€ / à¤†à¤²à¤¸à¥à¤¯",
  "à¤•à¤Ÿà¥ˆà¤°à¥à¤µà¤¾à¤¸à¥à¤®à¤¾à¤¨à¥": "à¤šà¤Ÿà¤¾à¤ˆ à¤¯à¤¾ à¤—à¥€à¤²à¥‡ à¤µà¤¸à¥à¤¤à¥à¤° à¤¸à¥‡ à¤¹à¤®à¥‡à¤‚",
  "à¤ªà¥à¤°à¤¾à¤µà¥ƒà¤£à¥‹à¤¤à¤¿": "à¤¢à¤•à¤¤à¤¾ à¤¹à¥ˆ / à¤¢à¤• à¤¦à¥‡à¤¤à¤¾ à¤¹à¥ˆ",
  "à¤¤à¥‚à¤·à¥à¤£à¥€à¤®à¥": "à¤®à¥Œà¤¨ / à¤¶à¤¾à¤‚à¤¤",
  "à¤µà¤¾à¤šà¤¾à¤²à¤¾à¤ƒ": "à¤¬à¤¹à¥à¤¤ à¤¬à¥‹à¤²à¤¨à¥‡ à¤µà¤¾à¤²à¥‡ / à¤¬à¤¡à¤¼à¤¬à¥‹à¤²à¥‡",
  "à¤¨à¤¿à¤¯à¥‹à¤—à¤¿à¤ªà¥à¤°à¥à¤·à¥ˆà¤ƒ": "à¤°à¤¾à¤œà¤•à¤°à¥à¤®à¤šà¤¾à¤°à¤¿à¤¯à¥‹à¤‚ à¤¦à¥à¤µà¤¾à¤°à¤¾ / à¤…à¤²à¤¸à¤¶à¤¾à¤²à¤¾ à¤•à¥‡ à¤¸à¥‡à¤µà¤•à¥‹à¤‚ à¤¦à¥à¤µà¤¾à¤°à¤¾",
  "à¤•à¥‡à¤¶à¥‡à¤·à¥à¤µà¤¾à¤•à¥ƒà¤·à¥à¤¯": "à¤¬à¤¾à¤²à¥‹à¤‚ à¤•à¥‹ à¤ªà¤•à¤¡à¤¼à¤•à¤° à¤–à¥€à¤‚à¤šà¤¤à¥‡ à¤¹à¥à¤",
  "à¤ªà¤¤à¤¿à¤°à¥‡à¤µ": "à¤ªà¤¤à¤¿ à¤¹à¥€",
  "à¤œà¤¨à¤¨à¥€": "à¤®à¤¾à¤¤à¤¾ / à¤®à¤¾à¤"
};

const state = {
  slides: [],
  index: 0,
  panel: null,
  saveTimer: null,
  theme: localStorage.getItem(THEME_KEY) || "royal",
  
  // Quiz states
  flatMCQs: [],

  // Sticker states
  stickers: {},
  selectedStickerId: null,
  activeStickerCategory: "stars"
};

const els = {
  content: document.getElementById("slideContent"),
  slideMeter: document.getElementById("footerMeter"), // Footer slide meter
  progress: document.getElementById("progressFill"),
  prev: document.getElementById("prevBtn"),
  next: document.getElementById("nextBtn"),
  fullscreen: document.getElementById("fullscreenBtn"),
  panel: document.getElementById("sidePanel"),
  panelTitle: document.getElementById("panelTitle"),
  panelEyebrow: document.getElementById("panelEyebrow"),
  panelBody: document.getElementById("panelBody"),
  closePanel: document.getElementById("closePanel"),
  railButtons: document.querySelectorAll(".rail-button[data-panel]")
};

document.body.dataset.theme = themes.some((theme) => theme.id === state.theme) ? state.theme : "royal";
updateSmartScale();

async function loadSlides() {
  try {
    const response = await fetch("slides.json", { cache: "no-store" });
    if (!response.ok) throw new Error("slides.json not found");
    state.slides = await response.json();
    
    // Initialize questions list
    initializeFlatMCQs();
    applySavedEdits();
    loadQuestionStates();
    loadStickers();
    
    renderSlide();
  } catch (error) {
    els.content.innerHTML = "<p class=\"teaching-line\">Presentation à¤•à¥‹ local server à¤¸à¥‡ à¤–à¥‹à¤²à¥‡à¤‚ à¤¤à¤¾à¤•à¤¿ slides.json load à¤¹à¥‹ à¤¸à¤•à¥‡à¥¤</p>";
  }
}

function initializeFlatMCQs() {
  state.flatMCQs = [];
  state.slides.forEach((slide, slideIdx) => {
    if (slide.isCover) return;
    if (slide.mcqs && slide.mcqs.length) {
      slide.mcqs.forEach((mcq, mcqIdx) => {
        state.flatMCQs.push({
          slideIndex: slideIdx,
          mcqIndex: mcqIdx,
          mcq: mcq,
          id: state.flatMCQs.length + 1,
          status: "unanswered"
        });
      });
    }
  });
}

function saveQuestionStates() {
  // No-op to match karnsdanvirta behaviour (no persistence of MCQs to localStorage)
}

function loadQuestionStates() {
  // No-op to match karnsdanvirta behaviour (no persistence of MCQs to localStorage)
}

function applySavedEdits() {
  const edits = readStoredEdits();
  state.slides.forEach((slide) => {
    const editedContent = edits[String(slide.id)];
    if (editedContent) {
      slide.content = editedContent;
    }
  });
}

function readStoredEdits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function persistSlideContent(slide) {
  const edits = readStoredEdits();
  edits[String(slide.id)] = slide.content;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(edits));
}

function renderSlide() {
  if (state.slides.length === 0) return;
  const slide = currentSlide();
  renderSlideContentOnly(slide);

  const total = state.slides.length;
  // Footer Meter shows e.g., "1/8"
  if (els.slideMeter) {
    els.slideMeter.textContent = `${state.index + 1}/${total}`;
    els.slideMeter.setAttribute("aria-label", `Slide ${state.index + 1} of ${total}`);
  }
  els.progress.style.width = `${((state.index + 1) / total) * 100}%`;
  els.prev.disabled = state.index === 0;
  els.next.disabled = state.index === total - 1;

  if (state.panel) renderPanel(state.panel);

  state.selectedStickerId = null;
  renderStickersOnSlide();
}

function currentSlide() {
  return state.slides[state.index];
}

function renderSlideContentOnly(slide) {
  let html = "";
  
  // Render Cover Slide if isCover is true
  if (slide.isCover) {
    const totalMCQs = state.flatMCQs.length;
    html = `
      <div class="cover-slide-container" style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; text-align: center; padding: clamp(20px, calc(30px * var(--smart-scale)), 50px); max-width: 900px; margin: 0 auto; gap: clamp(16px, calc(24px * var(--smart-scale)), 36px);">
        <header class="cover-header" style="animation: fadeInUp 0.6s ease;">
          <h1 class="cover-title" style="font-size: clamp(32px, calc(48px * var(--smart-scale)), 64px); font-weight: 900; margin: 0; background: linear-gradient(135deg, #fff, var(--accent-2)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; line-height: 1.45; padding: 12px 0;">
            ${slide.title}
          </h1>
        </header>
        
        <div class="cover-author-card" style="animation: fadeInUp 0.8s ease; display: flex; flex-direction: column; gap: 4px; padding: 12px 24px; border-radius: 12px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(var(--accent-2-rgb), 0.2);">
          <span style="font-size: 14px; text-transform: uppercase; letter-spacing: 1px; color: var(--accent-2); font-weight: 800;">${slide.authorSubtitle}</span>
          <h3 style="font-size: clamp(20px, calc(26px * var(--smart-scale)), 36px); font-weight: 800; margin: 0; color: #fff;">${slide.author}</h3>
        </div>
        
        <div class="cover-desc-box" style="animation: fadeInUp 1s ease; border-left: 4px solid var(--accent); padding: 8px 18px; text-align: left; background: rgba(var(--accent-rgb), 0.04); border-radius: 0 12px 12px 0; width: 100%;">
          <p style="font-size: clamp(16px, calc(19px * var(--smart-scale)), 24px); line-height: 1.6; margin: 0; color: var(--muted);">${slide.description}</p>
        </div>
        
        <div class="cover-overview-box" style="animation: fadeInUp 1.1s ease; display: flex; align-items: flex-start; gap: 12px; padding: 16px 20px; border-radius: 12px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); text-align: left; width: 100%;">
          <span style="font-size: 28px; line-height: 1;">ðŸ“–</span>
          <p style="font-size: clamp(16px, calc(18px * var(--smart-scale)), 22px); line-height: 1.55; margin: 0; color: var(--ink);">${slide.introText}</p>
        </div>
        
        <button class="pulsing-gradient-btn" style="animation: fadeInUp 1.2s ease; margin-top: 10px; cursor: pointer; border: none; outline: none; border-radius: 30px; font-weight: 900; color: #fff; padding: 14px 44px; font-size: clamp(18px, calc(22px * var(--smart-scale)), 28px); transition: all 0.3s ease; box-shadow: 0 10px 30px rgba(var(--accent-rgb), 0.3); background: linear-gradient(135deg, var(--accent), var(--accent-2));" onclick="goToSlide(1)">
          à¤ªà¤¾à¤  à¤¶à¥à¤°à¥‚ à¤•à¤°à¥‡à¤‚
        </button>
      </div>
    `;
    els.content.innerHTML = html;
    
    // Trigger animations
    const newContent = els.content.cloneNode(true);
    els.content.parentNode.replaceChild(newContent, els.content);
    els.content = newContent;
    return;
  }

  // Build normal text layout
  let textHtml = "";
  if (slide.title) {
    textHtml += `<h2 class="slide-title">${slide.title}</h2>`;
  }
  
  if (Array.isArray(slide.content)) {
    slide.content.forEach((line) => {
      const cleanLine = line.trim();
      if (!cleanLine) return;
      
      const isPoetrySlide = Array.isArray(slide.content) && slide.content.some(l => {
        const cl = l.trim();
        return cl.includes("à¥¥") || (cl.includes("à¥¤") && cl.length < 60);
      });
      
      const isShloka = cleanLine.includes("à¥¥") || 
                       (cleanLine.includes("à¥¤") && cleanLine.length < 75) ||
                       (isPoetrySlide && cleanLine.length < 80);
      
      // Process text to insert vocabulary tooltips
      const processedLine = wrapVocabularyWords(cleanLine);
      
      if (isShloka) {
        textHtml += `<p class="teaching-line shloka-line" style="text-align: center; font-weight: 800; color: var(--accent-2); margin-bottom: clamp(12px, calc(16px * var(--smart-scale)), 22px); display: block; width: 100%;">${processedLine}</p>`;
      } else {
        textHtml += `<p class="teaching-line">${processedLine}</p>`;
      }
    });
  } else if (typeof slide.content === "string") {
    textHtml += wrapVocabularyWords(slide.content);
  }

  // Combine into split view if image exists
  if (slide.image) {
    let imagesHtml = "";
    let imgCount = 1;

    // Helper to generate labels for a specific image index
    const getLabelsHtml = (imgIdx) => {
      if (!slide.labels || !Array.isArray(slide.labels)) return "";
      return slide.labels
        .filter(lbl => lbl.imgIndex === imgIdx)
        .map(lbl => `<span class="image-label" style="left: ${lbl.x}%; top: ${lbl.y}%;">${lbl.text}</span>`)
        .join("");
    };

    if (Array.isArray(slide.image)) {
      imgCount = slide.image.length;
      imagesHtml = slide.image.map((src, idx) => {
        const labelsHtml = getLabelsHtml(idx);
        return `
          <div class="image-wrapper">
            <img src="${src}" alt="${slide.title || 'Slide Visual'}">
            ${labelsHtml}
          </div>
        `;
      }).join("");
    } else {
      const labelsHtml = getLabelsHtml(0);
      imagesHtml = `
        <div class="image-wrapper">
          <img src="${slide.image}" alt="${slide.title || 'Slide Visual'}">
          ${labelsHtml}
        </div>
      `;
    }

    html = `
      <div class="split-board-container">
        <div class="board-text-side">
          ${textHtml}
        </div>
        <div class="board-image-side" style="--image-count: ${imgCount};">
          ${imagesHtml}
        </div>
      </div>
    `;
  } else {
    html = textHtml;
  }
  
  els.content.innerHTML = html;
  
  const newContent = els.content.cloneNode(true);
  els.content.parentNode.replaceChild(newContent, els.content);
  els.content = newContent;
}

function wrapVocabularyWords(line) {
  // If line contains brackets (like intro rules) or is HTML tags, don't parse it
  if (line.startsWith("[") && line.endsWith("]")) {
    return line;
  }
  
  // Split words by whitespace, keeping track of punctuation
  const words = line.split(/(\s+)/);
  return words.map(part => {
    // If it's whitespace, return as is
    if (/^\s+$/.test(part)) return part;
    
    // Extract core word and punctuation
    const match = part.match(/^([à¥¤à¥¥\s,.;!?()\-â€œâ€]*)(.*?)([à¥¤à¥¥\s,.;!?()\-â€œâ€]*)$/);
    if (!match) return part;
    
    const prefix = match[1];
    const coreWord = match[2];
    const suffix = match[3];
    
    if (!coreWord) return part;
    
    // Check in dictionary
    if (vocabDictionary[coreWord]) {
      return `${prefix}<span class="vocab-word" data-vocab="${vocabDictionary[coreWord]}">${coreWord}</span>${suffix}`;
    }
    
    // Fallback substring checks for slightly inflected words
    const foundKey = Object.keys(vocabDictionary).find(key => coreWord.includes(key) && key.length > 3);
    if (foundKey) {
      const parts = coreWord.split(foundKey);
      return `${prefix}${parts[0]}<span class="vocab-word" data-vocab="${vocabDictionary[foundKey]}">${foundKey}</span>${parts[1]}${suffix}`;
    }
    
    return part;
  }).join("");
}

function openPanel(type) {
  state.panel = type;
  renderPanel(type);
  els.panel.classList.add("open");
  els.panel.setAttribute("aria-hidden", "false");
  els.railButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.panel === type);
  });
}

function closePanel() {
  state.panel = null;
  els.panel.classList.remove("open");
  els.panel.setAttribute("aria-hidden", "true");
  els.railButtons.forEach((button) => button.classList.remove("active"));
}

function renderPanel(type) {
  const slide = currentSlide();
  const labels = {
    index: "Index",
    summary: "Summary",
    mcqs: "Quiz",
    subjectives: "Subjective",
    themes: "Theme Switcher",
    edit: "Edit Slide Text",
    stickers: "Emoji Stickers"
  };

  els.panelEyebrow.textContent = (type === "themes") ? "Configuration" : `Slide ${slide.id || (state.index + 1)}`;
  els.panelTitle.textContent = labels[type] || "Panel";
  els.panelBody.innerHTML = "";

  if (type === "index") {
    renderIndexPanel();
    return;
  }

  if (type === "summary") {
    const box = document.createElement("div");
    box.className = "summary-text";
    box.innerHTML = slide.summary || "à¤¸à¤¾à¤°à¤¾à¤‚à¤¶ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤";
    els.panelBody.appendChild(box);
    return;
  }

  if (type === "mcqs") {
    renderMcqs(slide);
    return;
  }

  if (type === "subjectives") {
    renderSubjectives(slide);
    return;
  }

  if (type === "themes") {
    renderThemes();
    return;
  }

  if (type === "stickers") {
    renderStickerPanel();
    return;
  }

  renderEditor(slide);
}

function renderIndexPanel() {
  let drawerHtml = `
    <div class="drawer-list" style="display: flex; flex-direction: column; gap: 8px; max-height: 100%; overflow-y: auto; padding-right: 4px;">
  `;
  
  state.slides.forEach((slide, idx) => {
    const isCurrent = state.index === idx;
    
    // Format a friendly display name for the slide
    let displayName = slide.title || `à¤¸à¥à¤²à¤¾à¤‡à¤¡ ${idx + 1}`;
    
    // Clean up title prefix for cleaner list
    displayName = displayName.replace("à¤ªà¥à¤°à¤¥à¤®à¤ƒ à¤ªà¤¾à¤ à¤ƒ - à¤®à¤™à¥à¤—à¤²à¤®à¥ - ", "");
    displayName = displayName.replace("à¤ªà¥à¤°à¤¥à¤®à¤ƒ à¤ªà¤¾à¤ à¤ƒ - à¤®à¤™à¥à¤—à¤²à¤®à¥", "à¤®à¤‚à¤—à¤²à¤®à¥ (à¤®à¥à¤–à¥à¤¯ à¤ªà¥ƒà¤·à¥à¤ )");
    
    let icon = "ðŸ“„";
    if (slide.isCover) icon = "ðŸ ";
    else if (slide.title && slide.title.includes("à¤®à¤¨à¥à¤¤à¥à¤°")) icon = "ðŸ•‰ï¸";
    else if (slide.title && (slide.title.includes("à¤ªà¤°à¤¿à¤šà¤¯") || slide.title.includes("à¤­à¥‚à¤®à¤¿à¤•à¤¾"))) icon = "ðŸ“–";
    else if (slide.title && slide.title.includes("à¤¶à¤¬à¥à¤¦à¤¾à¤°à¥à¤¥")) icon = "âœï¸";

    drawerHtml += `
      <button class="drawer-item${isCurrent ? " active-glow" : ""}" style="display: flex; align-items: center; justify-content: space-between; padding: 11px 16px; border: 1px solid ${isCurrent ? "var(--accent-2)" : "rgba(255,255,255,0.05)"}; border-radius: 8px; background: ${isCurrent ? "rgba(var(--accent-rgb), 0.15)" : "rgba(0,0,0,0.18)"}; color: #fff; cursor: pointer; text-align: left; transition: all 0.2s;" onclick="goToSlide(${idx}); if(window.innerWidth < 768) closePanel();">
        <span style="font-weight:700; font-size:14px; display:flex; align-items:center; gap:8px;">
          <span>${icon}</span>
          <span>${idx + 1}. ${displayName}</span>
        </span>
      </button>
    `;
  });
  
  drawerHtml += `</div>`;
  els.panelBody.innerHTML = drawerHtml;
}

function renderMcqs(slide) {
  if (!slide.mcqs || !slide.mcqs.length) {
    els.panelBody.innerHTML = "<div class=\"summary-text\">à¤‡à¤¸ slide à¤¸à¥‡ à¤•à¥‹à¤ˆ à¤¸à¤¾à¤°à¥à¤¥à¤• MCQ à¤†à¤µà¤¶à¥à¤¯à¤• à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¥¤</div>";
    return;
  }

  slide.mcqs.forEach((mcq, index) => {
    const card = document.createElement("article");
    card.className = "mcq-card";
    card.dataset.mcqIndex = index;
    card.id = `mcq-card-${index}`;

    const question = document.createElement("h3");
    question.textContent = `${index + 1}. ${mcq.question || mcq.q}`;
    card.appendChild(question);

    const correctIdx = mcq.correctIndex !== undefined ? mcq.correctIndex : mcq.ans;
    const correctAnswer = mcq.options[correctIdx];

    // Read saved status for this specific MCQ
    const qItem = state.flatMCQs.find(q => q.slideIndex === state.index && q.mcqIndex === index);
    const savedStatus = qItem ? qItem.status : null;

    mcq.options.forEach((option) => {
      const button = document.createElement("button");
      button.className = "option-button";
      button.textContent = option;
      
      if (savedStatus && savedStatus !== "unanswered") {
        button.disabled = true;
        if (option === correctAnswer) button.classList.add("correct");
        if (savedStatus === "wrong" && option === mcq.options[mcq.selectedAns]) {
          button.classList.add("incorrect");
        }
      } else {
        button.addEventListener("click", () => selectOption(card, button, option, correctAnswer, mcq.explanation));
      }
      
      card.appendChild(button);
    });

    if (savedStatus && savedStatus !== "unanswered" && mcq.explanation) {
      const chip = document.createElement("div");
      chip.className = "answer-chip";
      chip.style.display = "flex";
      chip.style.flexDirection = "column";
      chip.style.alignItems = "flex-start";
      chip.style.gap = "8px";
      
      const correctText = document.createElement("span");
      correctText.textContent = `à¤¸à¤¹à¥€ à¤‰à¤¤à¥à¤¤à¤°: ${correctAnswer}`;
      chip.appendChild(correctText);
      
      const expText = document.createElement("span");
      expText.style.color = "var(--ink)";
      expText.style.fontSize = "15px";
      expText.style.fontWeight = "normal";
      expText.textContent = `à¤µà¥à¤¯à¤¾à¤–à¥à¤¯à¤¾: ${mcq.explanation}`;
      chip.appendChild(expText);
      card.appendChild(chip);
    }

    els.panelBody.appendChild(card);
  });
}

function selectOption(card, selectedButton, selected, answer, explanation) {
  const mcqCardIndex = parseInt(card.dataset.mcqIndex, 10);
  const slide = currentSlide();
  
  // Store user selection inside the slide object to restore on reload
  const correctIdx = slide.mcqs[mcqCardIndex].correctIndex !== undefined ? slide.mcqs[mcqCardIndex].correctIndex : slide.mcqs[mcqCardIndex].ans;
  const selIdx = slide.mcqs[mcqCardIndex].options.indexOf(selected);
  slide.mcqs[mcqCardIndex].selectedAns = selIdx;

  card.querySelectorAll(".option-button").forEach((button) => {
    button.disabled = true;
    if (button.textContent === answer) button.classList.add("correct");
  });

  const isCorrect = selected === answer;
  if (!isCorrect) selectedButton.classList.add("incorrect");

  const qItem = state.flatMCQs.find(q => q.slideIndex === state.index && q.mcqIndex === mcqCardIndex);
  if (qItem) {
    qItem.status = isCorrect ? "correct" : "wrong";
    saveQuestionStates();
  }

  const chip = document.createElement("div");
  chip.className = "answer-chip";
  chip.style.display = "flex";
  chip.style.flexDirection = "column";
  chip.style.alignItems = "flex-start";
  chip.style.gap = "8px";
  
  const correctText = document.createElement("span");
  correctText.textContent = `à¤¸à¤¹à¥€ à¤‰à¤¤à¥à¤¤à¤°: ${answer}`;
  chip.appendChild(correctText);
  
  if (explanation) {
    const expText = document.createElement("span");
    expText.style.color = "var(--ink)";
    expText.style.fontSize = "15px";
    expText.style.fontWeight = "normal";
    expText.textContent = `à¤µà¥à¤¯à¤¾à¤–à¥à¤¯à¤¾: ${explanation}`;
    chip.appendChild(expText);
  }
  
  card.appendChild(chip);
}

function renderSubjectives(slide) {
  if (!slide.subjective || slide.subjective.length === 0) {
    els.panelBody.innerHTML = "<div class=\"summary-text\">à¤ªà¥à¤°à¤¶à¥à¤¨ à¤‰à¤ªà¤²à¤¬à¥à¤§ à¤¨à¤¹à¥€à¤‚ à¤¹à¥ˆà¤‚à¥¤</div>";
    return;
  }

  const list = document.createElement("div");
  list.className = "subjective-list";
  
  slide.subjective.forEach((q, idx) => {
    const item = document.createElement("div");
    const questionText = q.question || q.q;
    const answerText = q.answer || q.a;
    item.innerHTML = `<strong>à¤ªà¥à¤°à¤¶à¥à¤¨ ${idx + 1}: ${questionText}</strong><br><span style="color: var(--muted); margin-top:12px; display:block;"><strong>à¤‰à¤¤à¥à¤¤à¤°:</strong> ${answerText}</span>`;
    list.appendChild(item);
  });
  
  els.panelBody.appendChild(list);
}

function highlightMCQ(mcqIndex) {
  openPanel("mcqs");
  setTimeout(() => {
    const cards = els.panelBody.querySelectorAll(".mcq-card");
    const targetCard = cards[mcqIndex];
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      targetCard.classList.add("highlight-glow");
      setTimeout(() => targetCard.classList.remove("highlight-glow"), 2000);
    }
  }, 120);
}
window.highlightMCQ = highlightMCQ; // Make it globally accessible

// Click handler for vocabulary words and image zooming
document.addEventListener("click", (e) => {
  const vocabEl = e.target.closest(".vocab-word");
  if (vocabEl) {
    showVocabToast(vocabEl.textContent, vocabEl.dataset.vocab);
    return;
  }

  const clickedWrapper = e.target.closest(".image-wrapper");
  const zoomedWrappers = document.querySelectorAll(".image-wrapper.zoomed");
  
  if (clickedWrapper) {
    e.stopPropagation();
    if (clickedWrapper.classList.contains("zoomed")) {
      clickedWrapper.classList.remove("zoomed");
    } else {
      zoomedWrappers.forEach(w => w.classList.remove("zoomed"));
      clickedWrapper.classList.add("zoomed");
    }
  } else {
    zoomedWrappers.forEach(w => w.classList.remove("zoomed"));
  }
});

function showVocabToast(word, definition) {
  let toast = document.getElementById("vocabToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "vocabToast";
    toast.style.position = "absolute";
    toast.style.bottom = "24px";
    toast.style.right = "24px";
    toast.style.zIndex = "1000";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "8px";
    toast.style.background = "var(--container-2)";
    toast.style.border = "1px solid var(--accent-2)";
    toast.style.boxShadow = "0 8px 32px rgba(0,0,0,0.6)";
    toast.style.transition = "all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1)";
    toast.style.transform = "translateY(100px)";
    toast.style.opacity = "0";
    document.querySelector(".board-card").appendChild(toast);
  }
  
  toast.innerHTML = `<span style="font-weight:800; color:#fff;">${word}</span>: <span style="color:var(--accent-2); font-weight:700;">${definition}</span>`;
  toast.style.transform = "translateY(0)";
  toast.style.opacity = "1";
  
  clearTimeout(window.vocabToastTimer);
  window.vocabToastTimer = setTimeout(() => {
    toast.style.transform = "translateY(100px)";
    toast.style.opacity = "0";
  }, 3500);
}

function renderEditor(slide) {
  const wrapper = document.createElement("div");
  wrapper.className = "edit-box";

  const textarea = document.createElement("textarea");
  textarea.className = "edit-area";
  textarea.value = Array.isArray(slide.content) ? slide.content.join("\n") : (slide.content || "");
  textarea.setAttribute("aria-label", "Edit current slide text");

  const actions = document.createElement("div");
  actions.className = "edit-actions";

  const status = document.createElement("span");
  status.className = "save-status";
  status.textContent = "Live edit ready";

  const saveButton = document.createElement("button");
  saveButton.className = "save-button";
  saveButton.textContent = "Save";

  const getEditedContent = () => {
    if (Array.isArray(slide.content)) {
      return textarea.value.split("\n").map(l => l.trim()).filter(Boolean);
    }
    return textarea.value;
  };

  const save = () => {
    slide.content = getEditedContent();
    persistSlideContent(slide);
    renderSlideContentOnly(slide);
    status.textContent = "Saved";
  };

  textarea.addEventListener("input", () => {
    clearTimeout(state.saveTimer);
    slide.content = getEditedContent();
    renderSlideContentOnly(slide);
    status.textContent = "Editing...";
    state.saveTimer = setTimeout(save, 500);
  });

  saveButton.addEventListener("click", save);
  actions.append(status, saveButton);
  wrapper.append(textarea, actions);
  els.panelBody.appendChild(wrapper);
  textarea.focus();
}

function renderThemes() {
  const list = document.createElement("div");
  list.className = "theme-list";

  themes.forEach((theme) => {
    const button = document.createElement("button");
    button.className = `theme-option${document.body.dataset.theme === theme.id ? " active" : ""}`;
    button.type = "button";
    button.innerHTML = `<span class="theme-name">${theme.name}</span><span class="theme-swatch ${theme.id}"></span>`;
    button.addEventListener("click", () => setTheme(theme.id));
    list.appendChild(button);
  });

  els.panelBody.appendChild(list);
}

function setTheme(themeId) {
  state.theme = themeId;
  document.body.dataset.theme = themeId;
  localStorage.setItem(THEME_KEY, themeId);
  if (state.panel === "themes") renderPanel("themes");
}

function goToSlide(targetIndex) {
  if (targetIndex < 0 || targetIndex >= state.slides.length) return;
  state.index = targetIndex;
  renderSlide();
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

function updateSmartScale() {
  const width = window.innerWidth || 1280;
  const height = window.innerHeight || 720;
  const diagonalFactor = Math.sqrt((width * height) / (1920 * 1080));
  const widthFactor = width / 1920;
  const heightFactor = height / 1080;
  const rawScale = (diagonalFactor * 0.5) + (Math.min(widthFactor, heightFactor) * 0.5);
  const smartScale = Math.min(1.18, Math.max(0.82, rawScale));
  document.documentElement.style.setProperty("--smart-scale", smartScale.toFixed(3));
  document.documentElement.dataset.viewport = `${width}x${height}`;
}

els.prev.addEventListener("click", () => goToSlide(state.index - 1));
els.next.addEventListener("click", () => goToSlide(state.index + 1));
els.fullscreen.addEventListener("click", toggleFullscreen);
els.closePanel.addEventListener("click", closePanel);

els.railButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (state.panel === button.dataset.panel) closePanel();
    else openPanel(button.dataset.panel);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.target.matches("textarea")) return;
  if (event.key === "ArrowRight") goToSlide(state.index + 1);
  if (event.key === "ArrowLeft") goToSlide(state.index - 1);
  if (event.key === "Escape" && state.panel) closePanel();
  if (event.key.toLowerCase() === "f") toggleFullscreen();
});

window.addEventListener("resize", updateSmartScale);
window.addEventListener("orientationchange", () => {
  setTimeout(updateSmartScale, 120);
});

document.addEventListener("fullscreenchange", () => {
  setTimeout(updateSmartScale, 120);
});

/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   EMOJI STICKER SYSTEM LOGIC
   â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function loadStickers() {
  try { state.stickers = JSON.parse(localStorage.getItem(STICKER_KEY) || "{}"); }
  catch { state.stickers = {}; }
}

function saveStickers() {
  localStorage.setItem(STICKER_KEY, JSON.stringify(state.stickers));
}


function currentStickerList() {
  const id = String(currentSlide().id);
  if (!state.stickers[id]) state.stickers[id] = [];
  return state.stickers[id];
}

function placeSticker(emoji) {
  currentStickerList().push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    emoji, x: 50, y: 50, size: 48
  });
  saveStickers();
  state.selectedStickerId = null;
  renderStickersOnSlide();
}

function deleteSticker(id) {
  const slideId = String(currentSlide().id);
  state.stickers[slideId] = (state.stickers[slideId] || []).filter(s => s.id !== id);
  saveStickers();
  state.selectedStickerId = null;
  renderStickersOnSlide();
}

function clearAllStickers() {
  const slideId = String(currentSlide().id);
  state.stickers[slideId] = [];
  saveStickers();
  state.selectedStickerId = null;
  renderStickersOnSlide();
}

function resizeSticker(id, delta) {
  const s = currentStickerList().find(s => s.id === id);
  if (!s) return;
  s.size = Math.max(24, Math.min(200, s.size + delta));
  saveStickers();
  renderStickersOnSlide();
}

/* â”€â”€ Render all stickers on current slide â”€â”€ */
function renderStickersOnSlide() {
  document.querySelectorAll(".slide-sticker, .sticker-sel-box, .sticker-toolbar-float").forEach(e => e.remove());
  const card = document.querySelector(".board-card");
  if (!card) return;

  currentStickerList().forEach(stk => {
    const el = document.createElement("div");
    el.className = "slide-sticker";
    el.dataset.stickerId = stk.id;
    el.textContent = stk.emoji;
    el.style.cssText = `font-size:${stk.size}px; left:${stk.x}%; top:${stk.y}%; transform:translate(-50%,-50%); position:absolute; cursor:grab; z-index:50; user-select:none; line-height:1;`;

    // --- Pointer: drag + tap detection ---
    let pX, pY, sX, sY, didDrag = false;

    el.addEventListener("pointerdown", e => {
      e.stopPropagation();
      el.setPointerCapture(e.pointerId);
      pX = e.clientX; pY = e.clientY;
      sX = stk.x; sY = stk.y;
      didDrag = false;
      el.style.cursor = "grabbing";
      document.querySelectorAll(".sticker-sel-box, .sticker-toolbar-float").forEach(x => x.remove());
    });

    el.addEventListener("pointermove", e => {
      if (pX == null) return;
      const dx = e.clientX - pX, dy = e.clientY - pY;
      if (!didDrag && (Math.abs(dx) > 4 || Math.abs(dy) > 4)) didDrag = true;
      if (!didDrag) return;
      const rect = card.getBoundingClientRect();
      stk.x = Math.max(2, Math.min(98, sX + (dx / rect.width) * 100));
      stk.y = Math.max(2, Math.min(98, sY + (dy / rect.height) * 100));
      el.style.left = stk.x + "%";
      el.style.top  = stk.y + "%";
    });

    el.addEventListener("pointerup", e => {
      el.style.cursor = "grab";
      if (pX == null) return;
      if (didDrag) {
        saveStickers();
      } else {
        // TAP: toggle selection
        state.selectedStickerId = state.selectedStickerId === stk.id ? null : stk.id;
      }
      pX = null;
      renderStickersOnSlide();
    });

    card.appendChild(el);

    // If selected â€” draw gold selection box + toolbar
    if (state.selectedStickerId === stk.id) {
      el.classList.add("selected");
      _drawSelBox(card, stk);
      _drawToolbar(card, stk);
    }
  });
}

/* â”€â”€ Selection box with corner handles â”€â”€ */
function _drawSelBox(card, stk) {
  const box = document.createElement("div");
  box.className = "sticker-sel-box";
  const pad = 8;
  const bSize = stk.size + pad * 2;
  box.style.cssText = `
    position:absolute; left:${stk.x}%; top:${stk.y}%;
    width:${bSize}px; height:${bSize}px;
    transform:translate(-50%,-50%);
    border:2px dashed #ffd700; border-radius:4px;
    pointer-events:none; z-index:51;
    box-shadow:0 0 8px rgba(255,215,0,0.4);
  `;

  ["tl","tr","bl","br"].forEach(c => {
    const h = document.createElement("div");
    h.style.cssText = `
      position:absolute; width:10px; height:10px;
      background:#ffd700; border-radius:2px; border:1px solid #333;
      pointer-events:auto; cursor:nwse-resize; z-index:52;
    `;
    if (c.includes("t")) h.style.top = "-5px"; else h.style.bottom = "-5px";
    if (c.includes("l")) h.style.left = "-5px"; else h.style.right = "-5px";
    // Resize handle
    _makeResizable(h, stk, card);
    box.appendChild(h);
  });

  card.appendChild(box);
}

/* â”€â”€ Floating toolbar above sticker â”€â”€ */
function _drawToolbar(card, stk) {
  const tb = document.createElement("div");
  tb.className = "sticker-toolbar-float";
  const topOff = stk.size / 2 + 18;
  tb.style.cssText = `
    position:absolute; left:${stk.x}%; top:calc(${stk.y}% - ${topOff}px);
    transform:translateX(-50%);
    display:flex; align-items:center; gap:4px;
    padding:4px 8px; border-radius:20px; z-index:60;
    background:rgba(30,30,40,0.92); backdrop-filter:blur(12px);
    border:1px solid rgba(255,215,0,0.3);
    box-shadow:0 4px 16px rgba(0,0,0,0.5);
  `;

  tb.addEventListener("pointerdown", e => e.stopPropagation());
  tb.addEventListener("click", e => e.stopPropagation());

  const btnCSS = `
    width:28px; height:28px; border:none; border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    font-size:16px; cursor:pointer; transition:all 0.2s;
  `;

  // Shrink âˆ’
  const shrink = document.createElement("button");
  shrink.style.cssText = btnCSS + "background:rgba(255,255,255,0.1); color:#fff;";
  shrink.textContent = "âˆ’";
  shrink.onmouseenter = () => shrink.style.background = "rgba(255,255,255,0.25)";
  shrink.onmouseleave = () => shrink.style.background = "rgba(255,255,255,0.1)";
  shrink.onclick = () => resizeSticker(stk.id, -12);

  // Size label
  const lbl = document.createElement("span");
  lbl.style.cssText = "color:#aaa; font-size:10px; min-width:30px; text-align:center;";
  lbl.textContent = stk.size + "px";

  // Grow +
  const grow = document.createElement("button");
  grow.style.cssText = btnCSS + "background:rgba(255,255,255,0.1); color:#fff;";
  grow.textContent = "+";
  grow.onmouseenter = () => grow.style.background = "rgba(255,255,255,0.25)";
  grow.onmouseleave = () => grow.style.background = "rgba(255,255,255,0.1)";
  grow.onclick = () => resizeSticker(stk.id, 12);

  // Delete ðŸ—‘
  const del = document.createElement("button");
  del.style.cssText = btnCSS + "background:rgba(255,60,60,0.15); color:#ff4444;";
  del.textContent = "ðŸ—‘ï¸";
  del.onmouseenter = () => del.style.background = "rgba(255,60,60,0.35)";
  del.onmouseleave = () => del.style.background = "rgba(255,60,60,0.15)";
  del.onclick = () => deleteSticker(stk.id);

  tb.append(shrink, lbl, grow, del);
  card.appendChild(tb);
}

/* â”€â”€ Drag-to-Resize via corner handle â”€â”€ */
function _makeResizable(handle, stk, card) {
  let startDist, startSize;
  handle.addEventListener("pointerdown", e => {
    e.stopPropagation();
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    const rect = card.getBoundingClientRect();
    const cx = rect.left + (stk.x / 100) * rect.width;
    const cy = rect.top + (stk.y / 100) * rect.height;
    startDist = Math.hypot(e.clientX - cx, e.clientY - cy);
    startSize = stk.size;

    const onM = ev => {
      const d = Math.hypot(ev.clientX - cx, ev.clientY - cy);
      if (startDist < 5) return;
      const ns = Math.max(24, Math.min(200, Math.round(startSize * d / startDist)));
      stk.size = ns;
      const el = document.querySelector(`[data-sticker-id="${stk.id}"]`);
      if (el) el.style.fontSize = ns + "px";
      const box = document.querySelector(".sticker-sel-box");
      if (box) { box.style.width = (ns + 16) + "px"; box.style.height = (ns + 16) + "px"; }
      const tb = document.querySelector(".sticker-toolbar-float");
      if (tb) tb.style.top = `calc(${stk.y}% - ${ns / 2 + 18}px)`;
      const l = document.querySelector(".sticker-toolbar-float span");
      if (l) l.textContent = ns + "px";
    };
    const onU = ev => {
      handle.releasePointerCapture(ev.pointerId);
      handle.removeEventListener("pointermove", onM);
      handle.removeEventListener("pointerup", onU);
      saveStickers();
    };
    handle.addEventListener("pointermove", onM);
    handle.addEventListener("pointerup", onU);
  });
}

/* â”€â”€ Sticker Panel (sidebar) â”€â”€ */
function renderStickerPanel() {
  els.panelEyebrow.textContent = `Slide ${currentSlide().id || state.index + 1}`;
  els.panelTitle.textContent = "Emoji Stickers";
  els.panelBody.innerHTML = "";

  const wrap = document.createElement("div");
  wrap.className = "sticker-panel-wrap";

  // Category tabs
  const tabs = document.createElement("div");
  tabs.className = "sticker-category-tabs";
  STICKER_CATEGORIES.forEach(cat => {
    const tab = document.createElement("button");
    tab.className = "sticker-cat-tab" + (state.activeStickerCategory === cat.id ? " active" : "");
    tab.textContent = cat.label;
    tab.onclick = () => { state.activeStickerCategory = cat.id; renderStickerPanel(); };
    tabs.appendChild(tab);
  });

  // Emoji grid â€” dense like phone keyboard
  const grid = document.createElement("div");
  grid.className = "sticker-emoji-grid";
  const activeCat = STICKER_CATEGORIES.find(c => c.id === state.activeStickerCategory);
  (activeCat?.emojis || []).forEach(emoji => {
    const btn = document.createElement("button");
    btn.className = "sticker-emoji-btn";
    btn.textContent = emoji;
    btn.onclick = () => placeSticker(emoji);
    grid.appendChild(btn);
  });

  // Clear all
  const clearBtn = document.createElement("button");
  clearBtn.className = "sticker-clear-btn";
  clearBtn.innerHTML = "ðŸ—‘ï¸ à¤‡à¤¸ Slide à¤•à¥‡ à¤¸à¤­à¥€ Stickers à¤¹à¤Ÿà¤¾à¤à¤‚";
  clearBtn.onclick = () => { if (confirm("à¤¸à¤­à¥€ stickers delete à¤•à¤°à¥‡à¤‚?")) clearAllStickers(); };

  wrap.append(tabs, grid, clearBtn);
  els.panelBody.appendChild(wrap);
}

// Document-level deselect: survives cloneNode DOM replacement
document.addEventListener("pointerup", e => {
  if (!state.selectedStickerId) return;
  if (e.target.closest(".slide-sticker, .sticker-sel-box, .sticker-toolbar-float")) return;
  if (e.target.closest(".board-card")) {
    state.selectedStickerId = null;
    renderStickersOnSlide();
  }
});

loadSlides();


