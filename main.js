/* Sun-Panel 微应用 · 星河主题工坊 (nixx-1) v1.4.0 */

const STORAGE_KEY = "sunpanel.themeStudio.v2";

const THEME_META = [
  { id: "galaxy", icon: "✦", name: "梦幻星河", short: "星河", desc: "完整19项星河特效：仿iOS畸变玻璃、星尘指针、200px拖尾、2.3×星爆、萤火虫流星、流体光带等" },
  { id: "ios", icon: "◈", name: "iOS 26 极简清透", short: "iOS", desc: "纯净无粒子、极低功耗：清透玻璃卡片/搜索框、边缘光学畸变与零模糊省电模式" },
  { id: "cyber", icon: "⚡", name: "赛博霓虹", short: "赛博", desc: "漂浮几何节点磁吸网、赛博霓虹拖尾与脉冲点击、霓虹流光边框、CRT扫描线与标题辉光" },
  { id: "sakura", icon: "🌸", name: "樱花物语", short: "樱花", desc: "樱花瓣随风飘落 + 鼠标飘瓣拖尾与花簇点击、暖粉清透玻璃卡片与樱花呼吸搜索框" },
  { id: "oled", icon: "⬛", name: "极简纯黑 OLED", short: "纯黑", desc: "极致省电护眼：深炭纯黑卡面、暗夜护眼背景压暗、1px极细高对比度边框，零模糊零粒子" },
  { id: "aurora", icon: "🌌", name: "流体极光", short: "极光", desc: "顶部流动极光幕布 + 鼠标极光流光拖尾、极光折射玻璃卡片与流光搜索框" },
  { id: "custom", icon: "🧩", name: "自定义套装", short: "自定义", desc: "整合全部特效开关并按功能分类，自由混搭属于你自己的专属美化套装" },
];

const GALAXY_PALETTES = {
  星河: ["#86f7ff", "#b5a0ff", "#ffb4e2"],
  极光: ["#83ffe4", "#70cdff", "#c7ffbd"],
  晚霞: ["#ffe2a0", "#ff98bc", "#dfaaff"],
};
const CYBER_PALETTES = {
  赛博青粉: ["#00f5ff", "#ff2a85"],
  矩阵翠绿: ["#00ff88", "#00d4ff"],
  落日紫橙: ["#ff8a00", "#c84bff"],
};
const SAKURA_PALETTES = {
  浅樱: ["#ffb7d5", "#ffe4ef", "#ff8fab"],
  夜樱: ["#ff7eb6", "#c084fc", "#f9a8d4"],
  绯桃: ["#ff9a9e", "#fecfef", "#ff6b8b"],
};
const OLED_PALETTES = {
  纯白: ["#ffffff", "rgba(255,255,255,0.22)"],
  冰蓝: ["#7dd3fc", "rgba(125,211,252,0.28)"],
  琥珀: ["#fbbf24", "rgba(251,191,36,0.28)"],
};
const AURORA_PALETTES = {
  北极绿紫: ["#34f5c5", "#60a5fa", "#a855f7"],
  冰岛蓝粉: ["#38bdf8", "#818cf8", "#f472b6"],
  极夜金青: ["#2dd4bf", "#38bdf8", "#facc15"],
};

const EFFECT_LABELS = {
  // 卡片材质与外观
  glass: "仿 iOS 液态玻璃（含边缘畸变）",
  lensEdge: "边缘光学畸变滤镜",
  zeroBlur: "零模糊极速省电模式",
  hoverLift: "卡片悬停丝滑微浮起",
  textCrisp: "浅色壁纸文字阴影增强",
  bounce: "卡片按压回弹",
  intro: "卡片入场动画",
  neonBorder: "赛博霓虹流光边框",
  pulseHover: "赛博悬停脉冲光效",
  sakuraGlass: "樱花柔粉清透玻璃",
  oledCard: "OLED 纯黑深炭卡面",
  thinBorder: "OLED 1px 极细高对比度边框",
  oledHoverGlow: "OLED 悬停微亮边",
  auroraGlass: "极光折射清透玻璃",
  // 星河共鸣
  pick: "图标取色",
  magnet: "磁吸图标",
  orbit: "星尘环绕",
  reflect: "光影折射",
  gravity: "鼠标引力场",
  ribbon: "流体光带",
  wallTone: "壁纸自动取色（仅本地壁纸）",
  // 鼠标特效
  cursor: "星尘指针",
  trail: "星尘拖尾（200px）",
  burst: "点击星爆（2.3×）",
  sleep: "指针休眠呼吸",
  cyberTrail: "赛博霓虹拖尾与点击脉冲",
  sakuraTrail: "樱花飘瓣拖尾与花簇点击",
  auroraTrail: "极光流光拖尾与微光尘",
  // 背景氛围
  meteor: "随机流星",
  flies: "萤火虫",
  cyberMesh: "赛博几何节点磁吸连线网",
  petals: "樱花瓣背景飘落",
  auroraCurtain: "顶部流体极光幕布",
  scanline: "极淡 CRT 科技扫描线",
  oledDimBg: "暗夜护眼背景压暗",
  // 搜索框
  search: "搜索框流光边框",
  breathe: "搜索框呼吸灯",
  ripple: "搜索框输入波纹",
  searchGlass: "iOS 清透玻璃搜索框",
  cyberGlow: "赛博标题与搜索框辉光",
  sakuraSearch: "樱花粉搜索框呼吸光",
  oledSearch: "OLED 极简聚焦搜索框",
  auroraSearch: "极光流光搜索框",
};

const GALAXY_GROUPS = {
  星河共鸣: ["pick", "magnet", "orbit", "reflect", "gravity", "ribbon", "wallTone"],
  星尘鼠标: ["cursor", "trail", "burst", "sleep"],
  背景星空: ["meteor", "flies"],
  卡片质感: ["glass", "bounce", "intro"],
  搜索框: ["search", "breathe", "ripple"],
};

const CUSTOM_GROUPS = {
  卡片材质与外观: ["glass", "lensEdge", "zeroBlur", "hoverLift", "textCrisp", "bounce", "intro", "neonBorder", "pulseHover", "sakuraGlass", "oledCard", "thinBorder", "oledHoverGlow", "auroraGlass"],
  星河共鸣与交互: ["pick", "magnet", "orbit", "reflect", "gravity", "ribbon", "wallTone"],
  鼠标特效: ["cursor", "trail", "burst", "sleep", "cyberTrail", "sakuraTrail", "auroraTrail"],
  背景氛围: ["meteor", "flies", "cyberMesh", "petals", "auroraCurtain", "scanline", "oledDimBg"],
  搜索框特效: ["search", "breathe", "ripple", "searchGlass", "cyberGlow", "sakuraSearch", "oledSearch", "auroraSearch"],
};

const PRESET_KEYS = {
  ios: ["cardGlass", "lensEdge", "searchGlass", "hoverLift", "textCrisp", "zeroBlur"],
  cyber: ["cyberMesh", "cyberTrail", "neonBorder", "cyberGlow", "scanline", "pulseHover"],
  sakura: ["petals", "sakuraTrail", "sakuraGlass", "sakuraSearch", "hoverLift", "textCrisp"],
  oled: ["oledCard", "thinBorder", "oledSearch", "oledDimBg", "oledHoverGlow"],
  aurora: ["auroraCurtain", "auroraTrail", "auroraGlass", "auroraSearch", "hoverLift", "textCrisp"],
};

const IOS_KEY_LABELS = {
  cardGlass: "卡片极透玻璃",
  lensEdge: "边缘光学畸变",
  searchGlass: "搜索框同款玻璃",
  hoverLift: "悬停丝滑微浮起",
  textCrisp: "浅色壁纸文字清晰度增强",
  zeroBlur: "零模糊极速省电模式",
};

function defaultState() {
  const galaxyKeys = Object.values(GALAXY_GROUPS).flat();
  const allEffectKeys = Object.keys(EFFECT_LABELS);
  const customFlags = Object.fromEntries(allEffectKeys.map((k) => [k, false]));
  for (const k of ["glass", "lensEdge", "hoverLift", "textCrisp", "pick", "magnet", "reflect", "trail", "burst", "flies", "search"]) {
    customFlags[k] = true;
  }

  return {
    activeTheme: "galaxy",
    galaxy: {
      ...Object.fromEntries(galaxyKeys.map((k) => [k, true])),
      tone: "星河",
      level: 85,
    },
    ios: {
      cardGlass: true, lensEdge: true, searchGlass: true, hoverLift: true, textCrisp: true, zeroBlur: false,
    },
    cyber: {
      cyberMesh: true, cyberTrail: true, neonBorder: true, cyberGlow: true, scanline: true, pulseHover: true,
      tone: "赛博青粉",
    },
    sakura: {
      petals: true, sakuraTrail: true, sakuraGlass: true, sakuraSearch: true, hoverLift: true, textCrisp: true,
      tone: "浅樱",
    },
    oled: {
      oledCard: true, thinBorder: true, oledSearch: true, oledDimBg: true, oledHoverGlow: true,
      tone: "纯白",
    },
    aurora: {
      auroraCurtain: true, auroraTrail: true, auroraGlass: true, auroraSearch: true, hoverLift: true, textCrisp: true,
      tone: "北极绿紫",
    },
    custom: {
      ...customFlags,
      galaxyTone: "星河", cyberTone: "赛博青粉", sakuraTone: "浅樱", oledTone: "纯白", auroraTone: "北极绿紫", level: 85,
    },
    widget: {
      title: "星河主题工坊",
      displayMode: "full",
      showPills: true,
      showConfigBtn: true,
      clickAction: "openStudio",
      visibleThemes: ["galaxy", "ios", "cyber", "sakura", "oled", "aurora", "custom"],
    },
  };
}

function loadState(raw) {
  const base = defaultState();
  try {
    if (raw) {
      const p = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (p.activeTheme === null || THEME_META.some((t) => t.id === p.activeTheme)) base.activeTheme = p.activeTheme;
      for (const id of THEME_META.map((t) => t.id)) {
        if (p[id] && typeof p[id] === "object") {
          for (const k of Object.keys(base[id])) {
            if (typeof p[id][k] === typeof base[id][k]) base[id][k] = p[id][k];
          }
        }
      }
      if (p.widget && typeof p.widget === "object") {
        if (["full", "minimal", "silent"].includes(p.widget.displayMode)) base.widget.displayMode = p.widget.displayMode;
        if (typeof p.widget.title === "string") base.widget.title = p.widget.title;
        if (typeof p.widget.showPills === "boolean") base.widget.showPills = p.widget.showPills;
        if (typeof p.widget.showConfigBtn === "boolean") base.widget.showConfigBtn = p.widget.showConfigBtn;
        if (p.widget.clickAction === "openStudio" || p.widget.clickAction === "toggleActive") base.widget.clickAction = p.widget.clickAction;
        if (Array.isArray(p.widget.visibleThemes)) {
          base.widget.visibleThemes = p.widget.visibleThemes.filter((id) => THEME_META.some((t) => t.id === id));
        }
      }
    }
  } catch {}
  return base;
}


function compileEffective(st) {
  const f = Object.fromEntries(Object.keys(EFFECT_LABELS).map((k) => [k, false]));
  const eff = {
    active: st.activeTheme,
    flags: f,
    galaxyTone: st.galaxy.tone, cyberTone: st.cyber.tone, sakuraTone: st.sakura.tone,
    oledTone: st.oled.tone, auroraTone: st.aurora.tone, level: st.galaxy.level,
  };
  const id = st.activeTheme;
  if (!id) return eff;

  if (id === "galaxy") {
    for (const k of Object.values(GALAXY_GROUPS).flat()) f[k] = !!st.galaxy[k];
    f.lensEdge = !!st.galaxy.glass;
    eff.galaxyTone = st.galaxy.tone; eff.level = st.galaxy.level;
  } else if (id === "ios") {
    const c = st.ios;
    f.glass = !!c.cardGlass; f.lensEdge = !!c.lensEdge; f.searchGlass = !!c.searchGlass;
    f.hoverLift = !!c.hoverLift; f.textCrisp = !!c.textCrisp; f.zeroBlur = !!c.zeroBlur;
  } else if (id === "cyber") {
    for (const k of PRESET_KEYS.cyber) f[k] = !!st.cyber[k];
    eff.cyberTone = st.cyber.tone;
  } else if (id === "sakura") {
    for (const k of PRESET_KEYS.sakura) f[k] = !!st.sakura[k];
    eff.sakuraTone = st.sakura.tone;
  } else if (id === "oled") {
    for (const k of PRESET_KEYS.oled) f[k] = !!st.oled[k];
    eff.oledTone = st.oled.tone;
  } else if (id === "aurora") {
    for (const k of PRESET_KEYS.aurora) f[k] = !!st.aurora[k];
    eff.auroraTone = st.aurora.tone;
  } else if (id === "custom") {
    for (const k of Object.keys(EFFECT_LABELS)) f[k] = !!st.custom[k];
    eff.galaxyTone = st.custom.galaxyTone; eff.cyberTone = st.custom.cyberTone;
    eff.sakuraTone = st.custom.sakuraTone; eff.oledTone = st.custom.oledTone;
    eff.auroraTone = st.custom.auroraTone; eff.level = st.custom.level;
  }
  return eff;
}

