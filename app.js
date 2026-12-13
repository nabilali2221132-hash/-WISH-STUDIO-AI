// WISH STUDIO AI - Complete Production Engine (100% Free & Open-Source)
const OCCASIONS = [
  {
    id: 'jumuah', name: 'جمعة مباركة', main: 'جمعة', sub: 'مباركة',
    variants: [
      'اللهم في هذا اليوم الفضيل، اجعلنا ممن غفرت لهم، ورضيت عنهم، وحرمت وجوههم على النار.',
      'طابت جمعتكم بذكر الله، وعُطرت أيامكم بالصلاة على النبي ﷺ.',
      'جمعة عامرة بالخير والبركة وقبول الدعوات لكم ولأحبابكم.'
    ],
    prompt: 'islamic quran prayer rug rosary warm gold burgundy aesthetic flatlay photography'
  },
  {
    id: 'ramadan', name: 'رمضان كريم', main: 'رمضان', sub: 'كريم',
    variants: [
      'مبارك عليكم الشهر الفضيل، أعاده الله علينا وعليكم بالخير واليُمن والبركات.',
      'أهلّ الله علينا وعليكم شهر رمضان بالأمن والإيمان والسلامة والإسلام.',
      'كل عام وأنتم إلى الله أقرب، رمضان مبارك.'
    ],
    prompt: 'luxury ramadan lantern crescent moon warm golden lights islamic art'
  },
  {
    id: 'eid_fitr', name: 'عيد الفطر المبارك', main: 'عيد فطر', sub: 'مبارك',
    variants: [
      'تقبل الله منا ومنكم صالح الأعمال، وكل عام وأنتم بخير وعافية.',
      'يسرنا أن نتقدم إليكم بأصدق التهاني بمناسبة حلول عيد الفطر المبارك.',
      'عيدكم مبارك، وعساكم من عواده بالمسرات والأفراح.'
    ],
    prompt: 'festive eid celebration arabic coffee dates golden geometric luxury'
  },
  {
    id: 'eid_adha', name: 'عيد الأضحى المبارك', main: 'عيد أضحى', sub: 'مبارك',
    variants: [
      'أضحى مبارك، تقبل الله طاعاتكم وأدام أفراحكم بالخير والبركة.',
      'بأسمى آيات التهاني نبارك لكم حلول عيد الأضحى المبارك، وكل عام وأنتم بخير.',
      'كل عام وأنتم بخير بمناسبة عيد الأضحى السعيد.'
    ],
    prompt: 'eid al adha luxury islamic gold crescent floral elegant background'
  },
  {
    id: 'national', name: 'اليوم الوطني', main: 'يومنا', sub: 'الوطني',
    variants: [
      'دام عز الوطن وشموخه، وكل عام ووطننا الغالي في رفعة وازدهار.',
      'نفخر بانتمائنا ونجدد العهد بالبناء والعطاء في يوم الوطن المجيد.',
      'كل عام والوطن قيادةً وشعبًا بألف خير.'
    ],
    prompt: 'patriotic green gold abstract light waves celebration architectural'
  },
  {
    id: 'graduation', name: 'تهنئة تخرج', main: 'مبارك', sub: 'التخرج',
    variants: [
      'بكل فخر واعتزاز نبارك لكم هذا الإنجاز العلمي المتميز، ومنها للأعلى دائمًا.',
      'حصدتم ثمرة الجد والاجتهاد، ألف مبارك التخرج والنجاح الباهر.',
      'مبارك التخرج، مع أطيب التمنيات بمستقبل مشرق.'
    ],
    prompt: 'graduation cap diploma gold confetti luxury academic celebration'
  },
  {
    id: 'wedding', name: 'تهنئة زواج / خطوبة', main: 'بارك الله', sub: 'لكما',
    variants: [
      'بارك الله لكما وبارك عليكما وجمع بينكما في خير وسعادة دائمة.',
      'أجمل التهاني القلبية بمناسبة الزفاف السعيد، متمنين لكما حياة مليئة بالمودة.',
      'ألف مبارك الزواج، وبالرفاه والبنين.'
    ],
    prompt: 'luxury wedding gold rings white roses silk aesthetic photography'
  },
  {
    id: 'newborn', name: 'قدوم مولود جديد', main: 'مبارك', sub: 'المولود',
    variants: [
      'بورك لكم في الموهوب وشكرتم الواهب، جعله الله من مواليد السعادة.',
      'أهلاً بأجمل عطايا الرحمن، أنبته الله نباتًا حسنًا وأقرّ به أعين والديه.',
      'ألف مبارك قدوم المولود الجديد، يتربى في عزكم.'
    ],
    prompt: 'soft pastel baby gift flowers warm sunlight gentle aesthetic'
  },
  {
    id: 'launch', name: 'افتتاح فرع / إطلاق منتج', main: 'افتتاح', sub: 'جديد',
    variants: [
      'يسعدنا استقبالكم في فرعنا الجديد لنقدم لكم أفضل المنتجات والخدمات.',
      'خطوة جديدة نحو التميز، ندعوكم لمشاركتنا فرحة الافتتاح.',
      'أهلاً بكم في عالمنا الجديد من الجودة والابتكار.'
    ],
    prompt: 'modern retail store grand opening gold ribbon luxury architecture'
  },
  {
    id: 'thanks', name: 'شكر وتقدير / تكريم', main: 'شكر', sub: 'وتقدير',
    variants: [
      'تتقدم إدارة المؤسسة بخالص الشكر والتقدير لجهودكم المخلصة وعطائكم المتميز.',
      'بكل اعتزاز نثمن تفانيكم وإخلاصكم في العمل، دمتم نموذجًا للنجاح.',
      'شكرًا لعطائكم المستمر، مع تمنياتنا لكم بدوام التوفيق.'
    ],
    prompt: 'golden trophy award certificate luxury dark blue gold spotlight'
  },
  {
    id: 'holiday', name: 'إشعار إجازة رسمية', main: 'إجازة', sub: 'سعيدة',
    variants: [
      'نود إعلام عملاءنا الكرام بأننا سنكون في إجازة رسمية، على أن نستأنف العمل قريبًا.',
      'نتمنى لكم إجازة سعيدة وممتعة، ويسعدنا خدمتكم فور عودتنا.',
      'إشعار إجازة رسمية — كل عام وأنتم بخير.'
    ],
    prompt: 'calm minimalist calendar coffee desk warm sunlight aesthetic'
  },
  {
    id: 'event', name: 'دعوة فعالية / اجتماع', main: 'دعوة', sub: 'خاصة',
    variants: [
      'يسرنا دعوتكم لحضور فعاليتنا الخاصة، حضوركم يشرفنا ويثري لقاءنا.',
      'ندعوكم لمشاركتنا هذا الحدث المميز في أجواء ملهمة.',
      'تتشرف مؤسستنا بدعوتكم للحضور والمشاركة.'
    ],
    prompt: 'elegant conference hall golden stage lights luxury invitation'
  }
];