/* ==================== Unified Stylesheet ==================== */
const ENGINE_CSS = `
#gx-cursor{position:fixed;left:0;top:0;width:128px;height:128px;pointer-events:none!important;z-index:2147483647;display:none;contain:strict;}
html.gx-dust,html.gx-dust body,html.gx-dust body *{cursor:none!important;}
#gx-particles,#ts-fx-trail{position:fixed;inset:0;width:100%;height:100%;pointer-events:none!important;z-index:2147483646;contain:strict;}
#gx-particles[hidden],#ts-fx-trail[hidden]{display:none!important;}
#gx-stream{position:fixed;inset:0;pointer-events:none!important;z-index:2147483645;width:100%;height:100%;overflow:hidden;}
@keyframes gxHue{to{background-position:200% 50%;}}
@keyframes gxFloat{0%,100%{opacity:.12;transform:translate(-10px,18px);}45%{opacity:.86;transform:translate(23px,-36px);}70%{opacity:.35;transform:translate(10px,-48px);}}
@keyframes gxFall{from{opacity:0;transform:rotate(-32deg) translateX(0);}15%{opacity:.92;}to{opacity:0;transform:rotate(-32deg) translateX(-52vw);}}
@keyframes gxBreath{from{opacity:0}to{opacity:1}}
@keyframes gxWave{from{opacity:var(--gx-i);transform:scale(1);}to{opacity:0;transform:scale(1.035,1.52);}}
@keyframes gxRound{to{offset-distance:100%;}}

#gx-sky{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:var(--gx-i,.85);}
#gx-sky i{position:absolute;border-radius:100%;background:currentColor;box-shadow:0 0 5px 1px currentColor,0 0 15px currentColor;animation:gxFloat ease-in-out infinite;transition:translate .65s cubic-bezier(.19,.82,.36,1);}
#gx-sky b{position:absolute;width:clamp(95px,13vw,235px);height:2px;background:linear-gradient(90deg,white,currentColor 9%,transparent);filter:drop-shadow(0 0 4px currentColor);animation:gxFall 1.6s ease-in both;}
#gx-sky b:before{content:"";position:absolute;top:-1px;width:4px;height:4px;border-radius:50%;background:white;box-shadow:0 0 8px white;}

/* iOS Liquid Glass + Edge Distortion */
.ts-glass .sun-main .item-card-content{
  --gx-glass-layer:linear-gradient(160deg,rgba(255,255,255,.22) 0%,rgba(255,255,255,.03) 28%,rgba(255,255,255,0) 66%,rgba(255,255,255,.09) 100%);
  background-color:rgba(255,255,255,.06)!important;
  background-image:var(--gx-glass-layer)!important;
  box-shadow:inset 0 1.5px 0 rgba(255,255,255,.65),inset 1px 0 0 rgba(255,255,255,.26),inset 0 -1.5px 0 rgba(255,255,255,.22),inset -1px 0 0 rgba(180,225,255,.16),inset 0 0 0 1px rgba(255,255,255,.18),0 6px 18px rgba(0,0,0,.14)!important;
  transition:background-color .2s ease,transform .22s cubic-bezier(.22,1,.36,1);
}
.ts-glass:not(.ts-zeroblur) .sun-main .item-card-content{-webkit-backdrop-filter:blur(2.5px)!important;backdrop-filter:blur(2.5px)!important;}
.ts-glass.ts-lens:not(.ts-zeroblur) .sun-main .item-card-content{backdrop-filter:url(#gx-lens) blur(2.5px)!important;}
.ts-glass.ts-zeroblur .sun-main .item-card-content{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;}
.ts-glass .sun-main .item-card-content:hover{background-color:rgba(255,255,255,.11)!important;}

.ts-hover-lift .sun-main .item-card-content{transition:transform .22s cubic-bezier(.22,1,.36,1),background-color .2s ease,box-shadow .2s ease;}
.ts-hover-lift .sun-main .item-card-content:hover{transform:translateY(-2px);}
.ts-text-crisp .sun-main .item-card-content{text-shadow:0 1px 3px rgba(0,0,0,.48);}

/* Galaxy Search & Resonance */
.gx-search .sun-main .search-container{position:relative;transition:box-shadow .35s;}
.gx-search .sun-main .search-container:focus-within{box-shadow:0 0 19px color-mix(in srgb,var(--gx-b) 36%,transparent);}
.gx-search .sun-main .search-container:focus-within:after{content:"";position:absolute;inset:-2px;border-radius:inherit;padding:2px;background:linear-gradient(105deg,var(--gx-a),var(--gx-b),var(--gx-c),var(--gx-a)) 0 50%/200% 100%;mask:linear-gradient(white 0 0) content-box,linear-gradient(white 0 0);mask-composite:exclude;pointer-events:none;opacity:var(--gx-i);animation:gxHue 3s linear infinite;}
.gx-breathe .sun-main .search-container:not(:focus-within){position:relative;box-shadow:none;}
.gx-breathe .sun-main .search-container:not(:focus-within):before,.gx-breathe .sun-main .search-container:not(:focus-within):after{content:"";position:absolute;pointer-events:none;inset:0;border-radius:inherit;animation:gxBreath 3s ease-in-out infinite alternate;box-shadow:0 0 16px color-mix(in srgb,var(--gx-a) 27%,transparent),inset 0 0 9px #ffffff16;}
.gx-breathe .sun-main .search-container:not(:focus-within):before{box-shadow:0 0 5px #ffffff14;animation-direction:alternate-reverse;}
.gx-ripple .sun-main .search-container{position:relative;}
.gx-ripple .sun-main .search-container.gx-wave:before{content:"";position:absolute;pointer-events:none;inset:-2px;border-radius:inherit;border:1px solid var(--gx-a);animation:gxWave .55s ease-out both;}
.gx-pick .item-card-content .item-icon{filter:drop-shadow(0 0 6px var(--gx-icon,transparent));}
.gx-pick .item-card-content .item-icon.gx-blur{filter:url(#gx-icon-blur);}
.gx-magnet .item-card-content .item-icon{translate:var(--gx-shift,0px 0px);transition:translate .36s cubic-bezier(.2,1.7,.4,1);}
.gx-reflect .sun-main .item-card-content,.gx-orbit .sun-main .item-card-content{position:relative;}
@property --ray-x{syntax:"<percentage>";inherits:false;initial-value:50%}
@property --ray-y{syntax:"<percentage>";inherits:false;initial-value:50%}
@property --ray-angle{syntax:"<angle>";inherits:false;initial-value:110deg}
.gx-reflect .sun-main .item-card-content.gx-focus{background-image:radial-gradient(ellipse 130px 90px at var(--ray-x) var(--ray-y),#ffffff32,transparent 80%),linear-gradient(var(--ray-angle),transparent 16%,#ffffff07 34%,#ffffff32 41%,color-mix(in srgb,var(--gx-accent,var(--gx-a)) 15%,transparent) 45%,transparent 63%,#ffffff14),var(--gx-glass-layer,linear-gradient(transparent,transparent))!important;}
.gx-orbit-dot{position:absolute;top:0;left:0;z-index:4;pointer-events:none;width:4px;height:4px;border-radius:50%;background:white;offset-path:inset(4px round 17px);box-shadow:0 0 4px 1px currentColor,0 0 10px 2px currentColor;animation:gxRound 4.8s linear infinite;}

/* iOS Search Glass */
.ts-search-glass .sun-main .search-container{
  background-color:rgba(255,255,255,.10)!important;
  background-image:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.03))!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 0 0 1px rgba(255,255,255,.22),0 8px 24px rgba(0,0,0,.16)!important;
}
.ts-search-glass:not(.ts-zeroblur) .sun-main .search-container{-webkit-backdrop-filter:blur(8px)!important;backdrop-filter:blur(8px)!important;}

/* Cyber Neon HUD (Fixed 4-corner brackets + logo/clock glow + mesh layer) */
#ts-cyber-mesh{position:absolute;inset:0;width:100%;height:100%;pointer-events:none!important;}
.ts-cyber-border .sun-main .item-card-content{
  background-color:rgba(8,13,28,.58)!important;
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-cy-a) 55%,transparent),0 0 14px color-mix(in srgb,var(--ts-cy-a) 20%,transparent),inset 0 0 18px color-mix(in srgb,var(--ts-cy-b) 12%,transparent)!important;
  transition:box-shadow .2s ease,transform .2s ease!important;
}
.ts-cyber-pulse .sun-main .item-card-content:hover{
  box-shadow:inset 0 0 0 1.5px var(--ts-cy-a),0 0 24px color-mix(in srgb,var(--ts-cy-a) 48%,transparent),0 0 10px color-mix(in srgb,var(--ts-cy-b) 38%,transparent)!important;
  transform:translateY(-2px);
}
.ts-cyber-glow .sun-main .search-container{box-shadow:0 0 0 1px color-mix(in srgb,var(--ts-cy-a) 70%,transparent),0 0 22px color-mix(in srgb,var(--ts-cy-a) 32%,transparent)!important;}
.ts-cyber-glow .sun-main .logo,.ts-cyber-glow .sun-main .clock,.ts-cyber-glow .sun-main .clock-time{
  text-shadow:0 0 12px color-mix(in srgb,var(--ts-cy-a) 80%,transparent),0 0 26px color-mix(in srgb,var(--ts-cy-b) 50%,transparent)!important;
}
#ts-cyber-scan{position:fixed;inset:0;pointer-events:none!important;z-index:2147483640;background:repeating-linear-gradient(0deg,rgba(0,0,0,.09) 0px,rgba(0,0,0,.09) 1px,transparent 1px,transparent 3px);opacity:.48;}

/* Sakura Petals */
.ts-sakura-glass .sun-main .item-card-content{
  background-color:color-mix(in srgb,var(--ts-sk-a) 11%,rgba(255,255,255,.04))!important;
  background-image:linear-gradient(155deg,color-mix(in srgb,var(--ts-sk-b) 24%,transparent) 0%,transparent 52%,color-mix(in srgb,var(--ts-sk-c) 14%,transparent) 100%)!important;
  -webkit-backdrop-filter:blur(4px)!important;backdrop-filter:blur(4px)!important;
  box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ts-sk-b) 70%,white),inset 0 0 0 1px color-mix(in srgb,var(--ts-sk-a) 30%,transparent),0 6px 18px rgba(40,10,28,.16)!important;
}
.ts-sakura-search .sun-main .search-container{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-sk-a) 45%,transparent),0 0 18px color-mix(in srgb,var(--ts-sk-a) 24%,transparent)!important;}
@keyframes tsPetalFall{
  0%{transform:translate3d(0,-10vh,0) rotate(0deg) rotateX(0deg);opacity:0;}
  12%{opacity:.88;}
  85%{opacity:.8;}
  100%{transform:translate3d(var(--dx,12vw),108vh,0) rotate(360deg) rotateX(180deg);opacity:0;}
}
#ts-sakura-layer{position:fixed;inset:0;pointer-events:none!important;overflow:hidden;z-index:2147483638;}
#ts-sakura-layer i{
  position:absolute;top:-24px;border-radius:100% 0 100% 0;
  background:radial-gradient(circle at 30% 30%,var(--ts-sk-b),var(--ts-sk-a) 68%,var(--ts-sk-c));
  box-shadow:0 0 6px color-mix(in srgb,var(--ts-sk-a) 45%,transparent);
  animation:tsPetalFall linear infinite;will-change:transform;
}

/* Minimal Pure Black OLED (Fixed dim layer placement above wallpaper) */
.ts-oled-card .sun-main .item-card-content{
  background-color:rgba(8,9,12,.88)!important;background-image:none!important;
  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;
  box-shadow:0 4px 12px rgba(0,0,0,.45)!important;
}
.ts-oled-border .sun-main .item-card-content{box-shadow:inset 0 0 0 1px var(--ts-ol-b),0 4px 12px rgba(0,0,0,.45)!important;}
.ts-oled-hover .sun-main .item-card-content:hover{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-ol-a) 65%,transparent),0 0 12px color-mix(in srgb,var(--ts-ol-a) 15%,transparent)!important;}
.ts-oled-search .sun-main .search-container{background-color:rgba(8,9,12,.9)!important;box-shadow:inset 0 0 0 1px var(--ts-ol-b)!important;}
.ts-oled-search .sun-main .search-container:focus-within{box-shadow:inset 0 0 0 1px var(--ts-ol-a),0 0 14px color-mix(in srgb,var(--ts-ol-a) 22%,transparent)!important;}
#ts-oled-dim{position:absolute;inset:0;pointer-events:none!important;background:rgba(0,0,0,.62);}

/* Fluid Aurora (Fixed layer placement above wallpaper, behind cards) */
@keyframes tsAuroraDrift{
  0%,100%{transform:translate3d(-6%,-4%,0) scale(1) rotate(-3deg);}
  50%{transform:translate3d(6%,4%,0) scale(1.1) rotate(3deg);}
}
#ts-aurora-layer{position:absolute;inset:0;pointer-events:none!important;overflow:hidden;opacity:.72;}
#ts-aurora-layer::before,#ts-aurora-layer::after{
  content:"";position:absolute;inset:-18% -14% auto -14%;height:58vh;border-radius:50%;filter:blur(52px);will-change:transform;
  animation:tsAuroraDrift 14s ease-in-out infinite;
}
#ts-aurora-layer::before{background:radial-gradient(ellipse at 30% 40%,var(--ts-au-a),transparent 62%),radial-gradient(ellipse at 72% 35%,var(--ts-au-b),transparent 60%);}
#ts-aurora-layer::after{top:-10%;height:46vh;opacity:.78;animation-duration:19s;animation-direction:reverse;background:radial-gradient(ellipse at 55% 45%,var(--ts-au-c),transparent 62%);}
.ts-aurora-glass .sun-main .item-card-content{
  background-color:rgba(16,24,44,.22)!important;
  background-image:linear-gradient(145deg,color-mix(in srgb,var(--ts-au-a) 16%,transparent) 0%,transparent 48%,color-mix(in srgb,var(--ts-au-c) 14%,transparent) 100%)!important;
  -webkit-backdrop-filter:blur(4px)!important;backdrop-filter:blur(4px)!important;
  box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ts-au-a) 55%,white),inset 0 0 0 1px color-mix(in srgb,var(--ts-au-b) 28%,transparent),0 8px 20px rgba(4,12,28,.2)!important;
}
.ts-aurora-glass .sun-main .item-card-content:hover{
  box-shadow:inset 0 1px 0 color-mix(in srgb,var(--ts-au-a) 85%,white),inset 0 0 0 1px color-mix(in srgb,var(--ts-au-a) 50%,transparent),0 0 20px color-mix(in srgb,var(--ts-au-b) 25%,transparent)!important;
}
.ts-aurora-search .sun-main .search-container{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ts-au-a) 45%,transparent),0 0 18px color-mix(in srgb,var(--ts-au-b) 25%,transparent)!important;}
`;

/* ==================== Cyber Geometric Node Mesh Engine ==================== */
function createCyberMeshController(getEff) {
  let canvas = null, ctx = null, raf = 0, active = false, w = 0, h = 0, dpr = 1;
  let mx = -9999, my = -9999, mouseOn = false;
  const nodes = [];
  const rand = (a, b) => a + Math.random() * (b - a);

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function initNodes() {
    nodes.length = 0;
    const count = Math.min(54, Math.max(28, Math.floor((innerWidth * innerHeight) / 36000)));
    for (let i = 0; i < count; i++) {
      const bx = rand(0, innerWidth), by = rand(0, innerHeight);
      nodes.push({ x: bx, y: by, vx: rand(-0.45, 0.45), vy: rand(-0.45, 0.45), r: rand(1.6, 2.8) });
    }
  }
  function onMove(e) { if (e.pointerType === "mouse") { mx = e.clientX; my = e.clientY; mouseOn = true; } }
  function onLeave() { mouseOn = false; mx = -9999; my = -9999; }

  function loop() {
    raf = 0;
    if (!active || !canvas?.isConnected) return;
    if (document.hidden) { raf = requestAnimationFrame(loop); return; }
    const eff = getEff();
    const [colA, colB] = CYBER_PALETTES[eff.cyberTone] || CYBER_PALETTES["赛博青粉"];
    ctx.clearRect(0, 0, w, h);

    const attractR = 215, linkR = 155;
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      n.x = Math.max(0, Math.min(w, n.x)); n.y = Math.max(0, Math.min(h, n.y));
      // Magnetic pull toward cursor
      if (mouseOn) {
        const dx = mx - n.x, dy = my - n.y, dist = Math.hypot(dx, dy);
        if (dist > 26 && dist < attractR) {
          const pull = (1 - dist / attractR) * 0.065;
          n.x += dx * pull; n.y += dy * pull;
        }
      }
    }

    // Draw node-to-node geometric lines
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < linkR) {
          ctx.globalAlpha = (1 - d / linkR) * 0.36;
          ctx.strokeStyle = (i + j) % 3 === 0 ? colB : colA;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      // Draw bright magnetic links to cursor
      if (mouseOn) {
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < attractR) {
          const k = 1 - dm / attractR;
          ctx.globalAlpha = k * 0.78;
          ctx.strokeStyle = colA;
          ctx.lineWidth = 1.25;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke();
          ctx.lineWidth = 1;
        }
      }
    }

    // Draw glowing vertices
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const near = mouseOn && Math.hypot(n.x - mx, n.y - my) < attractR;
      ctx.globalAlpha = near ? 0.95 : 0.58;
      ctx.fillStyle = i % 4 === 0 ? colB : colA;
      ctx.beginPath(); ctx.arc(n.x, n.y, near ? n.r + 1.1 : n.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(loop);
  }

  function mount() {
    if (active) return;
    const scroll = document.querySelector(".sun-main .scroll-container");
    if (!scroll) return;
    active = true;
    canvas = document.createElement("canvas");
    canvas.id = "ts-cyber-mesh"; canvas.setAttribute("aria-hidden", "true");
    scroll.before(canvas);
    ctx = canvas.getContext("2d", { alpha: true });
    resize(); initNodes();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true, capture: true });
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
  }

  function unmount() {
    if (!active) return;
    active = false;
    cancelAnimationFrame(raf); raf = 0;
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove, { capture: true });
    document.removeEventListener("pointerleave", onLeave);
    canvas?.remove(); canvas = ctx = null; nodes.length = 0;
  }

  return { mount, unmount, isMounted: () => active && !!canvas?.isConnected };
}

/* ==================== Theme Trails Engine (Cyber / Sakura / Aurora) ==================== */
function createThemeTrailController(getEff) {
  let canvas = null, ctx = null, active = false, raf = 0, w = 0, h = 0, dpr = 1, lastT = 0;
  const items = [], ribbonPts = [];
  const rand = (a, b) => a + Math.random() * (b - a);

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = innerWidth; h = innerHeight;
    canvas.width = Math.ceil(w * dpr); canvas.height = Math.ceil(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function kick() {
    if (!canvas) return;
    if (canvas.hidden) { resize(); canvas.hidden = false; }
    if (!raf) raf = requestAnimationFrame(draw);
  }

  function onMove(e) {
    if (!active || document.hidden || e.pointerType !== "mouse") return;
    const now = performance.now();
    if (now - lastT < 18) return;
    lastT = now;
    const eff = getEff(), f = eff.flags;
    const x = e.clientX, y = e.clientY;

    if (f.cyberTrail) {
      const [cA, cB] = CYBER_PALETTES[eff.cyberTone] || CYBER_PALETTES["赛博青粉"];
      ribbonPts.push({ x, y, t: now, col: cA, kind: "cyber" });
      if (ribbonPts.length > 18) ribbonPts.shift();
      items.push({ kind: "cyber", x, y, vx: rand(-1.4, 1.4), vy: rand(-1.4, 1.4), sz: rand(3, 6), col: Math.random() < 0.35 ? cB : cA, start: now, life: rand(360, 620), rot: rand(0, 3.14) });
    }
    if (f.sakuraTrail) {
      const [sA, sB, sC] = SAKURA_PALETTES[eff.sakuraTone] || SAKURA_PALETTES["浅樱"];
      items.push({ kind: "petal", x, y, vx: rand(-0.6, 1.1), vy: rand(0.5, 1.5), sz: rand(5, 9), col: [sA, sB, sC][Math.floor(rand(0, 3))], start: now, life: rand(800, 1400), rot: rand(0, 6.28), spin: rand(-0.08, 0.08) });
    }
    if (f.auroraTrail) {
      const [aA, aB, aC] = AURORA_PALETTES[eff.auroraTone] || AURORA_PALETTES["北极绿紫"];
      ribbonPts.push({ x, y, t: now, col: aA, kind: "aurora" });
      if (ribbonPts.length > 22) ribbonPts.shift();
      items.push({ kind: "aurora", x, y, vx: rand(-0.9, 0.9), vy: rand(-0.9, 0.9), sz: rand(6, 14), col: [aA, aB, aC][Math.floor(rand(0, 3))], start: now, life: rand(520, 900) });
    }
    if (items.length > 120) items.splice(0, items.length - 120);
    if (items.length || ribbonPts.length) kick();
  }

  function onClick(e) {
    if (!active || document.hidden || !e.detail || !e.target.closest?.(".sun-main") || e.target.closest("input,textarea,[contenteditable=true]")) return;
    const now = performance.now(), eff = getEff(), f = eff.flags, x = e.clientX, y = e.clientY;
    if (f.cyberTrail) {
      const [cA, cB] = CYBER_PALETTES[eff.cyberTone] || CYBER_PALETTES["赛博青粉"];
      items.push({ kind: "ring", x, y, sz: 10, maxR: 92, col: cA, start: now, life: 460 });
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + rand(-0.1, 0.1), sp = rand(2.2, 5.2);
        items.push({ kind: "cyber", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, sz: rand(3.5, 7), col: i % 3 === 0 ? cB : cA, start: now, life: rand(420, 740), rot: a });
      }
      kick();
    }
    if (f.sakuraTrail) {
      const [sA, sB, sC] = SAKURA_PALETTES[eff.sakuraTone] || SAKURA_PALETTES["浅樱"];
      for (let i = 0; i < 14; i++) {
        const a = rand(0, Math.PI * 2), sp = rand(1.2, 3.6);
        items.push({ kind: "petal", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp + 0.6, sz: rand(6, 11), col: [sA, sB, sC][i % 3], start: now, life: rand(900, 1500), rot: rand(0, 6.28), spin: rand(-0.1, 0.1) });
      }
      kick();
    }
    if (f.auroraTrail) {
      const [aA, aB, aC] = AURORA_PALETTES[eff.auroraTone] || AURORA_PALETTES["北极绿紫"];
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2, sp = rand(1.4, 3.8);
        items.push({ kind: "aurora", x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, sz: rand(8, 16), col: [aA, aB, aC][i % 3], start: now, life: rand(650, 1050) });
      }
      kick();
    }
  }

  function draw(now) {
    raf = 0;
    if (!active || !ctx) return;
    ctx.clearRect(0, 0, w, h);

    // Draw cyber / aurora fading trail ribbon
    while (ribbonPts.length && now - ribbonPts[0].t > 240) ribbonPts.shift();
    if (ribbonPts.length >= 2) {
      for (let i = 1; i < ribbonPts.length; i++) {
        const a = ribbonPts[i - 1], b = ribbonPts[i];
        if (Math.hypot(a.x - b.x, a.y - b.y) > 160) continue;
        const u = Math.max(0, 1 - (now - b.t) / 240);
        ctx.globalAlpha = u * (b.kind === "aurora" ? 0.55 : 0.78);
        ctx.strokeStyle = b.col;
        ctx.lineWidth = b.kind === "aurora" ? 5 * u : 2.2 * u;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }

    let n = 0;
    for (const p of items) {
      const u = (now - p.start) / p.life;
      if (u >= 1) continue;
      items[n++] = p;
      const alpha = 1 - u;
      if (p.kind === "ring") {
        ctx.globalAlpha = alpha * 0.85;
        ctx.strokeStyle = p.col; ctx.lineWidth = 2 * alpha;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.sz + p.maxR * u, 0, Math.PI * 2); ctx.stroke();
      } else if (p.kind === "cyber") {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.96; p.vy *= 0.96;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot + u * 2);
        ctx.globalAlpha = alpha * 0.9; ctx.fillStyle = p.col;
        const s = p.sz * (1 - u * 0.4);
        ctx.fillRect(-s / 2, -s / 2, s, s); ctx.restore();
      } else if (p.kind === "petal") {
        p.x += p.vx + Math.sin(u * 6) * 0.4; p.y += p.vy; p.rot += p.spin;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.globalAlpha = alpha * 0.88; ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.ellipse(0, 0, p.sz * 0.65, p.sz * 0.36, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      } else if (p.kind === "aurora") {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.97; p.vy *= 0.97;
        const r = p.sz * (0.6 + u * 0.8);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        g.addColorStop(0, p.col); g.addColorStop(1, p.col + "00");
        ctx.globalAlpha = alpha * 0.55; ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
    }
    items.length = n;
    ctx.globalAlpha = 1;
    if (n || ribbonPts.length) raf = requestAnimationFrame(draw);
    else if (canvas) canvas.hidden = true;
  }

  function mount() {
    if (active) return;
    active = true;
    canvas = document.createElement("canvas");
    canvas.id = "ts-fx-trail"; canvas.setAttribute("aria-hidden", "true"); canvas.hidden = true;
    document.body.append(canvas);
    ctx = canvas.getContext("2d", { alpha: true });
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true, capture: true });
    window.addEventListener("click", onClick, { passive: true, capture: true });
  }
  function unmount() {
    if (!active) return;
    active = false;
    cancelAnimationFrame(raf); raf = 0; items.length = 0; ribbonPts.length = 0;
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove, { capture: true });
    window.removeEventListener("click", onClick, { capture: true });
    canvas?.remove(); canvas = ctx = null;
  }
  return { mount, unmount };
}