let canvas;
let historyStack = [];
let redoStack = [];
let isRestoring = false;
let currentVariantIdx = 0;
let uploadedLogoDataUrl = null;
let uploadedSceneDataUrl = null;
let isDarkTheme = false;

let brands = JSON.parse(localStorage.getItem('wish_brands') || 'null') || [
  {
    name: 'القُمَدي لمستلزمات الهواتف المتحركة',
    tagline: 'مستلزمات الهواتف المتحركة (جملة)',
    address: 'المركز الرئيسي - صنعاء - شارع القصر | الجمهورية - جوار البوابة الجنوبية',
    phones: '777144695 - 777639493 | 01/297670',
    url: 'https://wa.me/967777144695',
    primary: '#7A181D',
    bg: '#F7F3EE',
    logo: null
  }
];

function startWishStudio() {
  if (window.wishStudioStarted) return;
  const loadNotice = document.getElementById('appLoadNotice');
  try {
    if (!window.fabric || !window.fabric.Canvas) {
      throw new Error('محرك التصميم Fabric.js لم يكتمل تحميله');
    }
    const required = ['designCanvas', 'occasionSelect', 'quickBrandSelect', 'radarText'];
    const missing = required.filter(id => !document.getElementById(id));
    if (missing.length) throw new Error('عناصر واجهة مفقودة: ' + missing.join(', '));
    initCanvas();
    populateSelects();
    initRadar();
    bindEvents();
    renderDesign();
    window.wishStudioStarted = true;
    if (loadNotice) loadNotice.style.display = 'none';
  } catch (error) {
    console.error('WISH STUDIO startup failed:', error);
    if (loadNotice) {
      loadNotice.style.display = 'block';
      loadNotice.textContent = 'تعذر تشغيل الاستوديو: ' + (error && error.message ? error.message : 'خطأ غير معروف') + ' — أعد تحميل الصفحة بعد قليل.';
    }
  }
}