/* ==================== Unified Runtime Engine ==================== */
function createUnifiedEngine(getEffective, api) {
  let readyTimer = 0, introFrame = 0, disposed = false;
  const root = document.documentElement;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const contrast = matchMedia("(forced-colors: active)");
  const rand = (a, b) => a + Math.random() * (b - a);
  const mix = (a, b, k) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

  const cyberMeshCtrl = createCyberMeshController(getEffective);
  const themeTrailCtrl = createThemeTrailController(getEffective);

  let styleEl = null, lensSvg = null, scanEl = null, sakuraEl = null, oledDimEl = null, auroraEl = null;
  let interactiveMounted = false;
  let sky, field, pen, dust, ctx, svg, line, paths, band, main = null, appObserver = null;
  let colors = GALAXY_PALETTES["星河"], power = 0.85, can = true;
  let timer = 0, frameId = 0, flightTick = 0, tick = 0, nap = 0, queued = 0, streamTick = 0, wallTimer = 0;
  let last = null, serial = 0, trailStep = 0, dirty = null, res = 1;
  let activeDust = false, lastPaint = 0, mouseX = 0, mouseY = 0, prevX = 0, prevY = 0;
  let lastInput = performance.now(), pressed = null, point = null;
  let samples = [], focusCard = null, ring = [], wallKey = "", wallTone = null, lastPull = 0, prevA, prevB, magnetIcon = null;
  const cleanups = [], jobs = new Set(), flies = [], sprites = new Map(), particles = [], cursorTiles = new Map();
  const widgetRules = new WeakMap(), known = new WeakMap();
  const bend = new Float64Array(4), rate = new Float64Array(4);
  const times = [0, 0.16, 0.44, 0.63, 1], alphas = [0.65, 1, 0.55, 0.76, 0], starScale = [0.22, 1, 0.52, 0.83, 0], dotScale = [0.22, 1, 0.52, 0.55, 0];
  const swarm = Array.from({ length: 26 }, (_, i) => ({
    angle: rand(0, 6.283), radius: rand(4, i % 4 === 0 ? 23 : 17), speed: rand(0.4, 1.2) * (i % 2 ? 1 : -1),
    phase: rand(0, 6.283), pulse: rand(1.5, 3.5), size: i % 6 === 0 ? rand(3.4, 5.7) : rand(0.65, 1.85),
  }));

  function on(t, ev, fn, opts) { t.addEventListener(ev, fn, opts); cleanups.push(() => t.removeEventListener(ev, fn, opts)); }
  function ensureStyle() { if (!styleEl) { styleEl = document.createElement("style"); styleEl.id = "ts-unified-style"; styleEl.textContent = ENGINE_CSS; document.head.append(styleEl); } }
  function ensureLens() {
    if (lensSvg?.isConnected) return;
    const ns = "http://www.w3.org/2000/svg";
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"), im = g.createImageData(64, 64), d = im.data, bw = 0.18;
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const dx = x / 63 - 0.5, dy = y / 63 - 0.5;
      const rx = Math.max(0, Math.abs(dx) - (0.5 - bw)), ry = Math.max(0, Math.abs(dy) - (0.5 - bw));
      const dist = Math.hypot(rx, ry), t = Math.min(1, dist / bw), m = t * t * (3 - 2 * t);
      const nx = dist ? (Math.sign(dx) * rx) / dist : 0, ny = dist ? (Math.sign(dy) * ry) / dist : 0;
      const o = (y * 64 + x) * 4;
      d[o] = Math.round(128 + nx * m * 127); d[o + 1] = Math.round(128 + ny * m * 127); d[o + 2] = 128; d[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    lensSvg = document.createElementNS(ns, "svg");
    lensSvg.id = "ts-shared-lens-svg"; lensSvg.setAttribute("aria-hidden", "true");
    lensSvg.style.cssText = "position:fixed;width:0;height:0;pointer-events:none;opacity:0;";
    lensSvg.innerHTML = `<defs><filter id="gx-lens" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="18" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
    document.body.append(lensSvg);
  }

  function schedule(job) { if (!interactiveMounted) return 0; jobs.add(job); if (!frameId) frameId = requestAnimationFrame(paintFrame); return job; }
  function paintFrame(now) {
    frameId = 0; if (!interactiveMounted) return;
    if (jobs.delete(lights)) lights();
    if (jobs.delete(stream)) stream(now);
    if (jobs.delete(drawFlights)) drawFlights(now);
    if (jobs.delete(paintDust)) paintDust(now);
  }
  function resizeField() {
    if (!field) return;
    res = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2600000 / Math.max(1, innerWidth * innerHeight)));
    const w = Math.ceil(innerWidth * res), h = Math.ceil(innerHeight * res);
    if (field.width === w && field.height === h) return;
    field.width = w; field.height = h; dirty = null;
  }
  function sprite(kind, color) {
    const code = kind + color;
    if (sprites.has(code)) return sprites.get(code);
    if (sprites.size >= 48) sprites.clear();
    const tile = document.createElement("canvas"); tile.width = tile.height = 128;
    const g = tile.getContext("2d"); g.translate(64, 64);
    if (kind === "mist") {
      const fog = g.createRadialGradient(0, 0, 0, 0, 0, 60); fog.addColorStop(0, color); fog.addColorStop(1, color + "00");
      g.fillStyle = fog; g.fillRect(-60, -60, 120, 120);
    } else {
      g.shadowColor = color; g.fillStyle = "#fff"; g.beginPath();
      if (kind === "star") {
        const grad = g.createRadialGradient(0, 0, 5, 0, 0, 30); grad.addColorStop(0, "#fff"); grad.addColorStop(1, color); g.fillStyle = grad;
        g.moveTo(0, -30); for (let j = 0; j < 4; j++) { g.lineTo(4, -9); g.lineTo(9, -4); g.lineTo(28, 0); g.rotate(Math.PI / 2); } g.closePath();
      } else g.arc(0, 0, 8, 0, Math.PI * 2);
      g.shadowBlur = kind === "star" ? 24 : 34; g.fill(); g.shadowBlur = 12; g.fill();
    }
    sprites.set(code, tile); return tile;
  }
  function clearField() { if (!dirty || !pen) return; pen.resetTransform(); pen.clearRect(...dirty); dirty = null; }
  function resetParticles() { jobs.delete(flightTick); flightTick = 0; particles.length = 0; last = null; clearField(); if (field) field.hidden = true; }
  function emit(x, y, angle = null, nearPath = false) {
    if (!interactiveMounted || !pen || document.hidden) return;
    const id = serial++, kind = id % 5 === 2 ? "star" : id % 5 === 0 ? "mist" : "dot";
    const color = colors[Math.floor(id / 4) % 3], burst = angle !== null;
    const dir = burst ? angle : rand(0, Math.PI * 2);
    const radius = burst ? rand(80, 200) * (0.5 + power * 0.6) : nearPath ? rand(32, 68) : Math.min(200, innerWidth * 0.45, innerHeight * 0.45);
    const width = kind === "star" ? (rand(10, 19) * 128) / 60 : kind === "mist" ? (rand(24, 38) * 128) / 120 : rand(2, 5) * 8;
    if (particles.length >= 135) { const i = particles.findIndex((p) => !p.burst); if (i < 0 && !burst) return; particles.splice(Math.max(i, 0), 1); }
    particles.push({ x, y, dx: radius * Math.cos(dir), dy: radius * Math.sin(dir), dir, width, kind, burst, image: sprite(kind, color), start: performance.now(), spin: burst ? rand(-1.66, 1.66) : 2 * Math.PI, life: burst ? (kind === "mist" ? 480 : rand(720, 1220)) : 1000 });
    if (field.hidden) { resizeField(); field.hidden = false; }
    if (!flightTick) flightTick = schedule(drawFlights);
  }
  function drawFlights(now) {
    flightTick = 0; clearField();
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity, n = 0;
    for (const p of particles) {
      const u = Math.max(0, (now - p.start) / p.life); if (u >= 1) continue;
      particles[n++] = p;
      const fog = p.kind === "mist", k = p.burst && fog ? u * 0.15 : u;
      let fade = Math.min(1, u * 5, (1 - u) * 5), s = 1;
      if (p.burst) {
        if (fog) { s = 0.5 + 0.85 * u; fade = 1 - u; }
        else { const j = u < 0.16 ? 0 : u < 0.44 ? 1 : u < 0.63 ? 2 : 3; const w = (u - times[j]) / (times[j + 1] - times[j]); const scales = p.kind === "star" ? starScale : dotScale; s = scales[j] + (scales[j + 1] - scales[j]) * w; fade = alphas[j] + (alphas[j + 1] - alphas[j]) * w; }
      }
      const x = (p.x + p.dx * k) * res, y = (p.y + p.dy * k + (p.burst ? 28 * k * k : 0)) * res;
      const side = p.width * s * res, h = side * 0.5;
      pen.globalAlpha = power * fade * (fog ? 0.24 : 1);
      if (p.kind === "star") { const angle = (p.burst ? 0 : p.dir) + p.spin * k, co = Math.cos(angle), si = Math.sin(angle); pen.setTransform(co, si, -si, co, x, y); pen.drawImage(p.image, -h, -h, side, side); pen.resetTransform(); }
      else pen.drawImage(p.image, x - h, y - h, side, side);
      l = Math.min(l, x - side); t = Math.min(t, y - side); r = Math.max(r, x + side); b = Math.max(b, y + side);
    }
    particles.length = n;
    if (n) { dirty = [Math.floor(l) - 1, Math.floor(t) - 1, Math.ceil(r - l) + 3, Math.ceil(b - t) + 3]; flightTick = schedule(drawFlights); }
    else if (field) field.hidden = true;
  }
  function fall() {
    const f = getEffective().flags;
    if (!interactiveMounted || !can || !f.meteor || document.hidden || !sky?.isConnected) return;
    const b = document.createElement("b"); b.style.cssText = `left:${rand(35, 115)}%;top:${rand(-10, 56)}%;color:${colors[Math.floor(rand(0, 3))]}`;
    b.onanimationend = () => b.remove(); sky.append(b); timer = api.timer.setTimeout(fall, rand(4200, 9900) / power);
  }
  function background() {
    flies.length = 0; api.timer.clearTimeout(timer); if (!sky) return; sky.replaceChildren();
    const f = getEffective().flags; if (!interactiveMounted || !can || document.hidden || !sky.isConnected) return;
    if (f.flies) {
      for (let i = 0; i < Math.min(42, innerWidth / 42) * power; i++) {
        const fl = document.createElement("i"), size = rand(2, 4);
        fl.style.cssText = `left:${rand(0, 100)}%;top:${rand(0, 100)}%;width:${size}px;height:${size}px;color:${colors[i % 3]};animation-duration:${rand(5, 12)}s;animation-delay:-${rand(0, 12)}s`;
        flies.push({ node: fl, x: parseFloat(fl.style.left) / 100, y: parseFloat(fl.style.top) / 100, moved: false }); sky.append(fl);
      }
    }
    if (f.meteor) timer = api.timer.setTimeout(fall, 1800);
  }
  function deform(dt) {
    const dx = mouseX - prevX, dy = mouseY - prevY; prevX = mouseX; prevY = mouseY;
    const distance = Math.hypot(dx, dy), ux = dx / (distance || 1), uy = dy / (distance || 1);
    const force = Math.tanh(distance / (Math.max(dt, 0.008) * 820));
    const goals = [-ux * force * 8, -uy * force * 8, (ux * ux - uy * uy) * force * 0.44, 2 * ux * uy * force * 0.44];
    const count = Math.ceil(dt * 180), h = dt / count;
    for (let j = 0; j < count; j++) for (let i = 0; i < 4; i++) { rate[i] += ((goals[i] - bend[i]) * 850 - rate[i] * 22) * h; bend[i] += rate[i] * h; }
    const [x, y, a, b] = bend; const magnitude = Math.hypot(a, b), limit = Math.min(1, 0.55 / (magnitude || 1));
    const base = Math.sqrt(1 + (magnitude * limit) ** 2);
    return { x, y, xx: base + a * limit, xy: b * limit, yy: base - a * limit };
  }
  function cursorTile(star, white, color) {
    const id = (star ? "s" : "d") + (white ? "w" : "c") + color;
    if (cursorTiles.has(id)) return cursorTiles.get(id); if (cursorTiles.size >= 32) cursorTiles.clear();
    const tile = document.createElement("canvas"); tile.width = tile.height = 72;
    const g = tile.getContext("2d"); g.translate(36, 36); g.fillStyle = white ? "white" : color;
    g.shadowColor = color; g.shadowBlur = star ? 13 : 24; g.beginPath();
    if (star) { g.moveTo(0, -12); for (let j = 0; j < 4; j++) { g.quadraticCurveTo(0, 0, 12, 0); g.rotate(Math.PI / 2); } }
    else g.arc(0, 0, 6, 0, 2 * Math.PI);
    g.fill(); cursorTiles.set(id, tile); return tile;
  }
  function stopDust() { samples = []; if (band) band.style.display = "none"; if (!activeDust) return; activeDust = false; root.classList.remove("gx-dust"); if (dust) dust.style.display = "none"; jobs.delete(tick); api.timer.clearTimeout(nap); nap = 0; }
  function paintDust(now) {
    const f = getEffective().flags; if (!interactiveMounted || !activeDust) return;
    if (!dust?.isConnected || !f.cursor || !can || document.hidden || contrast.matches) { stopDust(); return; }
    const quiet = now - lastInput; const interval = quiet >= 30000 ? 100 : quiet >= 10000 ? 1000 / 15 : quiet >= 3000 ? 1000 / 30 : 1000 / 60;
    if (now - lastPaint < interval - 1) { tick = schedule(paintDust); return; }
    const ratio = Math.min(2, window.devicePixelRatio || 1); const t = now / 1000, dt = Math.min(0.12, (now - lastPaint) / 1000); lastPaint = now;
    ctx.setTransform(ratio, 0, 0, ratio, 64 * ratio, 64 * ratio); ctx.clearRect(-64, -64, 128, 128);
    const m = deform(dt); const idle = f.sleep ? Math.max(0, Math.min(1, (quiet - 2600) / 900)) : 0;
    const shrink = 1 - idle * (0.33 + 0.075 * Math.cos(t * 2.3)), palette = colors;
    ctx.save(); ctx.scale(shrink, shrink); ctx.save(); ctx.transform(m.xx, m.xy, m.xy, m.yy, m.x, m.y);
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, 24); halo.addColorStop(0, palette[0] + "80"); halo.addColorStop(0.55, palette[1] + "35"); halo.addColorStop(1, palette[2] + "00");
    ctx.globalAlpha = power; ctx.fillStyle = halo; ctx.fillRect(-25, -25, 50, 50); ctx.restore();
    swarm.forEach((s, i) => {
      s.speed = Math.max(-1.8, Math.min(1.8, s.speed + rand(-0.13, 0.13))); s.angle += dt * (s.speed + 0.45 * Math.sin(t + s.phase));
      const a = s.angle, r = s.radius * (0.76 + 0.23 * Math.sin(s.phase + t * 1.4)) + 2, shimmer = 0.5 + 0.5 * Math.sin(t * s.pulse + s.phase);
      const color = palette[i % 3], size = s.size * (0.68 + 0.42 * shimmer), px = r * Math.cos(a) + 2 * Math.sin(s.phase + t * 1.6), py = r * Math.sin(a) + 2 * Math.cos(s.phase + t * 1.2);
      const weight = 0.52 + (0.48 * s.radius) / 23, ox = m.xx * px + m.xy * py + m.x * weight, oy = m.xy * px + m.yy * py + m.y * weight;
      ctx.globalAlpha = (0.45 + 0.55 * shimmer) * (0.45 + 0.55 * power); const star = i % 6 === 0, half = size * (star ? 3 : 6);
      if (s.color !== color) { s.color = color; s.tile = cursorTile(star, i % 4 === 0, color); }
      if (star) { ctx.save(); ctx.translate(ox, oy); ctx.rotate(a * 0.52); ctx.drawImage(s.tile, -half, -half, 2 * half, 2 * half); ctx.restore(); }
      else ctx.drawImage(s.tile, ox - half, oy - half, 2 * half, 2 * half);
    });
    ctx.restore(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(0, 0, 2.35, 0, Math.PI * 2);
    ctx.strokeStyle = "#29234aab"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.fillStyle = "#fff"; ctx.fill();
    if (interval > 20) nap = api.timer.setTimeout(() => { nap = 0; tick = schedule(paintDust); }, interval - 17); else tick = schedule(paintDust);
  }
  function syncWidgetCursor(e) {
    if (!e.target?.shadowRoot || !e.target.closest(".item-card-content")) return;
    for (const node of e.composedPath()) {
      if (node === document) break; if (!(node instanceof ShadowRoot)) continue;
      let rule = widgetRules.get(node);
      if (!rule) { rule = document.createElement("style"); rule.textContent = ":host-context(html.gx-dust) *, :host-context(html.gx-dust) *::before, :host-context(html.gx-dust) *::after {cursor:none!important}"; widgetRules.set(node, rule); }
      if (!rule.isConnected) node.append(rule);
    }
  }
  function excluded(e) {
    const target = e.target, el = e.composedPath()[0];
    const skip = (n) => n instanceof Element && (n.isContentEditable || n.closest("input,textarea,select,iframe,[role=textbox],[role=dialog],dialog"));
    return !(target instanceof Element) || skip(target) || (el !== target && skip(el));
  }
  function pointDust(e, checked = false) {
    const f = getEffective().flags;
    if (!interactiveMounted || !ctx || document.hidden || !can || !f.cursor || contrast.matches || e.pointerType !== "mouse" || (!checked && excluded(e))) { stopDust(); return; }
    if (e.type === "pointerover" || !activeDust) syncWidgetCursor(e);
    if (nap) { api.timer.clearTimeout(nap); nap = 0; tick = schedule(paintDust); }
    mouseX = e.clientX; mouseY = e.clientY;
    if (!activeDust) { lastInput = performance.now(); prevX = mouseX; prevY = mouseY; bend.fill(0); rate.fill(0); }
    dust.style.transform = `translate3d(${e.clientX - 64}px,${e.clientY - 64}px,0)`;
    if (!activeDust) { activeDust = true; lastPaint = -100; dust.style.display = "block"; paintDust(performance.now()); if (activeDust) root.classList.add("gx-dust"); }
  }
  function moveTrail(e) {
    if (!getEffective().flags.trail || motion.matches || e.pointerType !== "mouse" || !document.body) return;
    const x = e.clientX, y = e.clientY, t = performance.now();
    if (last && t - last.t < 12) return; if (last && x === last.x && y === last.y) return;
    emit(x, y);
    if (++trailStep % 4 === 0 && last && t - last.t < 100 && Math.hypot(x - last.x, y - last.y) < 220) emit((x + last.x) / 2, (y + last.y) / 2, null, true);
    last = { x, y, t };
  }
  function stream(now) {
    const f = getEffective().flags; streamTick = 0;
    while (samples.length && now - samples[0].time >= 185) samples.shift();
    if (samples.length === 1 && can && f.ribbon) { streamTick = schedule(stream); return; }
    if (samples.length < 2 || !can || !f.ribbon || document.hidden) { if (band) band.style.display = "none"; samples = []; return; }
    const a = samples[0], b = samples.at(-1);
    if (a !== prevA || b !== prevB) {
      prevA = a; prevB = b; line.setAttribute("x1", a.x); line.setAttribute("y1", a.y); line.setAttribute("x2", b.x + 0.01); line.setAttribute("y2", b.y);
      let d = "M" + a.x + " " + a.y;
      for (let i = 1; i < samples.length - 1; i++) { const u = samples[i], v = samples[i + 1]; d += " Q" + u.x + " " + u.y + " " + (u.x + v.x) / 2 + " " + (u.y + v.y) / 2; }
      d += " L" + b.x + " " + b.y; for (const path of paths) path.setAttribute("d", d); band.style.display = "";
    }
    band.style.opacity = power * 0.75 * Math.max(0, 1 - (now - b.time) / 185); streamTick = schedule(stream);
  }
  function ribbon(x, y) {
    if (!getEffective().flags.ribbon || !can || contrast.matches) return;
    const prev = samples.at(-1), time = performance.now();
    if (prev && Math.hypot(prev.x - x, prev.y - y) > 180) samples = [];
    samples.push({ x, y, time }); if (samples.length > 28) samples.shift(); if (!streamTick) streamTick = schedule(stream);
  }
  function sample(img) {
    const tile = document.createElement("canvas"); tile.width = tile.height = 24; const c = tile.getContext("2d");
    try {
      c.drawImage(img, 0, 0, 24, 24); const data = c.getImageData(0, 0, 24, 24).data, bins = new Map();
      for (let i = 0; i < data.length; i += 4) { const [r, g, b, a] = data.subarray(i, i + 4), max = Math.max(r, g, b), v = max - Math.min(r, g, b); if (a < 100 || v < 18 || max < 42) continue; const h = (max === r ? (g - b) / v : max === g ? 2 + (b - r) / v : 4 + (r - g) / v) + 6; const k = Math.round(h * 4) % 24; bins.set(k, (bins.get(k) || 0) + v * a); }
      return [...bins].sort((a, b) => b[1] - a[1]).map(([k]) => k * 15);
    } catch { return []; }
  }
  function tint(h, l) { const f = (n) => Math.round(255 * (l - 0.72 * Math.min(l, 1 - l) * Math.max(-1, Math.min(((n + h / 30) % 12) - 3, 9 - ((n + h / 30) % 12), 1)))); return "#" + [0, 8, 4].map((n) => f(n).toString(16).padStart(2, "0")).join(""); }
  function pigment(img) {
    const icon = img.closest(".item-icon"), card = img.closest(".item-card-content");
    if (!card || !icon || !img.naturalWidth || known.get(img) === img.currentSrc) return;
    known.set(img, img.currentSrc);
    const h = img.currentSrc.startsWith(location.origin + "/") || img.currentSrc.startsWith("data:") || img.crossOrigin ? sample(img)[0] : undefined;
    icon.classList.toggle("gx-blur", h === undefined);
    if (h === undefined) { card.style.removeProperty("--gx-accent"); icon.style.removeProperty("--gx-icon"); return; }
    const color = tint(h, 0.7); card.style.setProperty("--gx-accent", color); icon.style.setProperty("--gx-icon", color + "88");
  }
  function paletteUpdate() {
    const eff = getEffective(), base = GALAXY_PALETTES[eff.galaxyTone] || GALAXY_PALETTES["星河"];
    colors = eff.flags.wallTone && wallTone ? base.map((v, i) => mix(v, wallTone[i], 0.62)) : base;
    ["a", "b", "c"].forEach((k, i) => root.style.setProperty("--gx-" + k, colors[i]));
    sky?.querySelectorAll("i").forEach((fl, i) => (fl.style.color = colors[i % 3]));
  }
  function readWall() {
    if (!interactiveMounted || !getEffective().flags.wallTone || document.hidden) return;
    const wall = document.querySelector(".sun-main .wallpaper"); if (!wall) return;
    const url = getComputedStyle(wall).backgroundImage.match(/^url\("([^"]+)"\)$/)?.[1] || "";
    if (url === wallKey) return; wallKey = url; wallTone = null; paletteUpdate();
    if (!url.startsWith(location.origin + "/") && !url.startsWith("data:image/")) return;
    const img = new Image();
    img.onload = () => {
      if (url !== wallKey || !interactiveMounted) return;
      const hues = sample(img), a = hues[0]; if (a === undefined) return;
      const gap = (x, y) => Math.min(Math.abs(x - y), 360 - Math.abs(x - y));
      const b = hues.find((h) => gap(h, a) >= 40) ?? (a + 45) % 360;
      const c = hues.find((h) => gap(h, a) >= 50 && gap(h, b) >= 40) ?? (b + 45) % 360;
      wallTone = [tint(a, 0.76), tint(b, 0.73), tint(c, 0.8)]; paletteUpdate();
    };
    img.src = url;
  }
  function watchWall() { api.timer.clearInterval(wallTimer); if (interactiveMounted && !document.hidden && getEffective().flags.wallTone) wallTimer = api.timer.setInterval(readWall, 5000); }
  function releaseFocus() {
    if (magnetIcon) { magnetIcon.style.removeProperty("--gx-shift"); magnetIcon = null; }
    if (focusCard) { for (const dot of ring) dot.remove(); focusCard.classList.remove("gx-focus"); for (const k of ["--ray-x", "--ray-y", "--ray-angle"]) focusCard.style.removeProperty(k); focusCard = null; }
  }
  function focusAt(x, y, card = document.elementFromPoint(x, y)?.closest(".sun-main .item-card-content")) {
    const f = getEffective().flags; if (!card) { releaseFocus(); return; } if (!(f.orbit || f.magnet || f.reflect)) return;
    const r = card.getBoundingClientRect(); if (!r.width || !r.height) return;
    const dx = (x - r.left) / r.width - 0.5, dy = (y - r.top) / r.height - 0.5;
    if (card !== focusCard) {
      releaseFocus(); focusCard = card; magnetIcon = card.querySelector(".item-icon"); card.classList.add("gx-focus");
      if (f.orbit) { for (let i = 0; i < 6; i++) { const dot = ring[i] ?? (ring[i] = document.createElement("span")); dot.className = "gx-orbit-dot"; dot.setAttribute("aria-hidden", "true"); dot.style.cssText = `color:${colors[i % 3]};animation-delay:-${i * 0.8}s;opacity:${power};scale:${i % 2 ? 0.58 : 1}`; card.append(dot); } }
    }
    if (f.magnet && magnetIcon) magnetIcon.style.setProperty("--gx-shift", `${dx * 12 * power}px ${dy * 10 * power}px`);
    if (f.reflect) { card.style.setProperty("--ray-x", (dx + 0.5) * 100 + "%"); card.style.setProperty("--ray-y", (dy + 0.5) * 100 + "%"); card.style.setProperty("--ray-angle", 110 + dx * 60 + dy * 28 + "deg"); }
  }
  function pullFlies(x, y) {
    const f = getEffective().flags; if (!f.gravity || !f.flies || performance.now() - lastPull < 40) return;
    lastPull = performance.now(); const w = innerWidth, h = innerHeight;
    for (const fl of flies) { const dx = x - w * fl.x, dy = y - h * fl.y, d2 = dx * dx + dy * dy; if (d2 >= 72900) { if (fl.moved) { fl.node.style.translate = ""; fl.moved = false; } continue; } const t = 0.66 * (1 - Math.sqrt(d2) / 270) * power; fl.node.style.translate = `${(dx * t).toFixed(1)}px ${(dy * t).toFixed(1)}px`; fl.moved = true; }
  }
  function clearLights() { jobs.delete(queued); queued = 0; point = null; releaseFocus(); samples = []; if (band) band.style.display = "none"; for (const fl of flies) if (fl.moved) { fl.node.style.translate = ""; fl.moved = false; } }
  function lights() { queued = 0; const f = getEffective().flags; if (!interactiveMounted || !can || !point || document.hidden) return; const { x, y, card } = point; if (f.orbit || f.magnet || f.reflect) focusAt(x, y, card); pullFlies(x, y); }
  function intro() { if (!interactiveMounted || !can || !getEffective().flags.intro || !main) return; const cards = [...main.querySelectorAll(".item-card-box")].filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.width; }); cards.slice(0, 36).forEach((e, i) => e.animate([{ opacity: 0, translate: "0 15px" }, { opacity: 1, translate: "0 0" }], { duration: 460, delay: Math.min(420, i * 26), easing: "cubic-bezier(.2,.7,.25,1)", fill: "backwards" })); }
  function mountSky() {
    if (!interactiveMounted || !sky) return;
    const scroll = document.querySelector(".sun-main .scroll-container");
    if (!scroll) { main = null; sky.remove(); return; }
    if (scroll === main && sky.isConnected) return;
    main = scroll; scroll.before(sky); background();
    if (getEffective().flags.pick) document.querySelectorAll(".item-card-content .item-icon img").forEach(pigment);
    api.timer.clearTimeout(readyTimer); cancelAnimationFrame(introFrame);
    let count = 0; function ready() { if (!interactiveMounted || main !== scroll) return; if (scroll.querySelector(".item-card-box")) introFrame = requestAnimationFrame(intro); else if (++count < 60) readyTimer = api.timer.setTimeout(ready, 100); } ready();
  }
  function releaseCard() { if (!pressed) return; const { el, anim } = pressed; pressed = null; anim.cancel(); el.animate([{ scale: ".965" }, { scale: "1.021", offset: 0.36 }, { scale: ".994", offset: 0.68 }, { scale: "1" }], { duration: 360, easing: "ease-out" }); }

  function mountInteractive() {
    if (interactiveMounted) return;
    interactiveMounted = true;
    sky = document.createElement("div"); sky.id = "gx-sky"; sky.setAttribute("aria-hidden", "true");
    field = document.createElement("canvas"); field.id = "gx-particles"; field.setAttribute("aria-hidden", "true"); field.hidden = true;
    document.body.append(field); pen = field.getContext("2d", { alpha: true });
    dust = document.createElement("canvas"); dust.id = "gx-cursor"; dust.setAttribute("aria-hidden", "true");
    const ratio = Math.min(2, window.devicePixelRatio || 1); dust.width = dust.height = 128 * ratio; ctx = dust.getContext("2d"); document.body.append(dust);
    const ns = "http://www.w3.org/2000/svg"; svg = document.createElementNS(ns, "svg"); svg.id = "gx-stream"; svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = `<defs><filter id="gx-icon-blur" x="-55%" y="-55%" width="210%" height="210%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="5"/><feColorMatrix type="saturate" values="1.7"/><feComponentTransfer><feFuncA type="linear" slope=".64"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><linearGradient id="gx-line" gradientUnits="userSpaceOnUse"><stop stop-color="var(--gx-c)" stop-opacity="0"/><stop offset=".6" stop-color="var(--gx-b)" stop-opacity=".48"/><stop offset="1" stop-color="var(--gx-a)" stop-opacity=".85"/></linearGradient></defs><g fill="none" stroke="url(#gx-line)" stroke-linecap="round"><path stroke-width="6" opacity=".18"/><path stroke-width="1.6"/></g>`;
    document.body.append(svg); line = svg.querySelector("linearGradient"); paths = svg.querySelectorAll("path"); band = svg.querySelector("g");

    on(window, "resize", resizeField, { passive: true });
    on(window, "pointerover", pointDust, { passive: true, capture: true });
    on(window, "pointerout", (e) => { if (!e.relatedTarget) stopDust(); }, true);
    on(window, "blur", () => { stopDust(); resetParticles(); releaseCard(); clearLights(); });
    on(window, "dragstart", () => { stopDust(); releaseCard(); clearLights(); }, true);
    on(document, "pointerleave", () => { last = null; releaseCard(); clearLights(); });
    on(document, "visibilitychange", () => { stopDust(); resetParticles(); clearLights(); background(); watchWall(); if (!document.hidden) readWall(); });
    on(window, "pointermove", (e) => {
      if (!can || document.hidden || e.pointerType !== "mouse") return;
      lastInput = performance.now();
      if (excluded(e)) { stopDust(); last = null; if (point) clearLights(); return; }
      pointDust(e, true); moveTrail(e); ribbon(e.clientX, e.clientY);
      if (!main?.contains(e.target) && !e.target.closest(".sun-main")) { if (point) clearLights(); return; }
      point = { x: e.clientX, y: e.clientY, card: e.target.closest(".item-card-content") };
      if (!queued) queued = schedule(lights);
    }, { capture: true, passive: true });
    on(window, "scroll", () => { if (point) { point.card = undefined; if (!queued) queued = schedule(lights); } }, { capture: true, passive: true });
    on(window, "pointerdown", (e) => {
      if (!can || e.button !== 0 || e.pointerType !== "mouse" || !e.target.closest?.(".sun-main") || e.target.closest("input,textarea,select,[contenteditable=true],[role=dialog]")) return;
      lastInput = performance.now(); const el = e.target.closest(".item-card-content");
      if (getEffective().flags.bounce && el) pressed = { el, anim: el.animate([{ scale: "1" }, { scale: ".965" }], { duration: 95, fill: "forwards" }) };
    }, { capture: true, passive: true });
    on(window, "pointerup", releaseCard, { capture: true, passive: true });
    on(window, "pointercancel", () => { last = null; releaseCard(); clearLights(); });
    on(document, "input", (e) => { if (!can || !getEffective().flags.ripple || !e.target.matches?.(".sun-main .search-container input")) return; const box = e.target.closest(".search-container"); box.classList.remove("gx-wave"); void box.offsetWidth; box.classList.add("gx-wave"); }, true);
    on(document, "animationend", (e) => { if (e.animationName === "gxWave") e.target.classList.remove("gx-wave"); }, true);
    on(document, "load", (e) => { if (getEffective().flags.pick && e.target.matches?.(".item-card-content .item-icon img")) pigment(e.target); }, true);
    on(window, "click", (e) => {
      if (excluded(e) || !can || !getEffective().flags.burst || !e.detail || !e.target.closest?.(".sun-main") || e.target.closest("input,textarea,[contenteditable=true]")) return;
      const n = Math.ceil(14 + 18 * power); for (let i = 0; i < n; i++) emit(e.clientX, e.clientY, (i * 2 * Math.PI) / n + rand(-0.1, 0.1));
    }, { capture: true, passive: true });
    on(motion, "change", () => sync()); on(contrast, "change", stopDust);

    const app = document.querySelector("#app");
    if (app) { appObserver = new MutationObserver(() => { if (!main?.isConnected || !sky?.isConnected) mountSky(); }); appObserver.observe(app, { subtree: true, childList: true }); }
    mountSky();
  }

  function unmountInteractive() {
    if (!interactiveMounted) return;
    interactiveMounted = false; api.timer.clearTimeout(readyTimer); cancelAnimationFrame(introFrame); cancelAnimationFrame(frameId); frameId = 0; api.timer.clearTimeout(timer); api.timer.clearTimeout(nap); api.timer.clearInterval(wallTimer);
    jobs.clear(); stopDust(); resetParticles(); releaseCard(); clearLights();
    if (appObserver) { appObserver.disconnect(); appObserver = null; }
    while (cleanups.length) cleanups.pop()();
    sky?.remove(); field?.remove(); dust?.remove(); svg?.remove();
    sky = field = pen = dust = ctx = svg = line = paths = band = main = null;
  }

  function mountBeforeScroll(el) {
    const scroll = document.querySelector(".sun-main .scroll-container");
    if (scroll) scroll.before(el); else document.body.append(el);
  }

  function sync(changedKey = null) {
    const eff = disposed ? { active:false, flags:{} } : getEffective(), f = eff.flags;
    can = !motion.matches; power = (eff.level || 85) / 100;

    if (!eff.active) {
      unmountInteractive(); cyberMeshCtrl.unmount(); themeTrailCtrl.unmount();
      scanEl?.remove(); scanEl = null; sakuraEl?.remove(); sakuraEl = null;
      oledDimEl?.remove(); oledDimEl = null; auroraEl?.remove(); auroraEl = null;
      styleEl?.remove(); styleEl = null;
      for (const c of [
        "ts-glass", "ts-lens", "ts-zeroblur", "ts-hover-lift", "ts-text-crisp", "ts-search-glass",
        "gx-search", "gx-breathe", "gx-ripple", "gx-pick", "gx-magnet", "gx-orbit", "gx-reflect", "gx-dust",
        "ts-cyber-border", "ts-cyber-hud", "ts-cyber-glow", "ts-cyber-pulse",
        "ts-sakura-glass", "ts-sakura-search",
        "ts-oled-card", "ts-oled-border", "ts-oled-hover", "ts-oled-search",
        "ts-aurora-glass", "ts-aurora-search",
      ]) root.classList.remove(c);
      return;
    }

    ensureStyle();
    if (f.glass && f.lensEdge && !f.zeroBlur) ensureLens();

    const [cyA, cyB] = CYBER_PALETTES[eff.cyberTone] || CYBER_PALETTES["赛博青粉"];
    root.style.setProperty("--ts-cy-a", cyA); root.style.setProperty("--ts-cy-b", cyB);
    const [skA, skB, skC] = SAKURA_PALETTES[eff.sakuraTone] || SAKURA_PALETTES["浅樱"];
    root.style.setProperty("--ts-sk-a", skA); root.style.setProperty("--ts-sk-b", skB); root.style.setProperty("--ts-sk-c", skC);
    const [olA, olB] = OLED_PALETTES[eff.oledTone] || OLED_PALETTES["纯白"];
    root.style.setProperty("--ts-ol-a", olA); root.style.setProperty("--ts-ol-b", olB);
    const [auA, auB, auC] = AURORA_PALETTES[eff.auroraTone] || AURORA_PALETTES["北极绿紫"];
    root.style.setProperty("--ts-au-a", auA); root.style.setProperty("--ts-au-b", auB); root.style.setProperty("--ts-au-c", auC);

    root.classList.toggle("ts-glass", !!f.glass);
    root.classList.toggle("ts-lens", !!f.lensEdge);
    root.classList.toggle("ts-zeroblur", !!f.zeroBlur);
    root.classList.toggle("ts-hover-lift", !!f.hoverLift);
    root.classList.toggle("ts-text-crisp", !!f.textCrisp);
    root.classList.toggle("ts-search-glass", !!f.searchGlass);
    root.classList.toggle("gx-search", !!f.search);
    root.classList.toggle("gx-breathe", !!f.breathe && can);
    root.classList.toggle("gx-ripple", !!f.ripple && can);
    root.classList.toggle("gx-pick", !!f.pick);
    root.classList.toggle("gx-magnet", !!f.magnet && can);
    root.classList.toggle("gx-orbit", !!f.orbit && can);
    root.classList.toggle("gx-reflect", !!f.reflect && can);
    root.classList.remove("ts-cyber-hud");
    root.classList.toggle("ts-cyber-border", !!f.neonBorder);
    root.classList.toggle("ts-cyber-glow", !!f.cyberGlow);
    root.classList.toggle("ts-cyber-pulse", !!f.pulseHover);
    root.classList.toggle("ts-sakura-glass", !!f.sakuraGlass);
    root.classList.toggle("ts-sakura-search", !!f.sakuraSearch);
    root.classList.toggle("ts-oled-card", !!f.oledCard);
    root.classList.toggle("ts-oled-border", !!f.thinBorder);
    root.classList.toggle("ts-oled-hover", !!f.oledHoverGlow);
    root.classList.toggle("ts-oled-search", !!f.oledSearch);
    root.classList.toggle("ts-aurora-glass", !!f.auroraGlass);
    root.classList.toggle("ts-aurora-search", !!f.auroraSearch);

    // Cyber Mesh
    if (f.cyberMesh && can) { if (!cyberMeshCtrl.isMounted()) cyberMeshCtrl.mount(); }
    else cyberMeshCtrl.unmount();

    // Theme Trails (Cyber / Sakura / Aurora)
    if ((f.cyberTrail || f.sakuraTrail || f.auroraTrail) && can) themeTrailCtrl.mount();
    else themeTrailCtrl.unmount();

    // Scanline
    if (f.scanline && !scanEl) { scanEl = document.createElement("div"); scanEl.id = "ts-cyber-scan"; scanEl.setAttribute("aria-hidden", "true"); document.body.append(scanEl); }
    else if (!f.scanline && scanEl) { scanEl.remove(); scanEl = null; }

    // OLED Dim Layer (above wallpaper, below cards!)
    if (f.oledDimBg) {
      if (!oledDimEl) { oledDimEl = document.createElement("div"); oledDimEl.id = "ts-oled-dim"; oledDimEl.setAttribute("aria-hidden", "true"); }
      if (!oledDimEl.isConnected) mountBeforeScroll(oledDimEl);
    } else if (oledDimEl) { oledDimEl.remove(); oledDimEl = null; }

    // Aurora Curtain (above wallpaper, below cards!)
    if (f.auroraCurtain && can) {
      if (!auroraEl) { auroraEl = document.createElement("div"); auroraEl.id = "ts-aurora-layer"; auroraEl.setAttribute("aria-hidden", "true"); }
      if (!auroraEl.isConnected) mountBeforeScroll(auroraEl);
    } else if (auroraEl) { auroraEl.remove(); auroraEl = null; }

    // Sakura Petals
    if (f.petals && can && !sakuraEl) {
      sakuraEl = document.createElement("div"); sakuraEl.id = "ts-sakura-layer"; sakuraEl.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 24; i++) {
        const p = document.createElement("i"), sz = rand(7, 14);
        p.style.cssText = `left:${rand(-5, 102)}%;width:${sz}px;height:${(sz * 0.72).toFixed(1)}px;--dx:${rand(-14, 18).toFixed(1)}vw;animation-duration:${rand(8, 16).toFixed(1)}s;animation-delay:-${rand(0, 16).toFixed(1)}s;`;
        sakuraEl.append(p);
      }
      document.body.append(sakuraEl);
    } else if ((!f.petals || !can) && sakuraEl) { sakuraEl.remove(); sakuraEl = null; }

    const needsInteractive = f.cursor || f.trail || f.burst || f.meteor || f.flies || f.pick || f.magnet || f.orbit || f.reflect || f.gravity || f.ribbon || f.wallTone || f.bounce || f.intro || f.ripple || f.search || f.breathe;
    if (needsInteractive) {
      mountInteractive();
      colors = GALAXY_PALETTES[eff.galaxyTone] || GALAXY_PALETTES["星河"];
      ["a", "b", "c", "i"].forEach((k, i) => root.style.setProperty("--gx-" + k, colors[i] ?? power));
      paletteUpdate(); readWall(); watchWall();
      if (f.pick && (!changedKey || changedKey === "pick")) document.querySelectorAll(".item-card-content .item-icon img").forEach(pigment);
      if (!changedKey || changedKey === "trail" || changedKey === "burst") resetParticles();
      if (!changedKey || changedKey === "meteor" || changedKey === "flies" || changedKey === "level") background();
      if (!can || !f.cursor) stopDust();
      if (changedKey === "intro" && f.intro) intro();
      clearLights();
    } else {
      unmountInteractive();
    }
  }

  return { sync, dispose() { disposed = true; sync(); lensSvg?.remove(); } };
}

/* 同一微应用的窗口和小部件共享状态。最后一个实例退出时释放引擎。 */
let session = null;
let writes = Promise.resolve();
function createSession(role) {
  const views = new Set();
  let owner, engine, state, generation = 0;
  function attach(next) {
    owner = next;
    const token = ++generation;
    if (!owner) return;
    if (state) return start();
    if (role === 0) {
      state = loadState(owner.spCtx.widgetInfo?.config?.guestTheme);
      return start();
    }
    const api = owner.spCtx.api;
    writes.then(() => token === generation ? api.localCache.user.get(STORAGE_KEY) : null)
      .catch(() => { console.warn("星河主题工坊：读取偏好失败，使用默认设置。"); return null; })
      .then(raw => {
        if (token !== generation) return;
        state = loadState(raw);
        start();
      });
  }
  function start() {
    engine = createUnifiedEngine(() => compileEffective(state), owner.spCtx.api);
    engine.sync();
    for (const view of views) view.showStudio();
  }
  function mutate(view, fn, changedKey = null) {
    if (!state || !owner || !views.has(view) || !view.canEdit || view.spCtx.role !== role) return;
    fn(state);
    const snapshot = JSON.parse(JSON.stringify(state));
    const api = view.spCtx.api;
    writes = writes.then(() => {
      if (view.spCtx?.role === role && view.spCtx.api === api && (!session || session.role === role))
        return api.localCache.user.set(STORAGE_KEY, snapshot, 0);
    })
      .catch(() => console.warn("星河主题工坊：偏好保存失败。"));
    engine.sync(changedKey);
    for (const view of views) view.render();
  }
  return {
    get state() { return state; },
    mutate,
    role,
    toggleTheme(view, id) { mutate(view, s => { s.activeTheme = s.activeTheme === id ? null : id; }); },
    retire() {
      views.forEach(view => {
        view.studio = null;
        view.shadowRoot.replaceChildren();
      });
      views.clear();
      engine?.dispose();
      attach(null);
      session = null;
    },
    join(view) {
      views.add(view);
      if (!owner) attach(view);
      else if (state) view.showStudio();
    },
    leave(view) {
      views.delete(view);
      if (owner !== view) return;
      engine?.dispose();
      engine = null;
      attach(views.values().next().value);
      if (!views.size && session === this) session = null;
    }
  };
}

class StudioElement extends HTMLElement {
  get canEdit() { return [1, 2].includes(this.spCtx?.role); }
  displaySettings() {
    const mode = this.studio.state.widget.displayMode;
    return `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 14px">
      <label>首页卡片 <select id="display-mode">
      ${[["full","完整"],["minimal","极简"],["silent","静默"]].map(([id,label]) =>
        `<option value="${id}" ${mode === id ? "selected" : ""}>${label}</option>`).join("")}
      </select></label>
      <span style="font-size:12px;color:#bfcee6">访客始终隐藏控件 · 静默仍占位，可从后台快捷启动恢复</span>
    </div>`;
  }
  bindDisplay() {
    this.shadowRoot.querySelector("#display-mode").onchange = e => {
      this.studio?.mutate(this, s => { s.widget.displayMode = e.target.value; });
    };
  }
  get spCtx() { return this._ctx; }
  set spCtx(value) {
    const previous = this._ctx?.api;
    if (this.studio && (previous !== value?.api || this.studio.role !== value?.role ||
        (value?.role === 0 && value.widgetInfo !== this._ctx.widgetInfo))) {
      this.onDisconnected();
      this.shadowRoot.replaceChildren();
    }
    this._ctx = value;
    if (this.isConnected) this.connectStudio();
  }
  updateContext(patch) {
    if (!patch) return;
    const fields = Object.entries(patch).filter(([, v]) => v !== undefined);
    this.spCtx = { ...this.spCtx, ...Object.fromEntries(fields) };
  }
  connectedCallback() { this.connectStudio(); }
  connectStudio() {
    if (this.studio) {
      if (this.studio.state) this.render();
      return;
    }
    const { api, role } = this.spCtx || {};
    if (!this.canEdit && (!(this instanceof StudioWidgetElement) || role !== 0)) {
      this.shadowRoot.textContent = this instanceof StudioWidgetElement ? "" : "请登录后管理主题";
      return;
    }
    if (!api?.timer || (this.canEdit && !api.localCache?.user)) {
      this.shadowRoot.textContent = "等待 Sun-Panel 提供缓存和定时器接口…";
      return;
    }
    if (session && session.role !== role) session.retire();
    this.studio = session ??= createSession(role);
    this.studio.join(this);
  }
  showStudio() {
    if (this instanceof StudioPageElement) this.selected = this.studio.state.activeTheme || "galaxy";
    this.render();
  }
  disconnectedCallback() { this.onDisconnected(); }
  onDisconnected() {
    this.studio?.leave(this);
    this.studio = null;
  }
}


/* ==================== Studio Control Center UI ==================== */
const PAGE_CSS = `
:host{display:block;width:100%;height:100%;color:#f3f5ff;font:13.5px/1.5 system-ui,-apple-system,sans-serif;box-sizing:border-box;overflow:auto;color-scheme:dark;}
*{box-sizing:border-box;}
.wrap{padding:16px 20px 26px;max-width:900px;margin:0 auto;}
.top{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;flex-wrap:wrap;}
.title{font-size:19px;font-weight:700;display:flex;align-items:center;gap:8px;background:linear-gradient(90deg,#86f7ff,#b5a0ff,#ffb4e2);-webkit-background-clip:text;color:transparent;}
.subinfo{font-size:12px;color:#9da8cc;margin-left:8px;font-weight:400;-webkit-text-fill-color:#9da8cc;}
.btn{border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#eef2ff;border-radius:10px;padding:5px 12px;font-size:12.5px;cursor:pointer;transition:background .15s;}
.btn:hover{background:rgba(255,255,255,.14);}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;margin-bottom:16px;}
.tcard{position:relative;border-radius:14px;padding:12px 13px;cursor:pointer;border:1px solid rgba(255,255,255,.11);background:rgba(255,255,255,.04);transition:border-color .18s,background .18s;}
.tcard:hover{background:rgba(255,255,255,.07);}
.tcard.sel{border-color:#86f7ff;background:rgba(134,247,255,.08);box-shadow:0 0 18px rgba(134,247,255,.12);}
.tcard.active-card{border-color:rgba(134,247,255,.65);}
.tcard-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:5px;gap:8px;}
.tname{font-weight:700;font-size:14.5px;display:flex;align-items:center;gap:6px;}
.tdesc{font-size:11.5px;color:#b4bddb;line-height:1.4;}
.badge{display:inline-block;margin-top:7px;font-size:11px;padding:1.5px 8px;border-radius:99px;background:rgba(255,255,255,.08);color:#c4cbe6;}
.badge.on{background:rgba(134,247,255,.2);color:#86f7ff;font-weight:600;}
.sw{position:relative;width:38px;height:21px;border-radius:99px;background:rgba(255,255,255,.16);border:none;cursor:pointer;transition:background .2s;flex-shrink:0;}
.sw::after{content:"";position:absolute;top:2.5px;left:2.5px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s;}
.sw.on{background:linear-gradient(90deg,#6ce8ff,#a78bfa);}
.sw.on::after{transform:translateX(17px);}
.panel{border-radius:16px;border:1px solid rgba(255,255,255,.12);background:rgba(18,21,42,.74);padding:15px 18px;}
.panel-head{display:flex;align-items:center;justify-content:space-between;padding-bottom:11px;margin-bottom:12px;border-bottom:1px solid rgba(255,255,255,.1);gap:10px;flex-wrap:wrap;}
.panel-title{font-size:15.5px;font-weight:700;display:flex;align-items:center;gap:8px;}
.group{margin-bottom:14px;}
.gtitle{font-size:12px;font-weight:700;color:#86f7ff;margin-bottom:7px;letter-spacing:.4px;}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 14px;}
@media(max-width:560px){.grid{grid-template-columns:1fr;}}
.row{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:9px;background:rgba(255,255,255,.04);font-size:12.5px;gap:8px;}
.row select,.row input[type=range]{accent-color:#86f7ff;}
.row select{background:#232645;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:7px;padding:3px 8px;font-size:12px;}
.tip{margin-top:12px;font-size:12px;color:#98a2c7;line-height:1.5;}
`;

class StudioPageElement extends StudioElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this.selected = null; this._unsub = null; }

  render() {
    const st = this.studio.state, sel = this.selected || "galaxy";
    const activeMeta = THEME_META.find((t) => t.id === st.activeTheme);
    const selMeta = THEME_META.find((t) => t.id === sel);
    const isOn = st.activeTheme === sel;

    const swRow = (themeId, key, label, val) => `<div class="row"><span>${label}</span><button class="sw ${val ? "on" : ""}" data-theme="${themeId}" data-key="${key}"></button></div>`;
    const selRow = (themeId, key, label, options, cur) => `<div class="row"><span>${label}</span><select data-select="${themeId}:${key}">${Object.keys(options).map((o) => `<option value="${o}"${cur === o ? " selected" : ""}>${o}</option>`).join("")}</select></div>`;

    const renderDetail = () => {
      const header = `<div class="panel-head"><div class="panel-title"><span>${selMeta.icon}</span><span>${selMeta.name} · 详细开关</span></div><div style="display:flex;align-items:center;gap:10px"><button class="btn" data-reset="${sel}">恢复默认</button><button class="sw ${isOn ? "on" : ""}" data-master="${sel}" title="启用/关闭${selMeta.name}"></button></div></div>`;
      if (sel === "galaxy") {
        const g = st.galaxy;
        return header + Object.entries(GALAXY_GROUPS).map(([gn, keys]) => `<div class="group"><div class="gtitle">${gn}</div><div class="grid">${keys.map((k) => swRow("galaxy", k, EFFECT_LABELS[k], g[k])).join("")}</div></div>`).join("") + `<div class="group"><div class="gtitle">配色与强度</div><div class="grid">${selRow("galaxy", "tone", "配色方案", GALAXY_PALETTES, g.tone)}<div class="row"><span>特效强度 (${g.level}%)</span><input type="range" min="10" max="100" step="5" value="${g.level}" data-range="galaxy:level"></div></div></div>`;
      }
      if (sel === "ios") return header + `<div class="grid">${PRESET_KEYS.ios.map((k) => swRow("ios", k, IOS_KEY_LABELS[k], st.ios[k])).join("")}</div>`;
      if (sel === "cyber") return header + `<div class="grid">${PRESET_KEYS.cyber.map((k) => swRow("cyber", k, EFFECT_LABELS[k], st.cyber[k])).join("")}${selRow("cyber", "tone", "赛博配色", CYBER_PALETTES, st.cyber.tone)}</div>`;
      if (sel === "sakura") return header + `<div class="grid">${PRESET_KEYS.sakura.map((k) => swRow("sakura", k, EFFECT_LABELS[k], st.sakura[k])).join("")}${selRow("sakura", "tone", "樱花配色", SAKURA_PALETTES, st.sakura.tone)}</div>`;
      if (sel === "oled") return header + `<div class="grid">${PRESET_KEYS.oled.map((k) => swRow("oled", k, EFFECT_LABELS[k], st.oled[k])).join("")}${selRow("oled", "tone", "点缀色", OLED_PALETTES, st.oled.tone)}</div>`;
      if (sel === "aurora") return header + `<div class="grid">${PRESET_KEYS.aurora.map((k) => swRow("aurora", k, EFFECT_LABELS[k], st.aurora[k])).join("")}${selRow("aurora", "tone", "极光配色", AURORA_PALETTES, st.aurora.tone)}</div>`;
      const c = st.custom;
      return header + Object.entries(CUSTOM_GROUPS).map(([gn, keys]) => `<div class="group"><div class="gtitle">${gn}</div><div class="grid">${keys.map((k) => swRow("custom", k, EFFECT_LABELS[k], c[k])).join("")}</div></div>`).join("") + `<div class="group"><div class="gtitle">全局配色与强度</div><div class="grid">${selRow("custom", "galaxyTone", "星河/粒子配色", GALAXY_PALETTES, c.galaxyTone)}${selRow("custom", "cyberTone", "赛博霓虹配色", CYBER_PALETTES, c.cyberTone)}${selRow("custom", "sakuraTone", "樱花配色", SAKURA_PALETTES, c.sakuraTone)}${selRow("custom", "oledTone", "OLED 点缀色", OLED_PALETTES, c.oledTone)}${selRow("custom", "auroraTone", "极光配色", AURORA_PALETTES, c.auroraTone)}<div class="row"><span>特效强度 (${c.level}%)</span><input type="range" min="10" max="100" step="5" value="${c.level}" data-range="custom:level"></div></div></div>`;
    };

    this.shadowRoot.innerHTML = `<style>${PAGE_CSS}</style>
      <div class="wrap">
        <div class="top">
          <div class="title">✦ 星河主题工坊 <span class="subinfo">单选互斥 · 当前：${activeMeta ? activeMeta.icon + " " + activeMeta.name : "已全部关闭"}</span></div>
          <button class="btn" id="all-off">全部关闭</button>
        </div>
        ${this.displaySettings()}
        <div class="cards">
          ${THEME_META.map((t) => {
            const on = st.activeTheme === t.id;
            return `<div class="tcard ${sel === t.id ? "sel" : ""} ${on ? "active-card" : ""}" data-select-card="${t.id}">
              <div class="tcard-head"><div class="tname"><span>${t.icon}</span><span>${t.name}</span></div><button class="sw ${on ? "on" : ""}" data-master="${t.id}" title="开启/关闭${t.name}"></button></div>
              <div class="tdesc">${t.desc}</div>
              <span class="badge ${on ? "on" : ""}">${on ? "当前启用" : "未启用"}</span>
            </div>`;
          }).join("")}
        </div>
        <div class="panel">${renderDetail()}</div>
        <div class="tip">说明：同时仅启用一套主题；如需跨主题自由混搭，请启用「🧩 自定义套装」。注：「壁纸自动取色」仅对 Sun-Panel 本地上传/图库壁纸生效（必应等外链壁纸受浏览器跨域策略限制无法读取像素）。</div>
      </div>`;

    this.bindDisplay();
    this.shadowRoot.querySelector("#all-off")?.addEventListener("click", () => this.studio?.mutate(this, (s) => { s.activeTheme = null; }));
    this.shadowRoot.querySelectorAll("[data-select-card]").forEach((el) => el.addEventListener("click", (e) => { if (!e.target.closest("[data-master]")) { this.selected = el.dataset.selectCard; this.render(); } }));
    this.shadowRoot.querySelectorAll("[data-master]").forEach((btn) => btn.addEventListener("click", (e) => { e.stopPropagation(); this.selected = btn.dataset.master; this.studio?.toggleTheme(this, btn.dataset.master); }));
    this.shadowRoot.querySelectorAll("[data-theme]").forEach((btn) => btn.addEventListener("click", () => { const { theme, key } = btn.dataset; this.studio?.mutate(this, (s) => { s[theme][key] = !s[theme][key]; }, key); }));
    this.shadowRoot.querySelectorAll("[data-reset]").forEach((btn) => btn.addEventListener("click", () => { const t = btn.dataset.reset; this.studio?.mutate(this, (s) => { s[t] = { ...defaultState()[t] }; }); }));
    this.shadowRoot.querySelectorAll("[data-select]").forEach((selEl) => selEl.addEventListener("change", () => { const [t, k] = selEl.dataset.select.split(":"); this.studio?.mutate(this, (s) => { s[t][k] = selEl.value; }, k); }));
    this.shadowRoot.querySelectorAll("[data-range]").forEach((rng) => rng.addEventListener("input", () => { const [t, k] = rng.dataset.range.split(":"); this.studio?.mutate(this, (s) => { s[t][k] = rng.valueAsNumber; }, k); }));
  }
}

/* ==================== Dedicated Right-Click Widget Config Component ==================== */
const CONFIG_CSS = `
:host{display:block;width:100%;height:100%;color:#f3f5ff;font:13.5px/1.5 system-ui,-apple-system,sans-serif;box-sizing:border-box;overflow:auto;color-scheme:dark;}
*{box-sizing:border-box;}
.wrap{padding:16px 18px 22px;}
.head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.title{font-size:17px;font-weight:700;background:linear-gradient(90deg,#86f7ff,#b5a0ff);-webkit-background-clip:text;color:transparent;}
.card{border-radius:14px;border:1px solid rgba(255,255,255,.12);background:rgba(18,21,42,.74);padding:14px 16px;margin-bottom:12px;}
.sec{font-size:12px;font-weight:700;color:#86f7ff;margin-bottom:10px;letter-spacing:.4px;}
.row{display:flex;align-items:center;justify-content:space-between;padding:7px 10px;border-radius:9px;background:rgba(255,255,255,.04);margin-bottom:7px;gap:10px;font-size:13px;}
.row:last-child{margin-bottom:0;}
input[type=text],select{background:#232645;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px 9px;font-size:12.5px;outline:none;}
input[type=text]{width:170px;}
.sw{position:relative;width:38px;height:21px;border-radius:99px;background:rgba(255,255,255,.16);border:none;cursor:pointer;transition:background .2s;flex-shrink:0;}
.sw::after{content:"";position:absolute;top:2.5px;left:2.5px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s;}
.sw.on{background:linear-gradient(90deg,#6ce8ff,#a78bfa);}
.sw.on::after{transform:translateX(17px);}
.chips{display:flex;flex-wrap:wrap;gap:7px;}
.chip{padding:5px 10px;border-radius:99px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#cfd6f0;font-size:12px;cursor:pointer;transition:all .15s;}
.chip.on{border-color:#86f7ff;background:rgba(134,247,255,.2);color:#fff;font-weight:600;}
.foot{display:flex;gap:10px;margin-top:14px;}
.btn{flex:1;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.07);color:#eef2ff;border-radius:10px;padding:8px 12px;font-size:13px;cursor:pointer;}
.btn.primary{border-color:rgba(134,247,255,.5);background:linear-gradient(90deg,rgba(108,232,255,.24),rgba(167,139,250,.24));color:#fff;font-weight:600;}
.btn:hover{filter:brightness(1.12);}
`;