// app.js is loaded dynamically after the page's DOM may already be ready.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startWishStudio, { once: true });
} else {
  startWishStudio();
}

function initCanvas() {
  canvas = new fabric.Canvas('designCanvas', {
    preserveObjectStacking: true,
    selection: true
  });
  canvas.on('object:modified', saveHistory);
  canvas.on('object:added', () => { if (!isRestoring) saveHistory(); });
}

function populateSelects() {
  const occSel = document.getElementById('occasionSelect');
  OCCASIONS.forEach(o => {
    const opt = document.createElement('option');
    opt.value = o.id;
    opt.textContent = o.name;
    occSel.appendChild(opt);
  });

  refreshBrandDropdown();
}

function refreshBrandDropdown() {
  const sel = document.getElementById('quickBrandSelect');
  sel.innerHTML = '';
  brands.forEach((b, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = '🏢 ' + b.name;
    sel.appendChild(opt);
  });
}

function initRadar() {
  const now = new Date();
  const day = now.getDay(); // 4 = Thursday, 5 = Friday
  const radarText = document.getElementById('radarText');
  if (day === 4 || day === 5) {
    radarText.textContent = '📅 رادار المناسبات الذكي: اليوم يوم الجمعة المباركة — قالب التهنئة جاهز!';
  } else {
    radarText.textContent = `📅 رادار المناسبات الذكي (${now.toLocaleDateString('ar-EG')}): اختر مناسبتك وولّد التصميم في ثوانٍ.`;
  }
}

function saveHistory() {
  if (isRestoring) return;
  historyStack.push(JSON.stringify(canvas.toJSON(['customTag'])));
  if (historyStack.length > 25) historyStack.shift();
  redoStack = [];
}

function undo() {
  if (historyStack.length <= 1) return;
  isRestoring = true;
  const current = historyStack.pop();
  redoStack.push(current);
  const prev = historyStack[historyStack.length - 1];
  canvas.loadFromJSON(prev, () => {
    canvas.renderAll();
    isRestoring = false;
  });
}

function redo() {
  if (redoStack.length === 0) return;
  isRestoring = true;
  const next = redoStack.pop();
  historyStack.push(next);
  canvas.loadFromJSON(next, () => {
    canvas.renderAll();
    isRestoring = false;
  });
}