class StudioConfigElement extends StudioElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this._unsub = null; }

  render() {
    const w = this.studio.state.widget;
    const vis = new Set(w.visibleThemes || []);
    this.shadowRoot.innerHTML = `<style>${CONFIG_CSS}</style>
      <div class="wrap">
        <div class="head"><div class="title">⚙ 小部件卡片配置</div></div>
        <div class="card">
          ${this.displaySettings()}
          ${this.spCtx.role === 2 && this.spCtx.widgetInfo?.widgetId && this.spCtx.api.widget?.save ?
            '<div class="row"><span>访客主题 · 仅同步当前方案和特效</span><button class="btn" id="publish">发布给访客</button></div>' : ""}
          <div class="sec">外观与交互 · 完整模式</div>
          <div class="row"><span>卡片标题</span><input type="text" id="w-title" value="${(w.title || "星河主题工坊").replace(/"/g, "&quot;")}" maxlength="16"></div>
          <div class="row"><span>显示快捷主题切换按钮</span><button class="sw ${w.showPills ? "on" : ""}" id="w-pills"></button></div>
          <div class="row"><span>显示右上角「配置」按钮</span><button class="sw ${w.showConfigBtn ? "on" : ""}" id="w-cfgbtn"></button></div>
          <div class="row"><span>点击卡片空白区行为</span>
            <select id="w-click">
              <option value="openStudio"${w.clickAction === "openStudio" ? " selected" : ""}>打开完整主题工坊</option>
              <option value="toggleActive"${w.clickAction === "toggleActive" ? " selected" : ""}>一键开关当前主题</option>
            </select>
          </div>
        </div>
        <div class="card">
          <div class="sec">卡片上显示的快捷主题按钮（点击增减）</div>
          <div class="chips">
            ${THEME_META.map((t) => `<button class="chip ${vis.has(t.id) ? "on" : ""}" data-vis="${t.id}">${t.icon} ${t.name}</button>`).join("")}
          </div>
        </div>
        <div class="foot">
          <button class="btn" id="w-reset">恢复默认</button>
          <button class="btn primary" id="w-open">打开完整主题工坊</button>
        </div>
      </div>`;

    this.bindDisplay();
    this.shadowRoot.querySelector("#publish")?.addEventListener("click", async e => {
      if (this.spCtx.role !== 2 || !this.studio) return;
      const { api, widgetInfo } = this.spCtx;
      const { activeTheme } = this.studio.state;
      const guestTheme = { activeTheme };
      if (activeTheme) guestTheme[activeTheme] = { ...this.studio.state[activeTheme] };
      const button = e.currentTarget;
      button.disabled = true;
      try {
        await api.widget.save({ ...widgetInfo, config: { ...widgetInfo.config, guestTheme } });
        button.textContent = "已发布，访客刷新生效";
      } catch {
        button.textContent = "发布失败，点击重试";
      } finally { button.disabled = false; }
    });
    this.shadowRoot.querySelector("#w-title")?.addEventListener("change", (e) => {
      const v = e.target.value.trim() || "星河主题工坊";
      this.studio?.mutate(this, (s) => { s.widget.title = v; });
    });
    this.shadowRoot.querySelector("#w-pills")?.addEventListener("click", () => {
      this.studio?.mutate(this, (s) => { s.widget.showPills = !s.widget.showPills; });
    });
    this.shadowRoot.querySelector("#w-cfgbtn")?.addEventListener("click", () => {
      this.studio?.mutate(this, (s) => { s.widget.showConfigBtn = !s.widget.showConfigBtn; });
    });
    this.shadowRoot.querySelector("#w-click")?.addEventListener("change", (e) => {
      this.studio?.mutate(this, (s) => { s.widget.clickAction = e.target.value; });
    });
    this.shadowRoot.querySelectorAll("[data-vis]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.vis;
        this.studio?.mutate(this, (s) => {
          const arr = s.widget.visibleThemes || [];
          if (arr.includes(id)) s.widget.visibleThemes = arr.filter((x) => x !== id);
          else s.widget.visibleThemes = THEME_META.map((t) => t.id).filter((x) => x === id || arr.includes(x));
        });
      });
    });
    this.shadowRoot.querySelector("#w-reset")?.addEventListener("click", () => {
      this.studio?.mutate(this, (s) => { s.widget = { ...defaultState().widget }; });
    });
    this.shadowRoot.querySelector("#w-open")?.addEventListener("click", () => {
      if (this.canEdit) this.spCtx?.api?.window?.open?.({ componentName: "studio-main", title: "星河主题工坊" });
    });
  }
}