function getLuminance(hex) {
  const c = hex.replace('#', '');
  const r = parseInt(c.substr(0, 2), 16) / 255;
  const g = parseInt(c.substr(2, 2), 16) / 255;
  const b = parseInt(c.substr(4, 2), 16) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function renderDesign() {
  isRestoring = true;
  const W = canvas.getWidth();
  const H = canvas.getHeight();
  canvas.clear();

  const brandName = document.getElementById('brandName').value;
  const brandTagline = document.getElementById('brandTagline').value;
  const brandAddress = document.getElementById('brandAddress').value;
  const brandPhones = document.getElementById('brandPhones').value;
  const primary = document.getElementById('primaryColor').value;
  const bg = isDarkTheme ? '#141824' : document.getElementById('bgColor').value;
  const isBgDark = getLuminance(bg) < 0.45;
  const textColor = isBgDark ? '#F8FAFC' : '#1E293B';
  const accentColor = isBgDark ? '#F59E0B' : primary;

  const titleMain = document.getElementById('titleMain').value;
  const titleSub = document.getElementById('titleSub').value;
  const bodyText = document.getElementById('bodyText').value;
  const layout = document.getElementById('layoutStyle').value;
  const font = document.getElementById('fontFamily').value;

  // 1. Background
  const bgRect = new fabric.Rect({
    left: 0, top: 0, width: W, height: H, fill: bg,
    selectable: false, evented: false, customTag: 'bg'
  });
  canvas.add(bgRect);

  // 2. Editorial Split Left Scene / Artwork
  if (layout === 'editorial') {
    const panelW = W * 0.48;
    const panelH = H * 0.68;
    const artPanel = new fabric.Rect({
      left: 0, top: 0, width: panelW, height: panelH,
      fill: new fabric.Gradient({
        type: 'linear',
        coords: { x1: 0, y1: 0, x2: panelW, y2: panelH },
        colorStops: [
          { offset: 0, color: primary },
          { offset: 1, color: '#3b0a0d' }
        ]
      }),
      rx: 0, ry: 0, customTag: 'decor'
    });
    canvas.add(artPanel);

    // Decorative Vector Mosque / Crescent / Emblem inside Left Panel
    const crescent = new fabric.Circle({
      left: panelW * 0.25, top: panelH * 0.18, radius: panelW * 0.24,
      fill: 'rgba(245, 158, 11, 0.22)', stroke: '#F59E0B', strokeWidth: 3, customTag: 'decor'
    });
    const innerArch = new fabric.Rect({
      left: panelW * 0.15, top: panelH * 0.14, width: panelW * 0.7, height: panelH * 0.72,
      fill: 'transparent', stroke: 'rgba(255,255,255,0.45)', strokeWidth: 3, rx: 140, ry: 140, customTag: 'decor'
    });
    canvas.add(crescent, innerArch);

    // Soft Fade Overlay
    const fadeOverlay = new fabric.Rect({
      left: panelW * 0.65, top: 0, width: panelW * 0.36, height: panelH + 2,
      fill: new fabric.Gradient({
        type: 'linear',
        coords: { x1: 0, y1: 0, x2: panelW * 0.36, y2: 0 },
        colorStops: [
          { offset: 0, color: 'rgba(247,243,238,0)' },
          { offset: 1, color: bg }
        ]
      }),
      selectable: false, evented: false, customTag: 'bg'
    });
    canvas.add(fadeOverlay);
  }

  // If user uploaded custom scene photo
  if (uploadedSceneDataUrl) {
    fabric.Image.fromURL(uploadedSceneDataUrl, (img) => {
      const targetW = layout === 'editorial' ? W * 0.48 : W;
      const targetH = layout === 'editorial' ? H * 0.68 : H * 0.55;
      img.scaleToWidth(targetW);
      if (img.getScaledHeight() < targetH) img.scaleToHeight(targetH);
      img.set({ left: 0, top: 0, opacity: 0.92, customTag: 'decor' });
      canvas.add(img);
      img.moveTo(2);
      canvas.renderAll();
    });
  }

  // 3. Transparent Logo (No Box Background)
  if (uploadedLogoDataUrl) {
    fabric.Image.fromURL(uploadedLogoDataUrl, (img) => {
      img.scaleToWidth(Math.min(200, W * 0.18));
      img.set({
        left: W - img.getScaledWidth() - 55,
        top: 48,
        customTag: 'logo'
      });
      canvas.add(img);
      canvas.renderAll();
    });
  } else {
    const logoText = new fabric.IText(brandName.split(' ')[0], {
      left: W - 230, top: 55, fontSize: 44, fontWeight: '900',
      fontFamily: 'Cairo', fill: accentColor, customTag: 'logo'
    });
    canvas.add(logoText);
  }

  // 4. Dual Artistic Typography
  const rightAreaX = layout === 'editorial' ? W * 0.53 : W * 0.12;
  const rightAreaW = layout === 'editorial' ? W * 0.41 : W * 0.76;

  const mainTitleObj = new fabric.IText(titleMain, {
    left: rightAreaX + rightAreaW * 0.35,
    top: H * 0.28,
    fontSize: Math.round(W * 0.11),
    fontWeight: '700',
    fontFamily: font,
    fill: accentColor,
    customTag: 'text'
  });

  const subBadge = new fabric.Rect({
    left: rightAreaX + 10,
    top: H * 0.36,
    width: 190,
    height: 58,
    rx: 29,
    ry: 29,
    fill: 'transparent',
    stroke: accentColor,
    strokeWidth: 2.5,
    customTag: 'decor'
  });

  const subTitleObj = new fabric.IText(titleSub, {
    left: rightAreaX + 42,
    top: H * 0.368,
    fontSize: 34,
    fontWeight: '800',
    fontFamily: 'Cairo',
    fill: textColor,
    customTag: 'text'
  });

  const bodyObj = new fabric.Textbox(bodyText, {
    left: rightAreaX,
    top: H * 0.50,
    width: rightAreaW,
    fontSize: Math.round(W * 0.028),
    fontWeight: '600',
    fontFamily: 'Tajawal',
    fill: textColor,
    textAlign: 'right',
    lineHeight: 1.55,
    customTag: 'text'
  });

  canvas.add(mainTitleObj, subBadge, subTitleObj, bodyObj);

  // 5. Multi-Column Corporate Footer
  const footerH = 115;
  const footerY = H - footerH - 28;
  const footerBg = new fabric.Rect({
    left: 36, top: footerY, width: W - 72, height: footerH,
    rx: 16, ry: 16,
    fill: isBgDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.88)',
    stroke: accentColor, strokeWidth: 1.5, customTag: 'footer'
  });

  const col1 = new fabric.Textbox(`${brandName}
${brandTagline}`, {
    left: W - 360, top: footerY + 22, width: 300,
    fontSize: 17, fontWeight: '700', fontFamily: 'Cairo',
    fill: accentColor, textAlign: 'right', customTag: 'footer'
  });

  const div1 = new fabric.Line([W - 375, footerY + 18, W - 375, footerY + footerH - 18], {
    stroke: accentColor, strokeWidth: 2, customTag: 'footer'
  });

  const col2 = new fabric.Textbox(brandAddress, {
    left: W - 710, top: footerY + 22, width: 315,
    fontSize: 16, fontWeight: '600', fontFamily: 'Tajawal',
    fill: textColor, textAlign: 'right', customTag: 'footer'
  });

  const div2 = new fabric.Line([W - 725, footerY + 18, W - 725, footerY + footerH - 18], {
    stroke: accentColor, strokeWidth: 2, customTag: 'footer'
  });

  const col3 = new fabric.Textbox(`📞 ${brandPhones}`, {
    left: 60, top: footerY + 32, width: 270,
    fontSize: 17, fontWeight: '800', fontFamily: 'Cairo',
    fill: textColor, textAlign: 'left', customTag: 'footer'
  });

  canvas.add(footerBg, col1, div1, col2, div2, col3);

  updateSocialCaption();
  canvas.renderAll();
  isRestoring = false;
  saveHistory();
}