/* ==================== Studio Dashboard Widget Component ==================== */
const WIDGET_CSS = `
:host{display:block;width:100%;height:100%;color:#f3f5ff;font:12.5px/1.35 system-ui,-apple-system,sans-serif;user-select:none;box-sizing:border-box;}
*{box-sizing:border-box;}
.box{width:100%;height:100%;padding:10px 12px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;overflow:hidden;}
.hd{display:flex;align-items:center;justify-content:space-between;gap:6px;}
.ttl{font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.dot{width:8px;height:8px;border-radius:50%;background:#6b7280;flex-shrink:0;}
.dot.on{background:#86f7ff;box-shadow:0 0 8px #86f7ff;}
.gear{font-size:11px;padding:2px 8px;border-radius:99px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);color:#fff;cursor:pointer;flex-shrink:0;}
.pills{display:grid;grid-template-columns:repeat(auto-fit,minmax(60px,1fr));gap:4px;margin-top:6px;}
.pill{padding:4px 3px;border-radius:8px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#d7ddf5;font-size:11px;text-align:center;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.pill.on{border-color:#86f7ff;background:rgba(134,247,255,.22);color:#fff;font-weight:600;}
.sub{font-size:11px;color:rgba(255,255,255,.72);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
`;

class StudioWidgetElement extends StudioElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this._unsub = null; this._lastTheme = "galaxy"; }
  openStudio() { if (this.canEdit) this.spCtx?.api?.window?.open?.({ componentName: "studio-main", title: "星河主题工坊" }); }
  render() {
    const st = this.studio.state, w = st.widget || defaultState().widget;
    if (!this.canEdit || w.displayMode === "silent") {
      this.shadowRoot.replaceChildren();
      return;
    }
    if (st.activeTheme) this._lastTheme = st.activeTheme;
    const active = THEME_META.find((t) => t.id === st.activeTheme);
    if (w.displayMode === "minimal") {
      this.shadowRoot.innerHTML = `<style>button{width:100%;height:100%;border:0;background:none;color:white;font-weight:600;cursor:pointer;text-shadow:0 1px 5px #10172d}</style><button title="打开星河主题工坊">${active ? active.icon + " " + active.name : "主题已关闭"}</button>`;
      this.shadowRoot.querySelector("button").onclick = () => this.openStudio();
      return;
    }
    const size = this.spCtx?.gridSize || this.spCtx?.widgetInfo?.gridSize || "2x1", compact = size === "1x1";
    const visSet = new Set(w.visibleThemes || THEME_META.map((t) => t.id));
    const shownThemes = THEME_META.filter((t) => visSet.has(t.id));
    const cardTitle = compact ? "主题" : (w.title || "星河主题工坊").replace(/&/g, "&amp;").replace(/</g, "&lt;");

    this.shadowRoot.innerHTML = `<style>${WIDGET_CSS}</style>
      <div class="box" id="open-box">
        <div class="hd"><div class="ttl"><span class="dot ${active ? "on" : ""}"></span><span>${cardTitle}</span></div>${compact || !w.showConfigBtn ? "" : `<button class="gear" id="open-btn">配置</button>`}</div>
        ${compact
          ? `<div class="sub">${active ? active.icon + " " + active.short : "已关闭"}</div>`
          : `${w.showPills && shownThemes.length ? `<div class="pills">${shownThemes.map((t) => `<button class="pill ${st.activeTheme === t.id ? "on" : ""}" data-t="${t.id}">${t.icon}${t.short}</button>`).join("")}</div>` : ""}<div class="sub">当前：${active ? active.icon + " " + active.name : "全部关闭"}</div>`}
      </div>`;
    this.shadowRoot.querySelector("#open-btn")?.addEventListener("click", (e) => { e.stopPropagation(); this.openStudio(); });
    this.shadowRoot.querySelector("#open-box")?.addEventListener("click", (e) => {
      if (e.target.closest("[data-t]") || e.target.closest("#open-btn")) return;
      if (w.clickAction === "toggleActive") this.studio?.toggleTheme(this, st.activeTheme || this._lastTheme || "galaxy");
      else this.openStudio();
    });
    this.shadowRoot.querySelectorAll("[data-t]").forEach((btn) => btn.addEventListener("click", (e) => { e.stopPropagation(); this.studio?.toggleTheme(this, btn.dataset.t); }));
  }
}


const appConfig = {
  appJsonVersion: "1.1", author: "nixx", microAppId: "nixx-1", version: "1.4.0",
  entry: "main.js", icon: "icon.png", debug: false, apiVersion: "1.0.19", dev: false,
  appInfo: {
    appName: "星河主题工坊",
    description: "7 套主题与自定义特效，支持完整、极简、静默三种卡片模式。访客只读，管理员可发布访客主题。",
    networkDescription: "纯本地运行，无需网络权限",
  },
  locales: { "zh-CN": "zh-CN.json", "en-US": "en-US.json" },
  defaultLocale: "zh-CN", permissions: [], networkDomains: [], dataNodes: {},
};

const components = {
  pages: {
    "studio-main": { component: StudioPageElement, type: "main", width: 840, height: 680, resize: true, showFullscreenBtn: true, background: "linear-gradient(145deg, #0f1224 0%, #171a33 100%)", backgroundDark: "linear-gradient(145deg, #0f1224 0%, #171a33 100%)", headerTextColor: "#f4f6ff", headerTextColorDark: "#f4f6ff" },
    "studio-config": { component: StudioConfigElement, width: 520, height: 560, resize: true, showFullscreenBtn: false, background: "linear-gradient(145deg, #0f1224 0%, #171a33 100%)", backgroundDark: "linear-gradient(145deg, #0f1224 0%, #171a33 100%)", headerTextColor: "#f4f6ff", headerTextColorDark: "#f4f6ff" },
  },
  widgets: {
    "studio-widget": { component: StudioWidgetElement, configComponentName: "studio-config", size: ["1x1", "1x2", "2x1", "2x2"], background: "", widgetName: "星河主题工坊", widgetDescription: "多套美化方案单选切换引擎与快捷控制卡片（右键可定制卡片显示与快捷按钮）", sort: 10 },
  },
};

export default { appConfig, components };