function updateSocialCaption() {
  const brandName = document.getElementById('brandName').value;
  const titleMain = document.getElementById('titleMain').value;
  const titleSub = document.getElementById('titleSub').value;
  const body = document.getElementById('bodyText').value;
  const phones = document.getElementById('brandPhones').value;
  document.getElementById('socialCaption').value =
    `✨ ${titleMain} ${titleSub} ✨
${body}

مع تحيات: ${brandName}
📞 للتواصل: ${phones}
#${titleMain}_${titleSub} #تهنئة`;
}

function bindEvents() {
  // Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn, .tab-panel').forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.add('active');
    });
  });

  // Occasion Change
  document.getElementById('occasionSelect').addEventListener('change', (e) => {
    const occ = OCCASIONS.find(o => o.id === e.target.value);
    if (!occ) return;
    currentVariantIdx = 0;
    document.getElementById('titleMain').value = occ.main;
    document.getElementById('titleSub').value = occ.sub;
    document.getElementById('bodyText').value = occ.variants[0];
    renderDesign();
  });

  document.getElementById('btnNextVariant').addEventListener('click', () => {
    const occ = OCCASIONS.find(o => o.id === document.getElementById('occasionSelect').value);
    if (!occ) return;
    currentVariantIdx = (currentVariantIdx + 1) % occ.variants.length;
    document.getElementById('bodyText').value = occ.variants[currentVariantIdx];
    renderDesign();
  });

  document.getElementById('btnRebuild').addEventListener('click', renderDesign);
  document.getElementById('layoutStyle').addEventListener('change', renderDesign);
  document.getElementById('fontFamily').addEventListener('change', renderDesign);
  document.getElementById('primaryColor').addEventListener('change', renderDesign);
  document.getElementById('bgColor').addEventListener('change', renderDesign);

  document.getElementById('toneSelect').addEventListener('change', (e) => {
    document.getElementById('fontFamily').value = e.target.value === 'corporate' ? 'Cairo' : 'Aref Ruqaa';
    renderDesign();
  });

  document.getElementById('canvasSize').addEventListener('change', (e) => {
    const [w, h] = e.target.value.split('x').map(Number);
    canvas.setWidth(w);
    canvas.setHeight(h);
    renderDesign();
  });

  // Logo Upload
  document.getElementById('logoUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedLogoDataUrl = ev.target.result;
      renderDesign();
    };
    reader.readAsDataURL(file);
  });

  // Remove White Background from Logo
  document.getElementById('btnRemoveBg').addEventListener('click', () => {
    if (!uploadedLogoDataUrl) return alert('يرجى رفع الشعار أولاً');
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, c.width, c.height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        if (d[i] > 235 && d[i + 1] > 235 && d[i + 2] > 235) d[i + 3] = 0;
      }
      ctx.putImageData(imgData, 0, 0);
      uploadedLogoDataUrl = c.toDataURL('image/png');
      renderDesign();
    };
    img.src = uploadedLogoDataUrl;
  });

  // Scene Photo Upload
  document.getElementById('sceneUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      uploadedSceneDataUrl = ev.target.result;
      renderDesign();
    };
    reader.readAsDataURL(file);
  });

  // Free AI Background Generation (Pollinations.ai)
  document.getElementById('btnAiBg').addEventListener('click', () => {
    const occ = OCCASIONS.find(o => o.id === document.getElementById('occasionSelect').value);
    const seed = Math.floor(Math.random() * 99999);
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(occ.prompt)}?width=800&height=800&nologo=true&seed=${seed}`;
    fabric.Image.fromURL(url, (img) => {
      img.scaleToWidth(canvas.getWidth() * 0.48);
      img.set({ left: 0, top: 0, customTag: 'decor' });
      canvas.add(img);
      img.moveTo(1);
      canvas.renderAll();
    }, { crossOrigin: 'anonymous' });
  });

  // Add Arabic Corner Ornament
  document.getElementById('btnAddOrnament').addEventListener('click', () => {
    const primary = document.getElementById('primaryColor').value;
    const frame = new fabric.Rect({
      left: 22, top: 22, width: canvas.getWidth() - 44, height: canvas.getHeight() - 44,
      fill: 'transparent', stroke: primary, strokeWidth: 4, rx: 24, ry: 24,
      strokeDashArray: [16, 8], customTag: 'decor'
    });
    canvas.add(frame);
    canvas.renderAll();
  });

  // Gold Foil Text Effect
  document.getElementById('btnGoldText').addEventListener('click', () => {
    const obj = canvas.getActiveObject();
    if (!obj || !obj.text) return alert('حدد نصًا على اللوحة أولاً');
    obj.set('fill', new fabric.Gradient({
      type: 'linear',
      coords: { x1: 0, y1: 0, x2: obj.width, y2: obj.height },
      colorStops: [
        { offset: 0, color: '#BF953F' },
        { offset: 0.5, color: '#FCF6BA' },
        { offset: 1, color: '#B38728' }
      ]
    }));
    canvas.renderAll();
    saveHistory();
  });

  // Add Branded QR Code
  document.getElementById('btnAddQR').addEventListener('click', () => {
    const url = document.getElementById('brandUrl').value || 'https://example.com';
    const primary = document.getElementById('primaryColor').value;
    const qrContainer = document.getElementById('qrHidden');
    qrContainer.innerHTML = '';
    new QRCode(qrContainer, { text: url, width: 160, height: 160, colorDark: primary, colorLight: '#ffffff' });
    setTimeout(() => {
      const qrCanvas = qrContainer.querySelector('canvas');
      if (!qrCanvas) return;
      fabric.Image.fromURL(qrCanvas.toDataURL(), (img) => {
        img.set({ left: 65, top: canvas.getHeight() - 290, scaleX: 0.75, scaleY: 0.75 });
        canvas.add(img);
        canvas.renderAll();
      });
    }, 150);
  });

  // Lock Background & Decor
  document.getElementById('btnLockBg').addEventListener('click', () => {
    canvas.getObjects().forEach(o => {
      if (o.customTag === 'decor' || o.customTag === 'bg') {
        o.set({ selectable: false, evented: false });
      }
    });
    canvas.discardActiveObject();
    canvas.renderAll();
    alert('تم قفل الخلفية والزخارف لحمايتها أثناء تعديل النصوص.');
  });

  // Center Selected Object
  document.getElementById('btnCenterObj').addEventListener('click', () => {
    const obj = canvas.getActiveObject();
    if (!obj) return;
    obj.centerH();
    canvas.renderAll();
    saveHistory();
  });

  // Undo / Redo / Theme Toggle
  document.getElementById('btnUndo').addEventListener('click', undo);
  document.getElementById('btnRedo').addEventListener('click', redo);
  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    isDarkTheme = !isDarkTheme;
    renderDesign();
  });

  // Copy Caption
  document.getElementById('btnCopyCaption').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('socialCaption').value);
    alert('تم نسخ نص المنشور والهاشتاغات!');
  });

  // Save Brand
  document.getElementById('btnSaveBrand').addEventListener('click', () => {
    brands.push({
      name: document.getElementById('brandName').value,
      tagline: document.getElementById('brandTagline').value,
      address: document.getElementById('brandAddress').value,
      phones: document.getElementById('brandPhones').value,
      url: document.getElementById('brandUrl').value,
      primary: document.getElementById('primaryColor').value,
      bg: document.getElementById('bgColor').value,
      logo: uploadedLogoDataUrl
    });
    localStorage.setItem('wish_brands', JSON.stringify(brands));
    refreshBrandDropdown();
    alert('تم حفظ هوية الشركة بنجاح!');
  });

  // Quick Brand Switch
  document.getElementById('quickBrandSelect').addEventListener('change', (e) => {
    const b = brands[e.target.value];
    if (!b) return;
    document.getElementById('brandName').value = b.name;
    document.getElementById('brandTagline').value = b.tagline;
    document.getElementById('brandAddress').value = b.address;
    document.getElementById('brandPhones').value = b.phones;
    document.getElementById('brandUrl').value = b.url || '';
    document.getElementById('primaryColor').value = b.primary;
    document.getElementById('bgColor').value = b.bg;
    uploadedLogoDataUrl = b.logo;
    renderDesign();
  });

  // Export PNG
  document.getElementById('btnExportPNG').addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = `wish-studio-${Date.now()}.png`;
    link.href = canvas.toDataURL({ format: 'png', multiplier: 1 });
    link.click();
  });

  // Export Multi-Size ZIP + caption.txt
  document.getElementById('btnExportZIP').addEventListener('click', async () => {
    const zip = new JSZip();
    const origW = canvas.getWidth();
    const origH = canvas.getHeight();
    const sizes = [
      { name: '1-instagram-post-1080x1080.png', w: 1080, h: 1080 },
      { name: '2-whatsapp-story-1080x1920.png', w: 1080, h: 1920 },
      { name: '3-cover-banner-1920x1080.png', w: 1920, h: 1080 }
    ];

    for (const s of sizes) {
      canvas.setWidth(s.w);
      canvas.setHeight(s.h);
      renderDesign();
      const dataUrl = canvas.toDataURL({ format: 'png' }).split(',')[1];
      zip.file(s.name, dataUrl, { base64: true });
    }

    canvas.setWidth(origW);
    canvas.setHeight(origH);
    renderDesign();

    zip.file('caption.txt', document.getElementById('socialCaption').value);
    const blob = await zip.generateAsync({ type: 'blob' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'WISH-STUDIO-PACK.zip';
    a.click();
  });

  // Bulk Personalization ZIP
  document.getElementById('btnBulkZip').addEventListener('click', async () => {
    const lines = document.getElementById('bulkNames').value.split('\n').map(s => s.trim()).filter(Boolean);
    if (!lines.length) return alert('أدخل قائمة الأسماء أولاً (اسم في كل سطر)');
    const zip = new JSZip();
    const nameBadge = new fabric.IText('', {
      left: canvas.getWidth() * 0.55, top: canvas.getHeight() * 0.72,
      fontSize: 34, fontWeight: '800', fontFamily: 'Cairo',
      fill: document.getElementById('primaryColor').value
    });
    canvas.add(nameBadge);

    for (let i = 0; i < lines.length; i++) {
      nameBadge.set('text', `إهداء خاص إلى: ${lines[i]}`);
      canvas.renderAll();
      const dataUrl = canvas.toDataURL({ format: 'png' }).split(',')[1];
      zip.file(`${i + 1}-${lines[i]}.png`, dataUrl, { base64: true });
    }
    canvas.remove(nameBadge);
    canvas.renderAll();

    const blob = await zip.generateAsync({ type: 'blob' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'WISH-STUDIO-BULK-CARDS.zip';
    a.click();
  });

  // Backup Export / Import
  document.getElementById('btnExportBackup').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ brands }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'wish-studio-backup.json';
    a.click();
  });

  document.getElementById('importBackup').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = JSON.parse(ev.target.result);
      if (data.brands) {
        brands = data.brands;
        localStorage.setItem('wish_brands', JSON.stringify(brands));
        refreshBrandDropdown();
        alert('تم استعادة النسخة الاحتياطية بنجاح!');
      }
    };
    reader.readAsText(file);
  });

  // Keyboard Shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
    if (e.ctrlKey && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    if (e.key === 'Delete') {
      const active = canvas.getActiveObject();
      if (active && !active.isEditing) { canvas.remove(active); saveHistory(); }
    }
  });
}
