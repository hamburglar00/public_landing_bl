// GENERATED from landing-builder. Run scripts/build-classic-template7.mjs --write there.
// Contains only public rendering/tracking logic; no environment values are embedded.
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// components/public-landing/template7ClassicEntry.ts
var template7ClassicEntry_exports = {};
__export(template7ClassicEntry_exports, {
  PUBLIC_LANDING_FAVICON_LINK: () => PUBLIC_LANDING_FAVICON_LINK,
  TEMPLATE9_LEGAL_PAGES: () => TEMPLATE9_LEGAL_PAGES,
  renderClassicPublicLandingHtml: () => renderClassicPublicLandingHtml,
  renderClassicTemplate10InlineHtml: () => renderClassicTemplate10InlineHtml,
  renderClassicTemplate7Html: () => renderClassicTemplate7Html,
  renderClassicTemplate7InlineHtml: () => renderClassicTemplate7InlineHtml,
  renderTemplate9LegalHtml: () => renderTemplate9LegalHtml
});
module.exports = __toCommonJS(template7ClassicEntry_exports);

// lib/landing/entryFunnel.ts
var ENTRY_FUNNEL_GATEWAY_PATH = /^\/l\/(?:nexobet\/)?[A-Za-z0-9][A-Za-z0-9_-]{0,79}\/_api\/entry-funnel$/;
function entryFunnelProvenance(value) {
  if (value.engine !== void 0 && (typeof value.engine !== "string" || !["classic", "constructor", "nexobet", "gateway"].includes(value.engine)) || value.release !== void 0 && (typeof value.release !== "string" || !/^[0-9a-f]{7,40}$/.test(value.release)) || value.environment !== void 0 && (typeof value.environment !== "string" || !["production", "preview", "development", "unknown"].includes(value.environment)) || value.source !== void 0 && (typeof value.source !== "string" || !["synthetic", "unknown"].includes(value.source)) || value.entry_strategy !== void 0 && (typeof value.entry_strategy !== "string" || !["sequential", "combined_login"].includes(value.entry_strategy))) return null;
  return {
    ...value.engine !== void 0 ? { engine: value.engine } : {},
    ...value.release !== void 0 ? { release: value.release } : {},
    ...value.environment !== void 0 ? { environment: value.environment } : {},
    ...value.source !== void 0 ? { source: value.source } : {},
    ...value.entry_strategy !== void 0 ? { entry_strategy: value.entry_strategy } : {}
  };
}

// lib/landing/entryExperiments.ts
function experimentHead(config) {
  const mask = config.entryExperimentMask;
  if (config.layout?.template !== 9 || !config.id || !/^[a-f0-9-]{36}$/i.test(config.id) || !Number.isInteger(mask) || !mask || mask < 1 || mask > 7) return "";
  return `<script>(function(){
    var key="t9:ab:v1:${config.id}", bucket, stores=["localStorage","sessionStorage"];
    for(var i=0;i<stores.length;i++){try{var saved=window[stores[i]].getItem(key);if(/^[0-7]$/.test(saved)){bucket=Number(saved);break}}catch(e){}}
    if(bucket===undefined){
      try{bucket=crypto.getRandomValues(new Uint8Array(1))[0]&7}catch(e){bucket=Math.floor(Math.random()*8)}
      for(var j=0;j<stores.length;j++){try{window[stores[j]].setItem(key,String(bucket))}catch(e){}}
    }
    var selected=bucket&${mask};window.__T9_ENTRY_COHORT__="v1-${mask}-"+selected;
    if(selected&1)document.documentElement.setAttribute("data-t9-simple","");
  })()</script><style>
    [data-t9-simple] .template9__phone-label,[data-t9-simple] #template9-whatsapp,[data-t9-simple] [data-template7-phone-warning]{display:none}
    @media(max-height:750px){[data-t9-simple] .template9__wrap{justify-content:flex-start;padding-top:8px}[data-t9-simple] .template9__logo{max-height:52px;object-fit:contain}[data-t9-simple] .template9__card{padding-block:12px}}
  </style>`;
}

// lib/landing/template7Images.ts
var OBJECT_PATH = "/storage/v1/object/public/landing-images/";
var RENDER_PATH = "/storage/v1/render/image/public/landing-images/";
function template7ImageUrl(raw, width, height) {
  try {
    const url = new URL(raw);
    if (!Number.isInteger(width) || width < 1 || width > 2500 || height !== void 0 && (!Number.isInteger(height) || height < 1 || height > 2500) || url.protocol !== "https:" || url.username || url.password || url.hash || !/^[a-z0-9-]+\.supabase\.co$/i.test(url.hostname) || !url.pathname.startsWith(OBJECT_PATH) && !url.pathname.startsWith(RENDER_PATH)) return raw;
    if ([...url.searchParams.keys()].some((key) => !["width", "height", "quality", "resize", "format"].includes(key))) return raw;
    url.pathname = url.pathname.replace(OBJECT_PATH, RENDER_PATH);
    url.search = "";
    url.searchParams.set("width", String(width));
    if (height) url.searchParams.set("height", String(height));
    url.searchParams.set("resize", "contain");
    url.searchParams.set("quality", height ? "75" : "65");
    return url.toString();
  } catch {
    return raw;
  }
}
function originalUrl(raw) {
  if (template7ImageUrl(raw, 1) === raw) return raw;
  const url = new URL(raw);
  url.pathname = url.pathname.replace(RENDER_PATH, OBJECT_PATH);
  url.search = "";
  return url.toString();
}
function template7Logo(raw) {
  const variants = [1, 2].map((scale) => template7ImageUrl(raw, 170 * scale, 138 * scale));
  return {
    src: variants[1],
    srcSet: variants[0] === raw ? "" : variants.map((url, index) => `${url} ${index + 1}x`).join(", "),
    variants: [...new Set(variants)]
  };
}
function template8Image(raw, background = false) {
  const widths = background ? [640, 1024, 1600] : [240, 480, 720];
  const variants = widths.map((width) => template7ImageUrl(raw, width));
  return {
    src: variants[background ? 0 : 1],
    srcSet: variants.every((url) => url === raw) ? "" : variants.map((url, index) => `${url} ${widths[index]}w`).join(", "),
    sizes: background ? "100vw" : "(max-width: 540px) calc((100vw - 42px) / 2), 240px"
  };
}
function optimizeTemplate7Images(config) {
  if (config.layout?.template === 8 && config.content?.template8) {
    const cover = config.content.template8;
    return { ...config, content: { ...config.content, template8: {
      ...cover,
      backgroundImageUrl: template8Image(cover.backgroundImageUrl || "", true).src,
      cards: (cover.cards || []).map((card) => ({ ...card, imageUrl: template8Image(card.imageUrl).src }))
    } } };
  }
  if (config.layout?.template === 9) return config;
  const logo = template7Logo(config.content?.logoUrl || "");
  const images = config.background?.images || [];
  return {
    ...config,
    ...config.content ? { content: {
      ...config.content,
      logoUrl: logo.src,
      logoSrcSet: logo.srcSet,
      logoOriginalUrl: originalUrl(config.content.logoUrl || ""),
      ...Object.fromEntries([4, 5].flatMap((template) => {
        const key = `template${template}`, section = config.content?.[key];
        return section ? [[key, {
          ...section,
          profileImageUrl: template7ImageUrl(section.profileImageUrl || "", 192, 192),
          backgroundImageUrl: template7ImageUrl(section.backgroundImageUrl || "", 1024)
        }]] : [];
      })),
      ...config.content.template6 ? { template6: {
        ...config.content.template6,
        backgroundImageUrl: template8Image(config.content.template6.backgroundImageUrl || "", true).src,
        cards: (config.content.template6.cards || []).map((card) => ({ ...card, imageUrl: template8Image(card.imageUrl).src }))
      } } : {}
    } } : {},
    ...config.background ? { background: {
      ...config.background,
      images: images.map((url) => template7ImageUrl(url, 640)),
      imagesOriginal: images.map(originalUrl),
      imagesResponsive: images.map((url, index) => template7ImageUrl(url, 640) === url && config.background?.imagesResponsive?.[index] ? config.background.imagesResponsive[index] : {
        mobile: template7ImageUrl(url, 640),
        tablet: template7ImageUrl(url, 1024),
        desktop: template7ImageUrl(url, 1600)
      })
    } } : {}
  };
}

// lib/multi-skin-origins.ts
var MULTI_SKIN_SUBDOMAINS = {
  ganamos_plus: "ganamosplus",
  jugamos: "jugamos",
  casino_zeus: "casinozeus",
  bet30: "bet30",
  gana_en_casa: "ganaencasa",
  celu_apuestas: "celuapuestas",
  casino_zeta: "casinozeta",
  oro_puro: "oropuro",
  fortu_bet: "fortubet",
  gran_poseidon: "granposeidon",
  kona_bet: "konabet",
  mega_faraon: "megafaraon",
  camel_bet: "camelbet",
  rhino_play: "rhinoplay"
};
function multiSkinBaseDomain(value) {
  if (!value?.trim()) return null;
  const domain = value.trim().toLowerCase();
  if (domain.length > 230 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(domain))
    throw new Error("MULTI_SKIN_GATEWAY_BASE_DOMAIN debe ser un dominio sin protocolo ni ruta.");
  return domain;
}
function multiSkinGatewayOrigin(skin, domain) {
  const base = multiSkinBaseDomain(domain);
  return base && typeof skin === "string" && Object.hasOwn(MULTI_SKIN_SUBDOMAINS, skin) ? `https://${MULTI_SKIN_SUBDOMAINS[skin]}.${base}` : null;
}

// lib/reyDeAses/gatewayOrigins.ts
function gatewayOriginFor(provider, skinCode, env = process.env) {
  if (provider === "multi_skin") {
    const origin = multiSkinGatewayOrigin(skinCode, env.MULTI_SKIN_GATEWAY_BASE_DOMAIN);
    if (origin) return origin;
    return skinCode === "ganamos_plus" && env.GANAMOS_PLUS_GATEWAY_ORIGIN ? env.GANAMOS_PLUS_GATEWAY_ORIGIN : env.MULTI_SKIN_GATEWAY_ORIGIN;
  }
  if (provider === "ases_del_norte") return env.ASES_DEL_NORTE_GATEWAY_ORIGIN;
  if (provider === "ganamos_net") return env.GANAMOS_NET_GATEWAY_ORIGIN;
  return env.REY_GATEWAY_ORIGIN;
}

// lib/gateway-entry-transition.ts
var brands = {
  rey_de_ases: { name: "Rey de Ases", logo: "/rey-de-ases-logo-transparent.optimized.avif", background: "#080808", glow: "#c49a3255", primary: "#c49a32", accent: "#efd27b", accentText: "#171105" },
  ases_del_norte: { name: "Ases del Norte", logo: "/ases-del-norte-transition-logo.optimized.webp", background: "#101114", glow: "#ffffff12", primary: "#888888", accent: "#ffffff", accentText: "#ffffff", buttonFill: "#555555" },
  ganamos_net: { name: "Ganamos NET", logo: "/ganamos-net-transition-logo.webp", background: "#0d0618", glow: "#7c34e855", primary: "#7c34e8", accent: "#b02cf0", accentText: "#ffffff" },
  multi_skin: { name: "Ganamos+", logo: "/ganamos-plus-logo-transparent.optimized.avif", background: "#0d0618", glow: "#7c34e855", primary: "#7c34e8", accent: "#b02cf0", accentText: "#ffffff" }
};
var ENTRY_FONT = 'system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif';
var ENTRY_TITLE_STYLE = `font:700 clamp(17px,4.8vw,24px)/1.2 ${ENTRY_FONT};letter-spacing:-.02em;color:#fff;text-transform:none`;
var ENTRY_DETAIL_STYLE = `font:400 clamp(12px,3.1vw,15px)/1.45 ${ENTRY_FONT};color:#ddd;letter-spacing:-.01em`;
var ENTRY_LOGO_HALO_CSS = `
.entry-logo-halo{position:relative;isolation:isolate}
.entry-logo-halo::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse 50% 50% at center,var(--entry-glow,transparent),transparent)}
.entry-logo-halo img,#gateway-entry-transition .entry-logo-halo img{filter:none;background:transparent;border:0;box-shadow:none}
`;
function resolveGatewayEntryBrand(provider, override) {
  const base = brands[provider];
  if (!base) return null;
  const skin = provider === "multi_skin" && override?.logo === base.logo ? void 0 : override;
  const buttonFill = "buttonFill" in base ? base.buttonFill : skin?.accent ?? base.accent;
  return { ...base, ...skin, buttonFill, muted: "#ddd" };
}
var ENTRY_PROGRESS_CSS = `
.entry-progress{display:block;width:min(100%,300px);margin:26px auto 0;text-align:left}
.entry-progress[hidden]{display:none!important}
.entry-progress-track{display:block;height:9px;overflow:hidden;border-radius:999px;background:var(--entry-track,#f6c84b26)}
.entry-progress-fill{display:block;height:100%;width:100%;transform-origin:left;border-radius:inherit;background:linear-gradient(90deg,var(--entry-primary,#c49a32),var(--entry-accent,#efd27b));transform:scaleX(.9)}
.entry-progress[data-start="initial"]:not([data-phase="complete"]) .entry-progress-fill{animation:entry-progress-wait 9s linear both}
.entry-progress[data-start="continuation"][data-phase="connecting"] .entry-progress-fill{animation:entry-progress-connect 16s linear both}
.entry-progress[data-phase="complete"] .entry-progress-fill{animation:none;transform:scaleX(1)}
.entry-progress[data-paused="true"] .entry-progress-fill{animation-play-state:paused}
@keyframes entry-progress-wait{0%{transform:scaleX(.06)}11.11%{transform:scaleX(.35)}22.22%{transform:scaleX(.6)}44.44%{transform:scaleX(.8)}100%{transform:scaleX(.92)}}
@keyframes entry-progress-connect{0%{transform:scaleX(.9)}20%{transform:scaleX(.94)}45%{transform:scaleX(.96)}75%{transform:scaleX(.975)}100%{transform:scaleX(.98)}}
@media(prefers-reduced-motion:reduce){.entry-progress .entry-progress-fill{animation:none!important}}
`;
function renderEntryProgress(phase, initial = phase === "creating") {
  return `<div class="entry-progress" data-entry-progress${phase === "creating" ? "" : " hidden"} data-start="${initial ? "initial" : "continuation"}" data-phase="${phase}" role="progressbar" aria-label="Creando tu cuenta"><span class="entry-progress-track"><span class="entry-progress-fill"></span></span></div>`;
}
function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
function renderGatewayEntryTransition(provider, options = {}) {
  const brand = resolveGatewayEntryBrand(provider, options.brand);
  if (!brand) return "";
  const accent = brand.accent, accentText = brand.accentText;
  let origin = "";
  if (options.gatewayOrigin) {
    try {
      const url = new URL(options.gatewayOrigin);
      if (url.protocol !== "https:" || url.username || url.password || url.pathname !== "/" || url.search || url.hash) return "";
      origin = url.origin;
    } catch {
      return "";
    }
  }
  const logo = origin + brand.logo, stage = options.stage || "connecting";
  const showChatPanel = options.chatPanel && options.active && stage === "connecting";
  const showLogoImmediately = options.active && !showChatPanel && (stage === "verifying" || stage === "connecting");
  const panelOpen = showChatPanel ? '<div id="gateway-chat-shell" data-entry-panel data-open="true" data-motion="open" data-ready="false">' : "";
  const panelRestore = showChatPanel ? `</div><script>(function(){
    var state=window.history.state,nav=performance.getEntriesByType("navigation")[0],panel=document.getElementById("gateway-chat-shell");
    if(window.__GATEWAY_ENTRY_SHELL__===true&&state&&state.gatewayChatMinimized&&
        (state.gatewayLobbyResume===true||(nav&&nav.type==="back_forward")||(performance.navigation&&performance.navigation.type===2))){
      panel.hidden=true;
    }else{
      requestAnimationFrame(function(){
        if(panel.hasAttribute("data-entry-panel")&&document.visibilityState==="visible"&&panel.getClientRects().length)
          window.__gatewayChatPanelAt=Date.now();
      });
    }
  })();</script>` : "";
  const fallbackLogo = escape(logo.replace(/\.avif$/, ".webp"));
  const image = `<img data-entry-logo data-src="${fallbackLogo}"${showLogoImmediately ? ` src="${fallbackLogo}"` : ""} alt="${escape(brand.name)}" width="320" height="320">`;
  const title = stage === "verifying" ? "" : stage === "creating" ? "Creando tu cuenta\u2026" : "Abriendo tu chat\u2026";
  return `<style id="gateway-entry-transition-style">
html:has(#gateway-entry-transition:not([hidden]):not([data-chat-panel])),body:has(#gateway-entry-transition:not([hidden]):not([data-chat-panel])){background-color:var(--gateway-page-background,var(--gateway-entry-canvas,${brand.background}))!important;color-scheme:dark}
#gateway-entry-transition[data-stage="creating"],#gateway-entry-transition[data-stage="preparing"]{background:var(--entry-background,${brand.background})!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
#gateway-entry-transition{position:fixed!important;inset:0!important;z-index:2147483500!important;display:grid!important;place-items:center!important;margin:0!important;padding:max(24px,env(safe-area-inset-top)) 16px max(24px,env(safe-area-inset-bottom))!important;background:var(--entry-background,${brand.background})!important;backdrop-filter:none;-webkit-backdrop-filter:none;color:#fff!important;font:16px system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important;text-align:center!important;overflow:auto!important;overscroll-behavior:contain}
#gateway-entry-transition{outline:none}#gateway-entry-transition[hidden]{display:none!important}#gateway-entry-transition *{box-sizing:border-box}#gateway-entry-transition .entry-content{width:min(100%,430px);margin:auto}#gateway-entry-transition picture{display:block}#gateway-entry-transition [data-entry-logo]{display:block;width:min(78vw,320px);height:min(78vw,320px,34svh);object-fit:contain;margin:0 auto;filter:drop-shadow(0 8px 24px var(--entry-glow,${brand.glow}))}#gateway-entry-transition h2,form [data-template7-creating]{${ENTRY_TITLE_STYLE}}#gateway-entry-transition h2{margin:20px 0 9px;min-block-size:1.2em;text-wrap:balance}#gateway-entry-transition p{${ENTRY_DETAIL_STYLE};max-width:36ch;margin:0 auto;text-wrap:balance}#gateway-entry-transition:is([data-stage="creating"],[data-stage="preparing"]) p{color:#fff}#gateway-entry-transition .entry-spinner{display:block;width:42px;height:42px;border:4px solid var(--entry-track,#f6c84b33);border-top-color:var(--entry-accent,#f6c84b);border-radius:50%;margin:26px auto 0;animation:gateway-entry-spin .8s linear infinite}#gateway-entry-transition .entry-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:10px;margin-top:24px}#gateway-entry-transition .entry-actions[hidden],#gateway-entry-transition .entry-spinner[hidden]{display:none!important}#gateway-entry-transition button{appearance:none;cursor:pointer;padding:11px 16px;border:1px solid var(--entry-accent,#f6c84b);border-radius:12px;background:var(--entry-button-fill,var(--entry-accent,#f6c84b));color:var(--entry-accent-text,#171105);font:700 13px ${ENTRY_FONT}}#gateway-entry-transition button[data-entry-continue]{background:transparent;color:var(--entry-accent,#f6c84b)}#gateway-entry-transition button:focus-visible{outline:2px solid #fff;outline-offset:3px}@keyframes gateway-entry-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){#gateway-entry-transition .entry-spinner{animation-duration:1.8s}}
#gateway-entry-transition[data-stage="connecting"] .entry-logo-halo{display:none}
#gateway-entry-transition[data-stage="connecting"] .entry-content::before{content:"";display:block;width:38px;height:38px;box-sizing:border-box;margin:0 auto 14px;border:3px solid #ffffff40;border-top-color:white;border-radius:50%;animation:chat-opening-spin .8s linear infinite}
#gateway-entry-transition[data-stage="connecting"] h2{margin:0;font:700 14px/1.4 system-ui;color:white}
#gateway-entry-transition[data-stage="connecting"] p:empty{display:none}
@keyframes chat-opening-spin{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){#gateway-entry-transition[data-stage="connecting"] .entry-content::before{animation:none}}
#gateway-chat-shell>#gateway-entry-transition{position:absolute!important;z-index:3!important;border-radius:inherit;background:var(--gateway-page-background,var(--gateway-widget-background,var(--entry-background)))!important}
#gateway-entry-transition[data-chat-panel] .entry-logo-halo{display:none}
${ENTRY_LOGO_HALO_CSS}${ENTRY_PROGRESS_CSS}</style>${panelOpen}<div id="gateway-entry-transition"${showChatPanel ? " data-chat-panel" : ""} role="status" aria-live="polite" tabindex="-1" data-stage="${stage}" data-palette="${brand.background}" style="--entry-background:${brand.background};--entry-accent:${accent};--entry-primary:${brand.primary};--entry-track:${accent}26;--entry-accent-text:${accentText};--entry-button-fill:${brand.buttonFill};--entry-glow:${brand.glow}"${options.active ? "" : " hidden"}><div class="entry-content"><div class="entry-logo-halo">${brand.logo.endsWith(".avif") ? `<picture><source data-entry-source data-srcset="${escape(logo)}"${showLogoImmediately ? ` srcset="${escape(logo)}"` : ""} type="image/avif">${image}</picture>` : image}</div><h2 data-entry-title>${title}</h2><p data-entry-description></p>${renderEntryProgress(stage)}<div class="entry-actions" hidden><button data-entry-retry type="button">Reintentar conexi\xF3n</button><button data-entry-continue type="button">Continuar al chat</button></div></div></div>${panelRestore}`;
}
var GATEWAY_ENTRY_TRANSITION_RUNTIME = String.raw`
function createGatewayEntryTransition(root) {
  if (!root) return null;
  var frame=null,origin="",wallet=false,timer=0,retryTimer=0,automaticRetries=0,previous=null,themeSnapshot=null,addedTheme=null,canvasSnapshot=null,frameLoadHandler=null,frameBoundAt=0,entryReady=false,refreshController=null,refreshGeneration=0,attemptDeadline=0;
  // The casino document owns its browser chrome from first paint. A connecting
  // overlay must not temporarily replace it with the blue/login entry palette.
  // Landing and preparation documents lack this property and keep their brand.
  function applyPalette(){if(themeSnapshot!==null)return;var palette=root.dataset.palette;try{var pagePalette=getComputedStyle(document.documentElement).getPropertyValue("--gateway-page-background").trim();if(/^#[0-9a-f]{6}$/i.test(pagePalette))palette=pagePalette}catch(_){}if(document.documentElement&&document.documentElement.style){canvasSnapshot=document.documentElement.style.getPropertyValue("--gateway-entry-canvas");document.documentElement.style.setProperty("--gateway-entry-canvas",palette)}themeSnapshot=Array.from(document.querySelectorAll('meta[name="theme-color"]')).map(function(meta){var previous=meta.getAttribute("content");meta.setAttribute("content",palette);return [meta,previous]});if(!themeSnapshot.length){addedTheme=document.createElement("meta");addedTheme.name="theme-color";addedTheme.content=palette;document.head.appendChild(addedTheme)}}
  function restorePalette(){if(themeSnapshot===null)return;if(canvasSnapshot!==null&&document.documentElement&&document.documentElement.style){if(canvasSnapshot)document.documentElement.style.setProperty("--gateway-entry-canvas",canvasSnapshot);else document.documentElement.style.removeProperty("--gateway-entry-canvas");canvasSnapshot=null}themeSnapshot.forEach(function(item){if(item[1]===null)item[0].removeAttribute("content");else item[0].setAttribute("content",item[1])});if(addedTheme)addedTheme.remove();themeSnapshot=null;addedTheme=null}
  var title=root.querySelector("[data-entry-title]"),description=root.querySelector("[data-entry-description]");
  var spinner=root.querySelector("[data-entry-progress]")||root.querySelector(".entry-spinner"),actions=root.querySelector(".entry-actions");
  function milestone(name,details){try{if(window.__gatewayEntryFunnel)window.__gatewayEntryFunnel.emit(name,details)}catch(e){}}
  function chatDetails(data){var details={component:"chat"},uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;["navigation_id","request_id"].forEach(function(key){if(typeof data[key]==="string"&&uuid.test(data[key]))details[key]=data[key].toLowerCase()});if(typeof data.component_release==="string"&&/^[a-f0-9]{7,40}$/i.test(data.component_release))details.component_release=data.component_release.toLowerCase();if(Number.isSafeInteger(data.navigation_elapsed_ms)&&data.navigation_elapsed_ms>=0&&data.navigation_elapsed_ms<=86400000)details.navigation_elapsed_ms=data.navigation_elapsed_ms;return details}
  function traceUrl(value){try{var url=new URL(value);if(url.origin!==origin||!/^\/embed\//.test(url.pathname)||!window.crypto||typeof window.crypto.randomUUID!=="function")return value;var funnel=window.__gatewayEntryFunnel,context=funnel&&typeof funnel.context==="function"?funnel.context():null;var uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;if(context&&uuid.test(context.flow_id))url.searchParams.set("ef_flow",context.flow_id);if(context&&uuid.test(context.attempt_id))url.searchParams.set("ef_attempt",context.attempt_id);url.searchParams.set("ef_navigation",window.crypto.randomUUID());url.searchParams.set("ef_request",window.crypto.randomUUID());return url.href}catch(_){return value}}
  function cancelRefresh(){refreshGeneration++;if(refreshController)refreshController.abort();refreshController=null}
  function finish(completed){if(completed===true&&spinner)spinner.dataset.phase="complete";clearTimeout(timer);clearTimeout(retryTimer);retryTimer=0;cancelRefresh();if(root.hidden)return;root.hidden=true;restorePalette();if(previous&&previous.isConnected)previous.focus({preventScroll:true})}
  function fail(message,details){if(root.hidden)return;clearTimeout(timer);clearTimeout(retryTimer);retryTimer=0;cancelRefresh();milestone("entry_error",details||{error_code:"chat_unavailable",error_stage:"chat"});root.dataset.stage="error";title.textContent="No pudimos completar la conexión";description.textContent=message;spinner.hidden=true;actions.hidden=false}
  async function refreshChat(message){
    if(!frame||root.hidden)return;
    cancelRefresh();var generation=refreshGeneration,currentFrame=frame,currentSource=frame.src,controller=new AbortController();refreshController=controller;
    var remaining=attemptDeadline-Date.now(),timeout=0,timedOut=false;
    try{
      if(remaining<=0)throw new Error("timeout");
      var previousUrl=new URL(currentSource),tokens=previousUrl.searchParams.getAll("token");
      if(tokens.length!==1||!tokens[0]||previousUrl.origin!==origin)throw new Error("identity");
      var pending=(async function(){
        var response=await fetch("/api/chat/renew",{method:"POST",credentials:"same-origin",redirect:"error",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({token:tokens[0]}),signal:controller.signal});
        if(!response.ok){var error=new Error("renewal");error.status=response.status;throw error}
        var data=await response.json(),url=new URL(data.chat_url),fresh=url.searchParams.getAll("token");
        if(url.origin!==previousUrl.origin||url.pathname!==previousUrl.pathname||url.username||url.password||url.hash||fresh.length!==1||!fresh[0])throw new Error("identity");
        return url.href;
      })();
      var refreshed=await Promise.race([pending,new Promise(function(_,reject){timeout=setTimeout(function(){timedOut=true;controller.abort();reject(new Error("timeout"))},Math.min(6000,remaining))})]);
      if(generation!==refreshGeneration||root.hidden||frame!==currentFrame||frame.src!==currentSource||entryReady)return;
      refreshController=null;start("connecting",true);frame.src=traceUrl(refreshed);
    }catch(error){
      if(generation!==refreshGeneration||root.hidden||frame!==currentFrame||entryReady)return;
      var details={error_stage:"chat_iframe",error_code:timedOut||error.message==="timeout"?"request_timeout":error.name==="TypeError"?"network_error":error.status===429?"rate_limited":"chat_unavailable"};
      if(Number.isInteger(error.status)&&error.status>=100&&error.status<=599)details.status=error.status;
      fail(message,details);
    }finally{clearTimeout(timeout);if(refreshController===controller)refreshController=null}
  }
  function reconnect(message){if(root.hidden||retryTimer||refreshController)return;if(!frame||automaticRetries>=1){fail(message);return}clearTimeout(timer);automaticRetries++;var currentFrame=frame,currentSource=frame.src;title.textContent="Estamos recuperando la conexión con tu asesor.";description.textContent="";retryTimer=setTimeout(function(){retryTimer=0;if(root.hidden||frame!==currentFrame||frame.src!==currentSource)return;refreshChat(message)},750)}
  function start(stage,recovering){
    clearTimeout(timer);clearTimeout(retryTimer);retryTimer=0;
    if(!recovering){automaticRetries=0;attemptDeadline=Date.now()+45000;cancelRefresh()}
    previous=document.activeElement;root.dataset.stage=stage;root.hidden=false;if(root.dataset.chatPanel===undefined)applyPalette();
    spinner.hidden=stage!=="creating";spinner.dataset.phase=stage;actions.hidden=true;
    if(stage==="verifying"){
      title.textContent="";description.textContent="";
      timer=setTimeout(function(){title.textContent="Verificando tu cuenta…"},300);
    }else{
      title.textContent=stage==="creating"?"Creando tu cuenta…":stage==="connecting"?"Abriendo tu chat…":"Ingresando a tu cuenta…";
      description.textContent="";
    }
    if(root.dataset.chatPanel===undefined){
      root.querySelectorAll("[data-entry-source]").forEach(function(el){el.srcset=el.dataset.srcset});
      root.querySelectorAll("[data-entry-logo]").forEach(function(el){el.src=el.dataset.src});
    }
    root.focus({preventScroll:true});
    if(stage==="connecting")timer=setTimeout(function(){reconnect("La conexión está tardando más de lo esperado. Podés reintentar sin crear otra cuenta.")},Math.max(1,Math.min(20000,attemptDeadline-Date.now())))
  }
  root.querySelector("[data-entry-retry]").addEventListener("click",function(){if(frame){entryReady=false;start("connecting");clearTimeout(timer);refreshChat("No pudimos recuperar la conexión. Podés reintentar sin crear otra cuenta.")}else finish()});
  root.querySelector("[data-entry-continue]").addEventListener("click",function(){finish();if(frame)frame.focus()});
  root.addEventListener("keydown",function(event){if(event.key!=="Tab")return;var buttons=actions.hidden?[]:Array.from(actions.querySelectorAll("button"));if(!buttons.length){event.preventDefault();root.focus();return}if(event.shiftKey&&(document.activeElement===buttons[0]||document.activeElement===root)){event.preventDefault();buttons[buttons.length-1].focus()}else if(!event.shiftKey&&(document.activeElement===buttons[buttons.length-1]||document.activeElement===root)){event.preventDefault();buttons[0].focus()}});
  window.addEventListener("focusin",function(event){if(!root.hidden&&!root.contains(event.target))root.focus({preventScroll:true})});
  window.addEventListener("message",function(event){
    var data=event.data;
    if(!frame||event.source!==frame.contentWindow||event.origin!==origin||!data||data.source!=="atrio-widget")return;
    // The usable chat must become visible before its deferred welcome/wallet
    // work starts. Final entry readiness still owns diagnostics and app startup.
    if(data.type==="atrio.widget.ready"&&data.visibleEntry===true){finish();return}
    // Emitted only after the authorized, visible composer has painted. It is
    // independent of deferred welcome and bank data, unlike legacy chat_ready.
    if(data.type==="atrio.widget.usable"&&data.visibleEntry===true){
      if(spinner)spinner.dataset.phase="complete";
      milestone("chat_usable",Object.assign(chatDetails(data),{duration_ms:Math.max(0,Date.now()-frameBoundAt)}));return
    }
    if(data.type==="atrio.widget.entry-diagnostic"){
      // Render/load diagnostics can arrive after the usable composer and welcome.
      if(data.name==="stage_timing"){
        if(["chat_dns","chat_connect","chat_tls","chat_ttfb","chat_download","chat_navigation","chat_dom","chat_load","chat_fcp","chat_hydration","chat_visible_to_usable"].includes(data.phase)&&Number.isSafeInteger(data.duration_ms)&&data.duration_ms>=0&&data.duration_ms<=86400000)
          milestone("stage_timing",Object.assign(chatDetails(data),{phase:data.phase,duration_ms:data.duration_ms}));
        return
      }
      var details=chatDetails(data);
      if(Number.isSafeInteger(data.duration_ms)&&data.duration_ms>=0&&data.duration_ms<=86400000)details.duration_ms=data.duration_ms;else return;
      if(entryReady&&["chat_bootstrap_ready","welcome_ready","wallet_ready"].includes(data.name))return;
      if(["navigation_started","chat_bootstrap_ready","welcome_ready","wallet_ready","welcome_visible","wallet_visible","wallet_copy_ready"].includes(data.name)){milestone(data.name,details);return}
      if(data.name==="wallet_result"&&["available","not_applicable","unavailable","error"].includes(data.wallet_outcome)){details.wallet_outcome=data.wallet_outcome;milestone("wallet_result",details);return}
      if(data.name==="entry_error"&&["chat_bootstrap","welcome","wallet"].includes(data.error_stage)&&["chat_unavailable","request_timeout","network_error","rate_limited","session_unavailable","unknown"].includes(data.error_code)){
        details.error_stage=data.error_stage;details.error_code=data.error_code;
        if(Number.isInteger(data.status)&&data.status>=100&&data.status<=599)details.status=data.status;
        milestone("entry_error",details)
      }
      return
    }
    if(data.type!=="atrio.widget.entry-ready")return;
    if(!wallet||(data.walletReady===true&&data.walletRequestCompleted===true)||data.walletAvailable===false){
      milestone("chat_ready",Object.assign(chatDetails(data),{duration_ms:Math.max(0,Date.now()-frameBoundAt)}));entryReady=true;finish(true);return
    }
    if(data.walletRequestCompleted===true&&data.walletAvailable===true&&data.walletReady===false)reconnect("El chat está disponible, pero no pudimos obtener los datos para cargar. Podés reintentar o continuar al chat.")
  });
  return {start:start,finish:finish,fail:fail,traceUrl:traceUrl,bind:function(value,allowedOrigin,needsWallet){if(frame&&frameLoadHandler&&frame.removeEventListener)frame.removeEventListener("load",frameLoadHandler);frame=value;origin=allowedOrigin;wallet=needsWallet;entryReady=false;frameBoundAt=Date.now();var boundFrame=frame;frameLoadHandler=function(){if(frame===boundFrame)milestone("iframe_loaded",{duration_ms:Math.max(0,Date.now()-frameBoundAt)})};if(frame&&frame.addEventListener)frame.addEventListener("load",frameLoadHandler);milestone("gateway_loaded")}};
}
`;

// lib/multi-skin-catalog.ts
var MULTI_SKIN_CATALOG = {
  ganamos_plus: { name: "Ganamos+", origin: "https://ganamosbet.plus" },
  jugamos: { name: "Jugamos", origin: "https://jugamos1.lat" },
  casino_zeus: { name: "Casino Zeus", origin: "https://casinozeus1.plus" },
  bet30: { name: "Bet30", origin: "https://bet30e.lat" },
  gana_en_casa: { name: "Gana En Casa", origin: "https://ganaencasabet.lat" },
  celu_apuestas: { name: "CeluApuestas", origin: "https://celuapuestas1.lat" },
  casino_zeta: { name: "CasinoZeta", origin: "https://casinozeta1.lat" },
  oro_puro: { name: "OroPuro", origin: "https://oropuro.bet" },
  fortu_bet: { name: "FortuBet", origin: "https://fortubet.cc" },
  gran_poseidon: { name: "Gran Poseidon", origin: "https://granposeidon.plus" },
  kona_bet: { name: "Konabet", origin: "https://konabet.plus" },
  mega_faraon: { name: "MegaFaraon", origin: "https://megafaraon.plus" },
  camel_bet: { name: "CamelBet", origin: "https://camelbet.icu" },
  rhino_play: { name: "RhinoPlay", origin: "https://rhinoplay.xyz" }
};
var MULTI_SKIN_CODES = Object.keys(MULTI_SKIN_CATALOG);
function isMultiSkinCode(value) {
  return typeof value === "string" && Object.hasOwn(MULTI_SKIN_CATALOG, value);
}

// lib/skin-branding.ts
var brands2 = {
  "ganamos_plus": {
    "logo": "/ganamos-plus-logo-transparent.optimized.avif",
    "icon": "/ganamos-plus-app-192.png",
    "background": "#121212",
    "primary": "#8b00ff",
    "secondary": "#a855f7",
    "accent": "#f5c518",
    "accentText": "#171105",
    "surface": "#191a1e",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#9d20d966"
  },
  "jugamos": {
    "logo": "/skins/jugamos/logo.avif",
    "icon": "/skins/jugamos/icon-192.png",
    "background": "#101010",
    "primary": "#885fff",
    "secondary": "#f5c518",
    "accent": "#885fff",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#885fff55"
  },
  "casino_zeus": {
    "logo": "/skins/casino_zeus/logo.avif",
    "icon": "/skins/casino_zeus/icon-192.png",
    "background": "#101010",
    "primary": "#da4167",
    "secondary": "#e26c89",
    "accent": "#da4167",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#da416755"
  },
  "bet30": {
    "logo": "/skins/bet30/logo.avif",
    "icon": "/skins/bet30/icon-192.png",
    "background": "#101010",
    "primary": "#da4167",
    "secondary": "#e26c89",
    "accent": "#da4167",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#da416755"
  },
  "gana_en_casa": {
    "logo": "/skins/gana_en_casa/logo.avif",
    "icon": "/skins/gana_en_casa/icon-192.png",
    "background": "#101010",
    "primary": "#f2ce00",
    "secondary": "#bf8200",
    "accent": "#f2ce00",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#f2ce0055"
  },
  "celu_apuestas": {
    "logo": "/skins/celu_apuestas/logo.avif",
    "icon": "/skins/celu_apuestas/icon-192.png",
    "background": "#101010",
    "primary": "#da4167",
    "secondary": "#e26c89",
    "accent": "#da4167",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#da416755"
  },
  "casino_zeta": {
    "logo": "/skins/casino_zeta/logo.avif",
    "icon": "/skins/casino_zeta/icon-192.png",
    "background": "#101010",
    "primary": "#da4167",
    "secondary": "#e26c89",
    "accent": "#da4167",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#da416755"
  },
  "oro_puro": {
    "logo": "/skins/oro_puro/logo.avif",
    "icon": "/skins/oro_puro/icon-192.png",
    "background": "#0a0d11",
    "primary": "#ffd459",
    "secondary": "#fbba72",
    "accent": "#ffd459",
    "accentText": "#101010",
    "surface": "#191a1e",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#ffd45955"
  },
  "fortu_bet": {
    "logo": "/skins/fortu_bet/logo.avif",
    "icon": "/skins/fortu_bet/icon-192.png",
    "background": "#101010",
    "primary": "#673eb7",
    "secondary": "#13a0ff",
    "accent": "#13a0ff",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#673eb755"
  },
  "gran_poseidon": {
    "logo": "/skins/gran_poseidon/logo.avif",
    "icon": "/skins/gran_poseidon/icon-192.png",
    "background": "#000032",
    "primary": "#00aef6",
    "secondary": "#006fce",
    "accent": "#00aef6",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#00aef655"
  },
  "kona_bet": {
    "logo": "/skins/kona_bet/logo.avif",
    "icon": "/skins/kona_bet/icon-192.png",
    "background": "#101010",
    "primary": "#da4167",
    "secondary": "#e26c89",
    "accent": "#da4167",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#da416755"
  },
  "mega_faraon": {
    "logo": "/skins/mega_faraon/logo.avif",
    "icon": "/skins/mega_faraon/icon-192.png",
    "background": "#101010",
    "primary": "#f2ce00",
    "secondary": "#ff8a00",
    "accent": "#f2ce00",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#f2ce0055"
  },
  "camel_bet": {
    "logo": "/skins/camel_bet/logo.avif",
    "icon": "/skins/camel_bet/icon-192.png",
    "background": "#101010",
    "primary": "#ffb000",
    "secondary": "#ff9f00",
    "accent": "#ffb000",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#ffb00055"
  },
  "rhino_play": {
    "logo": "/skins/rhino_play/logo.avif",
    "icon": "/skins/rhino_play/icon-192.png",
    "background": "#101010",
    "primary": "#e17e01",
    "secondary": "#b53313",
    "accent": "#e17e01",
    "accentText": "#101010",
    "surface": "#16161a",
    "text": "#ffffff",
    "muted": "#98a7b5",
    "glow": "#e17e0155"
  }
};
function getMultiSkinBrand(code) {
  return { name: MULTI_SKIN_CATALOG[code].name, ...brands2[code] };
}

// lib/landing/entryBrand.ts
function landingEntryBrand(provider, skin, template) {
  if (provider !== "multi_skin") return void 0;
  if ((template === 7 || template === 9) && (!skin || skin === "ganamos_plus")) {
    return { name: "Ganamos+", logo: "/ganamos-wordmark.webp" };
  }
  return isMultiSkinCode(skin) ? getMultiSkinBrand(skin) : void 0;
}

// components/public-landing/whatsAppBrandIcon.ts
var WHATSAPP_GREEN_PATH = "M16.04 3A12.82 12.82 0 0 0 5.08 22.47L3 30l7.72-2.02A12.88 12.88 0 1 0 16.04 3Z";
var WHATSAPP_WHITE_PATH = "M16.04 3A12.82 12.82 0 0 0 5.08 22.47L3 30l7.72-2.02A12.88 12.88 0 1 0 16.04 3Zm0 23.58a10.66 10.66 0 0 1-5.43-1.49l-.39-.23-4.58 1.2 1.22-4.46-.25-.4a10.68 10.68 0 1 1 9.43 5.38Zm5.85-7.99c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.72.16-.21.32-.82 1.05-1.01 1.26-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.63 9.63 0 0 1-1.78-2.22c-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.06-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.68.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.52.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38Z";

// components/public-landing/template8View.ts
function escapeHtml(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function attr(name, value) {
  if (value === void 0 || value === null || value === false || value === "") return "";
  return ` ${name}="${escapeHtml(value)}"`;
}
function styleAttr(styles) {
  const css = Object.entries(styles).filter(([, value]) => value !== void 0 && value !== null && value !== false && value !== "").map(([key, value]) => `${key}:${String(value)}`).join(";");
  return css ? attr("style", css) : "";
}
function buildImageSrcSet(image) {
  if (!image) return "";
  return [
    image.mobile ? `${image.mobile} 640w` : "",
    image.tablet ? `${image.tablet} 1024w` : "",
    image.desktop ? `${image.desktop} 1600w` : ""
  ].filter(Boolean).join(", ");
}
function template7GatewayOrigin(config) {
  if (config.layout?.template !== 7 && config.layout?.template !== 9) return "";
  const raw = gatewayOriginFor(config.tracking?.target_provider, config.tracking?.skin_code);
  try {
    const url = new URL(raw || "");
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}
function renderWhatsAppIcon(className) {
  return `<svg class="${escapeHtml(
    className
  )}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="#25D366" d="${WHATSAPP_GREEN_PATH}"/><path fill="#FFFFFF" d="${WHATSAPP_WHITE_PATH}"/></svg>`;
}
function template5Lines(value, fallback, maxLines) {
  const lines = String(value || fallback).split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, maxLines);
  return lines.length > 0 ? lines : fallback.split(/\r?\n/).slice(0, maxLines);
}
function renderTextLines(lines) {
  return lines.map((line, index) => `${escapeHtml(line)}${index < lines.length - 1 ? "<br>" : ""}`).join("");
}
function getResponsiveBackgroundData(config) {
  const images = config.background?.images || [];
  const responsiveImages = config.background?.imagesResponsive || [];
  const safeImages = images.filter(Boolean);
  const mobileImages = responsiveImages.map((image) => image.mobile).filter((image) => Boolean(image));
  const rotationImages = mobileImages.length ? mobileImages : safeImages;
  const interval = Math.max(1, Number(config.background?.rotateEveryHours) || 24) * 36e5;
  const index = rotationImages.length > 1 ? Math.floor(Date.now() / interval) % rotationImages.length : 0;
  const firstResponsiveImage = responsiveImages[index];
  const currentImage = firstResponsiveImage?.mobile || safeImages[index] || "";
  const srcSet = buildImageSrcSet(firstResponsiveImage);
  return {
    currentImage,
    rotationImages,
    srcSet,
    rotateEveryHours: config.background?.rotateEveryHours ?? 24,
    index
  };
}
function imageFallbackAttributes(source) {
  const original = originalUrl(source);
  return source === original ? "" : attr("data-image-fallback", original) + ` onerror="this.onerror=null;this.removeAttribute('srcset');this.src=this.dataset.imageFallback"`;
}
function renderFrameBackgroundTemplate7(config) {
  const { currentImage, rotationImages, srcSet, rotateEveryHours } = getResponsiveBackgroundData(config);
  if (!currentImage) return "";
  const selectedIndex = getResponsiveBackgroundData(config).index;
  const mobile = config.background?.imagesResponsive?.[selectedIndex]?.mobile;
  const variants = (config.background?.imagesResponsive || []).map((image, index) => ({
    srcSet: buildImageSrcSet(image),
    original: config.background?.imagesOriginal?.[index] || ""
  }));
  return `<picture>${mobile ? `<source data-template7-mobile-background media="(max-width: 640px)" srcset="${escapeHtml(mobile)}">` : ""}<img src="${escapeHtml(currentImage)}"${attr("data-image-fallback", config.background?.imagesOriginal?.[selectedIndex])} onerror="this.onerror=null;this.removeAttribute('srcset');var s=this.parentElement.querySelector('source');if(s)s.remove();if(this.dataset.imageFallback)this.src=this.dataset.imageFallback"${attr(
    "srcset",
    srcSet
  )} sizes="100vw" alt="" class="template7__background-image"${attr(
    "data-public-landing-rotating-image",
    rotationImages.length > 0 ? "true" : ""
  )}${attr("data-template7-background-variants", variants.length ? JSON.stringify(variants) : "")} data-public-landing-images="${escapeHtml(
    JSON.stringify(rotationImages)
  )}" data-public-landing-rotate-hours="${escapeHtml(
    rotateEveryHours
  )}" loading="eager" fetchpriority="low" decoding="async" width="1600" height="900"></picture>`;
}
function renderTemplate7({ config }) {
  const code = config.tracking?.skin_code;
  const skinBrand = landingEntryBrand(config.tracking?.target_provider, code, config.layout?.template);
  const hasLogo = Boolean(config.content?.logoUrl);
  const titleLines = (config.content?.title || []).map((line) => line.trim()).filter(Boolean);
  const subtitleLines = (config.content?.subtitle || []).map((line) => line.trim()).filter(Boolean);
  const ctaText = config.content?.ctaText || "Continuar";
  const captureWhatsapp = config.template7Capture?.whatsapp === true;
  return `<main class="public-landing template7">${renderFrameBackgroundTemplate7(config)}<div class="template7__veil"></div><section class="template7__card">${hasLogo ? `<img src="${escapeHtml(config.content?.logoUrl)}"${attr("srcset", config.content?.logoSrcSet)}${attr("data-image-fallback", config.content?.logoOriginalUrl)} onerror="this.onerror=null;this.removeAttribute('srcset');if(this.dataset.imageFallback)this.src=this.dataset.imageFallback" alt="${escapeHtml(config.name)}" class="template7__logo" width="170" height="138" decoding="async" fetchpriority="high">` : ""}<h1 class="template7__title"${styleAttr({
    color: config.colors?.title ?? "#FFFFFF",
    "--template7-title-size": `${config.typography?.title?.sizePx ?? 26}px`,
    "font-weight": config.typography?.title?.weight ?? 700
  })}>${renderTextLines(titleLines)}</h1>${subtitleLines.length ? `<p class="template7__subtitle"${styleAttr({
    color: config.colors?.subtitle ?? "#FFFFFF",
    "--template7-subtitle-size": `${config.typography?.subtitle?.sizePx ?? 16}px`,
    "font-weight": config.typography?.subtitle?.weight ?? 400
  })}>${renderTextLines(subtitleLines)}</p>` : ""}<form class="template7__form" data-template7-form><label class="template7__label" for="template7-name">Tu nombre</label><input id="template7-name" class="template7__input" data-template7-name type="text" name="firstName" autocomplete="given-name" maxlength="80" required placeholder="Ej.: Mart\xEDn">${captureWhatsapp ? '<label class="template7__label" for="template7-whatsapp">WhatsApp <span>(opcional)</span></label><input id="template7-whatsapp" class="template7__input" data-template7-whatsapp type="tel" name="phone" autocomplete="tel" inputmode="tel" maxlength="32" placeholder="Ej.: 11 0000-0000"><p class="template7__phone-warning" data-template7-phone-warning role="status" hidden></p>' : ""}<button type="button" class="template7__cta" data-public-landing-cta data-public-landing-rest-label="${escapeHtml(ctaText)}" data-public-landing-loading-label="Abriendo..." data-public-landing-disabled-label="No disponible"${styleAttr({
    color: config.colors?.ctaText ?? "#111111",
    background: config.colors?.ctaBackground ?? "#FFD700",
    "--template7-cta-size": `${config.typography?.cta?.sizePx ?? 18}px`,
    "font-weight": config.typography?.cta?.weight ?? 700
  })} disabled><span data-public-landing-cta-label>${escapeHtml(ctaText)}</span></button><p class="template7__error" data-template7-error role="alert" hidden></p></form></section></main>${renderGatewayEntryTransition(config.tracking?.target_provider || "rey_de_ases", { stage: "creating", gatewayOrigin: template7GatewayOrigin(config), brand: skinBrand })}`;
}
function renderTemplate6({ config }) {
  const isTemplate8 = config.layout?.template === 8;
  const cover = { ...config.content?.template6, ...isTemplate8 ? { ...config.content?.template8, showWhatsAppLogo: false } : {} };
  const backgroundImageUrl = cover?.backgroundImageUrl?.trim() || "";
  const grid = cover?.grid === "2x1" || cover?.grid === "2x3" ? cover.grid : "2x2";
  const cardCount = isTemplate8 ? Math.min(6, Math.max(1, config.content?.template8?.cardCount || 4)) : grid === "2x1" ? 2 : grid === "2x3" ? 6 : 4;
  const title = template5Lines(cover?.headerText, "Eleg\xED tu opci\xF3n", 2);
  const footer = template5Lines(cover?.footerText, "Estamos para ayudarte", 2);
  const cards = Array.from({ length: cardCount }, (_, index) => {
    const card = cover?.cards?.[index];
    const label = String(card?.ctaText || config.content?.ctaText || "Abrir WhatsApp").trim();
    const image = String(card?.imageUrl || "").trim();
    const responsive = template8Image(image);
    const caption = String(card?.text || `Opci\xF3n ${index + 1}`).trim();
    return `<article class="template6__card"><div class="template6__image">${image ? `<img src="${escapeHtml(image)}"${imageFallbackAttributes(image)}${responsive ? attr("srcset", responsive.srcSet) + attr("sizes", responsive.srcSet ? responsive.sizes : "") : ""} alt="${escapeHtml(caption)}" width="480" height="480" loading="${index < 2 ? "eager" : "lazy"}" decoding="async"${index === 0 && !backgroundImageUrl ? ' fetchpriority="high"' : ""}>` : `<span>Imagen ${index + 1}</span>`}</div><p class="template6__caption">${escapeHtml(caption)}</p><button type="button" class="template6__cta" ${isTemplate8 ? `data-template8-card-index="${index + 1}" ` : "data-public-landing-cta"} data-template6-card-index="${index + 1}" data-public-landing-rest-label="${escapeHtml(label)}" data-public-landing-loading-label="Abriendo..." data-public-landing-disabled-label="Sin n\xFAmero disponible" aria-label="${escapeHtml(label)}"><span data-public-landing-cta-label>${escapeHtml(label)}</span>${cover?.showWhatsAppLogo === false ? "" : renderWhatsAppIcon("template6__cta-icon")}</button></article>`;
  }).join("");
  const styles = styleAttr({
    ...isTemplate8 ? {
      "--template8-rows": Math.ceil(cardCount / 2),
      "--template8-extra-copy": `${Math.max(0, title.length - 1) * 28 + Math.max(0, footer.length - 1) * 18}px`
    } : {},
    "--template6-title": config.colors?.title || "#FFFFFF",
    "--template6-caption": config.colors?.subtitle || "#FFFFFF",
    "--template6-footer": config.colors?.badge || "#FFD700",
    "--template6-cta-text": config.colors?.ctaText || "#000000",
    "--template6-cta-background": config.colors?.ctaBackground || "#FFD700",
    "--template6-cta-glow": config.colors?.ctaGlow || "#FFD700",
    "--template6-cta-size": `${Math.min(22, Math.max(11, config.typography?.cta?.sizePx || 14))}px`,
    "--template6-cta-weight": config.typography?.cta?.weight || 700
  });
  const backgroundResponsive = template8Image(backgroundImageUrl, true);
  const background = backgroundImageUrl ? `<div class="template6__background" aria-hidden="true"><img src="${escapeHtml(backgroundImageUrl)}"${imageFallbackAttributes(backgroundImageUrl)}${backgroundResponsive ? attr("srcset", backgroundResponsive.srcSet) + attr("sizes", backgroundResponsive.srcSet ? backgroundResponsive.sizes : "") : ""} alt="" loading="eager" decoding="async" fetchpriority="high"></div>` : "";
  return `<main class="public-landing template6${isTemplate8 ? " template8" : ""}${backgroundImageUrl ? " has-background" : ""}"${styles}>${background}<div class="template6__shell"><header class="template6__header"><h1>${title.map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</h1></header><section class="template6__grid" aria-label="Opciones disponibles">${cards}</section><footer class="template6__footer">${footer.map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</footer></div></main>`;
}
function renderTemplate8View(params) {
  const entryConfig = {
    ...params.config,
    content: params.config.content ? { ...params.config.content, logoUrl: "" } : void 0,
    background: void 0
  };
  const entry = renderTemplate7({ ...params, config: entryConfig }).replace("</form>", '</form><p style="text-align:center;margin-top:16px"><a data-template8-login href="#" style="color:inherit;text-underline-offset:3px">Ya tengo cuenta \xB7 Ingresar</a></p>').replace('<h1 class="template7__title"', '<h1 data-template8-selected-page class="template7__title"');
  return `<section data-template8-grid>${renderTemplate6(params)}<p data-template8-status role="status" class="template8__status"></p></section><section data-template8-entry hidden><button type="button" data-template8-back class="template8__back">\u2190 Cambiar p\xE1gina</button>${entry}</section>`;
}

// lib/landing/template9.ts
var TEMPLATE9_DEFAULTS = {
  titleLine1: "Cre\xE1 tu cuenta gratis",
  titleLine2: "",
  titleLine3: "",
  subtitleLine1: "Estamos Online 24hs!",
  subtitleLine2: "",
  subtitleLine3: "",
  ctaText: "CREAR MI CUENTA \xB7 +18"
};
var TEMPLATE10_CTA_TEXT = "CONTINUAR POR WHATSAPP";
var TEMPLATE10_DEFAULT_TITLE = ["Cre\xE1 tu", "cuenta gratis"];
function usesTemplate9Design(template) {
  return template === 9 || template === 10 || template === 11;
}
var violet = { primary: "#7c34e8", secondary: "#b02cf0", highlight: "#e6a3ff", deep: "#0d0618" };
var ganamosWordmark = "/public-assets/template9/ganamos_net_logo.webp";
var providers = {
  rey_de_ases: { name: "Rey de Ases", logo: "/public-assets/template9/rey_de_ases_logo.webp", primary: "#c49a32", secondary: "#efd27b", highlight: "#fff0b8", deep: "#080808", neutralSurface: true, logoScale: 1.5 },
  ases_del_norte: { name: "Ases del Norte", logo: "/public-assets/template9/ases_del_norte_logo.webp", primary: "#555555", secondary: "#d6d6d6", highlight: "#ffffff", deep: "#101114", monochrome: true },
  ganamos_net: { name: "Ganamos NET", logo: ganamosWordmark, ...violet },
  multi_skin: { name: "Ganamos+", logo: ganamosWordmark, ...violet }
};
function getTemplate9Brand(provider, skin, assetBase = "") {
  if (provider === "multi_skin" && isMultiSkinCode(skin) && skin !== "ganamos_plus") {
    const brand2 = getMultiSkinBrand(skin);
    return { name: brand2.name, logo: `${assetBase}/public-assets/template9/${skin}_logo.webp`, primary: brand2.primary, secondary: brand2.secondary, highlight: brand2.secondary, deep: brand2.background };
  }
  const brand = providers[provider] || providers.rey_de_ases;
  return { ...brand, logo: assetBase + brand.logo };
}
function template9CanvasAttribute(brand) {
  return brand.monochrome ? ` style="background-color:${brand.deep};color-scheme:dark"` : "";
}
function template9Style(brand) {
  const reference = brand.primary === violet.primary ? ";--t9-card-top:rgba(30,16,54,.92);--t9-card-bottom:rgba(18,9,34,.94);--t9-background-mid:#2a0a4a;--t9-background-low:#150829;--t9-surface:#1a0e2e" : "";
  const neutral = brand.neutralSurface ? ";--t9-card-top:#1b1b1b;--t9-card-bottom:#101010;--t9-background-glow:#171717;--t9-overlay-glow:#ffffff05;--t9-background-mid:#111111;--t9-background-low:#0c0c0c;--t9-surface:#171717;--t9-input:#090909;--t9-muted:#a6a6a6;--t9-placeholder:#858585;--t9-link:#d0d0d0;--t9-subtitle:#d5d5d5;--t9-cta-foreground:#121212" : "";
  const north = brand.monochrome ? ";--t9-card-top:#242424;--t9-card-bottom:#1b1b1b;--t9-background-glow:transparent;--t9-overlay-glow:transparent;--t9-background-mid:var(--t9-deep);--t9-background-low:var(--t9-deep);--t9-surface:#242424;--t9-input:#151515;--t9-muted:#bdbdbd;--t9-placeholder:#aaa;--t9-link:#ddd;--t9-subtitle:#ddd;--t9-cta-end:#646464;--t9-cta-hover:#6b6b6b;--t9-cta-foreground:#fff;--t9-error-text:#fff;--t9-error-fill:#292929;--t9-error-border:#888" : "";
  return `--t9-primary:${brand.primary};--t9-secondary:${brand.secondary};--t9-highlight:${brand.highlight};--t9-deep:${brand.deep}${reference}${neutral}${north}${brand.logoScale ? `;--t9-logo-scale:${brand.logoScale}` : ""}`;
}

// components/public-landing/template9Legal.ts
var TEMPLATE9_LEGAL_PAGES = {
  privacidad: "Privacidad",
  terminos: "T\xE9rminos",
  cookies: "Cookies",
  "juego-responsable": "Juego Responsable"
};
var escape2 = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function template9LegalLinks(basePath, preview = false) {
  return Object.entries(TEMPLATE9_LEGAL_PAGES).map(
    ([path, label]) => `<a href="${escape2(basePath)}/${path}"${preview ? ' tabindex="-1" aria-disabled="true"' : ' target="_blank" rel="noopener"'}>${label}</a>`
  ).join("");
}
function renderTemplate9LegalHtml(config, page, basePath, assetBase = "") {
  if (!usesTemplate9Design(config.layout?.template) || !Object.hasOwn(TEMPLATE9_LEGAL_PAGES, page)) return null;
  const brand = getTemplate9Brand(config.tracking?.target_provider || "rey_de_ases", config.tracking?.skin_code, assetBase);
  const name = escape2(brand.name);
  const country = (config.workspaceCurrency || config.tracking?.currency) === "PYG" ? "Paraguay" : "Argentina";
  const title = TEMPLATE9_LEGAL_PAGES[page];
  const section = (heading, text) => `<section><h2>${heading}</h2><p>${text}</p></section>`;
  const content = {
    privacidad: section("Sobre esta p\xE1gina", `Esta informaci\xF3n corresponde al acceso a ${name} desde esta landing en ${country}. Explica c\xF3mo se utilizan los datos durante el registro, la atenci\xF3n y la medici\xF3n de este recorrido.`) + section("Informaci\xF3n que se procesa", "Al completar el formulario se procesa el nombre y, si est\xE1 habilitado, el tel\xE9fono que proporcion\xE1s. La navegaci\xF3n puede generar datos t\xE9cnicos como direcci\xF3n IP, navegador, identificadores del dispositivo, procedencia de la visita y eventos de uso. Si continu\xE1s al chat, tambi\xE9n se procesan los mensajes y archivos que envi\xE1s para atender tu consulta.") + section("Para qu\xE9 se utiliza", `Estos datos permiten preparar el acceso a ${name}, mantener la continuidad de tu cuenta, conectar con el asesor correspondiente, atender consultas y medir el funcionamiento de la landing y los resultados publicitarios.`) + section("Plataforma, atenci\xF3n y publicidad", `El recorrido utiliza la plataforma ${name}, el servicio de atenci\xF3n de Atrio y los servicios t\xE9cnicos necesarios para operar el sitio. Cuando la landing tiene medici\xF3n publicitaria habilitada, Meta Pixel y Conversions API pueden recibir identificadores y eventos para medir y atribuir conversiones. La configuraci\xF3n de anuncios de Meta permite revisar tus preferencias.`) + section("Tus datos y preferencias", "Pod\xE9s consultar al asesor de tu chat sobre acceso, correcci\xF3n o eliminaci\xF3n de tus datos y sobre las condiciones aplicables a tu cuenta. Tambi\xE9n pod\xE9s administrar cookies y almacenamiento local desde el navegador. Borrarlos puede interrumpir el reconocimiento de tu acceso.") + `<p>Consult\xE1 tambi\xE9n la <a href="${escape2(basePath)}/cookies">informaci\xF3n sobre cookies</a> y la <a href="https://www.facebook.com/privacy/policy/" rel="noopener" target="_blank">pol\xEDtica de privacidad de Meta</a>.</p>`,
    terminos: section("Acceso", `Este acceso a ${name} est\xE1 destinado a mayores de 18 a\xF1os en ${country}. El formulario permite solicitar una cuenta y continuar al chat de atenci\xF3n. El env\xEDo del formulario no garantiza que el alta o la conexi\xF3n se completen: dependen de la disponibilidad de los servicios.`) + section("Cuenta y credenciales", "Proporcion\xE1 datos correctos y manten\xE9 tus credenciales en privado. Antes de operar, revis\xE1 que la cuenta y la plataforma mostradas correspondan a tu acceso. Las reglas de la cuenta y de los juegos son las que informa la plataforma.") + section("Cargas, retiros y promociones", "Consult\xE1 en el chat los medios disponibles y las condiciones vigentes de cada operaci\xF3n: importes, plazos, verificaciones y condiciones de los bonos. La aparici\xF3n de una promoci\xF3n no garantiza su aplicaci\xF3n a todas las cuentas. Ning\xFAn resultado de juego est\xE1 garantizado.") + section("Atenci\xF3n y disponibilidad", "Us\xE1 el chat del asesor vinculado a esta landing para consultas sobre tu acceso u operaciones. La disponibilidad puede variar por mantenimiento o incidencias de los servicios. Esta p\xE1gina no establece l\xEDmites de retiro, requisitos de verificaci\xF3n ni condiciones comerciales distintos de los informados para tu cuenta.") + section("Juego responsable", `El juego implica riesgo de p\xE9rdida y debe ser una actividad de entretenimiento. Revis\xE1 las <a href="${escape2(basePath)}/juego-responsable">recomendaciones de juego responsable</a> antes de participar.`),
    cookies: section("Cookies y almacenamiento del navegador", `Esta landing de ${name} utiliza cookies y almacenamiento local para mantener el recorrido y, cuando est\xE1 configurado, medir publicidad. La informaci\xF3n se guarda en el navegador que utiliz\xE1s.`) + section("Continuidad del acceso", "La cookie propia lb_cid identifica t\xE9cnicamente el navegador y ayuda a recuperar el mismo acceso, evitando registros duplicados. Puede conservarse hasta dos a\xF1os. Tambi\xE9n pueden guardarse referencias de recuperaci\xF3n y preferencias locales, como haber cerrado el aviso de cookies.") + section("Medici\xF3n de Meta", "Si est\xE1 habilitada, la medici\xF3n puede utilizar _fbp y _fbc, adem\xE1s de par\xE1metros de procedencia. El identificador de clic se conserva asociado a la landing y al p\xEDxel donde se obtuvo, con una vigencia m\xE1xima de 90 d\xEDas; un valor global de otra landing no basta para atribuirle esa visita. Su presencia no prueba un clic nuevo en un anuncio.") + section("C\xF3mo administrarlas", "Pod\xE9s borrar o bloquear cookies y almacenamiento local desde la configuraci\xF3n de tu navegador, y revisar tus preferencias de anuncios en Meta. Esto puede afectar la recuperaci\xF3n del acceso o la medici\xF3n. El bot\xF3n \xABEntendido\xBB cierra el aviso informativo; no cambia por s\xED mismo la configuraci\xF3n publicitaria ni las preferencias del navegador.") + `<p><a href="https://www.facebook.com/adpreferences/ad_settings" target="_blank" rel="noopener">Preferencias publicitarias de Meta</a></p>`,
    "juego-responsable": section("Entretenimiento y riesgo", `El acceso a ${name} es s\xF3lo para mayores de 18 a\xF1os. Jugar puede causar p\xE9rdidas y dependencia. No lo uses como fuente de ingresos ni como soluci\xF3n a problemas econ\xF3micos.`) + section("Pon\xE9 l\xEDmites antes de empezar", "Decid\xED cu\xE1nto tiempo y dinero pod\xE9s dedicar sin afectar tus gastos necesarios. Tom\xE1 pausas, evit\xE1 pedir dinero prestado para jugar y no aumentes las apuestas para recuperar p\xE9rdidas.") + section("Se\xF1ales para prestar atenci\xF3n", "Detenete si jug\xE1s m\xE1s de lo previsto, ocult\xE1s lo que gast\xE1s, descuid\xE1s obligaciones o sent\xEDs que no pod\xE9s parar. Evit\xE1 jugar bajo efectos del alcohol o cuando est\xE1s angustiado.") + section("Pausas y ayuda", `Si necesit\xE1s dejar de jugar, ped\xED ayuda a una persona de confianza y a un profesional de salud. Consult\xE1 en la atenci\xF3n de ${name} qu\xE9 opciones de pausa, l\xEDmites o autoexclusi\xF3n ofrece esa plataforma y c\xF3mo solicitarlas. No esperes a recuperar lo perdido para pedir ayuda.`)
  };
  if (config.layout?.template === 10) {
    content.privacidad = section("Sobre esta p\xE1gina", `Esta landing de ${name} permite iniciar una conversaci\xF3n por WhatsApp.`) + section("Datos y finalidad", "La p\xE1gina puede utilizar datos t\xE9cnicos de navegaci\xF3n y, si lo ingres\xE1s, tu email para atender tu consulta y medir el funcionamiento de la landing. Al continuar se abre WhatsApp, donde pod\xE9s elegir qu\xE9 informaci\xF3n compartir con el asesor.") + section("Medici\xF3n publicitaria", "Cuando la landing tiene medici\xF3n habilitada, Meta Pixel y Conversions API pueden recibir identificadores y eventos para atribuir conversiones.") + section("Tus datos y preferencias", `Pod\xE9s consultar al asesor sobre tus datos y revisar la <a href="${escape2(basePath)}/cookies">informaci\xF3n sobre cookies</a>.`);
    content.terminos = section("Acceso", `Este acceso a ${name} est\xE1 destinado a mayores de 18 a\xF1os en ${country}. El bot\xF3n abre WhatsApp para solicitar atenci\xF3n.`) + section("Cuenta, cargas y promociones", "Consult\xE1 con el asesor los requisitos de la cuenta, los medios disponibles y las condiciones vigentes. Ning\xFAn resultado de juego est\xE1 garantizado.") + section("Juego responsable", `El juego implica riesgo de p\xE9rdida. Le\xE9 las <a href="${escape2(basePath)}/juego-responsable">recomendaciones de juego responsable</a> antes de participar.`);
    content.cookies = section("Cookies y almacenamiento del navegador", "La p\xE1gina puede guardar identificadores de navegaci\xF3n y preferencias como el cierre del aviso de cookies.") + section("Medici\xF3n de Meta", "Si la landing tiene medici\xF3n habilitada, puede utilizar identificadores como _fbp y _fbc para atribuir visitas y conversiones.") + section("C\xF3mo administrarlas", "Pod\xE9s borrar o bloquear cookies y almacenamiento local desde tu navegador. El bot\xF3n \xABEntendido\xBB cierra el aviso; tus preferencias de publicidad se administran desde el navegador o Meta.");
  }
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex"><meta name="theme-color" content="${brand.deep}"><title>${title} \xB7 ${name}</title><style>*{box-sizing:border-box}body{margin:0;background:var(--t9-deep);color:#eee;font:16px/1.65 system-ui,-apple-system,sans-serif}main{max-width:840px;margin:auto;padding:28px 22px 56px}header{display:flex;align-items:center;gap:14px}header img{width:112px;height:56px;object-fit:contain;flex-shrink:0}@media(max-width:380px){header img{width:88px}header{gap:10px}}header strong{font-size:20px}header span{margin-left:auto;color:var(--t9-highlight)}nav{display:flex;flex-wrap:wrap;gap:12px 20px;margin:24px 0}a{color:var(--t9-secondary);text-underline-offset:3px}a:focus-visible{outline:2px solid var(--t9-highlight);outline-offset:4px}article{padding:24px;border:1px solid color-mix(in srgb,var(--t9-secondary) 30%,transparent);border-radius:24px;background:var(--t9-card-bottom,#120922)}h1{font-size:30px;line-height:1.2;margin:0 0 24px}h2{font-size:20px;margin:24px 0 6px}p{margin:8px 0;color:#c7c7c7}footer{margin-top:24px}@media(max-width:420px){main{padding:20px 16px 40px}article{padding:20px}h1{font-size:26px}}</style></head><body style="${template9Style(brand)}"><main><header><img src="${brand.logo}" alt="" width="112" height="56"><strong>${name}</strong><span>+18</span></header><nav aria-label="Informaci\xF3n del sitio">${template9LegalLinks(basePath)}</nav><article><h1>${title}</h1>${content[page]}</article><footer><a href="${escape2(basePath)}">\u2190 Volver a la landing</a></footer></main></body></html>`;
}

// ../supabase/functions/_shared/whatsapp-landing-pilot.ts
var template11CredentialsFields = {
  template11CredentialsTitle: { label: "T\xEDtulo", max: 80, fallback: "\xA1Cuenta creada!" },
  template11CredentialsHelp: { label: "Texto de ayuda", max: 240, fallback: "Se va a abrir WhatsApp con un mensaje listo. Toc\xE1 Enviar para que un asesor pueda ayudarte." },
  template11WhatsappCta: { label: "Bot\xF3n de WhatsApp", max: 64, fallback: "Hablar con un asesor por WhatsApp" }
};
function template11CredentialsCopy(config) {
  return Object.fromEntries(Object.entries(template11CredentialsFields).map(([field, { max, fallback }]) => {
    const value = config?.[field];
    return [field, typeof value === "string" && value.trim().slice(0, max) || fallback];
  }));
}

// components/public-landing/template9View.ts
var escape3 = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function renderTemplate9View(config, preview = false, basePath = "/l/" + encodeURIComponent(config.name || "preview"), assetBase = "") {
  const brand = getTemplate9Brand(config.tracking?.target_provider || "rey_de_ases", config.tracking?.skin_code, assetBase);
  const isWhatsapp = config.layout?.template === 10;
  const isTemplate11 = config.layout?.template === 11;
  const title = (config.content?.title || []).map((s) => s.trim()).filter(Boolean).join("\n") || TEMPLATE9_DEFAULTS.titleLine1;
  const whatsappTitle = config.content?.title?.slice(0, 2).map((line) => line.trim());
  const [first, accent] = whatsappTitle?.some(Boolean) ? whatsappTitle : TEMPLATE10_DEFAULT_TITLE;
  const titleHtml = isWhatsapp ? [first && escape3(first), accent && `<b>${escape3(accent)}</b>`].filter(Boolean).join(" ") : title === TEMPLATE9_DEFAULTS.titleLine1 ? "Cre\xE1 tu <b>cuenta gratis</b>" : escape3(title).replaceAll("\n", "<br>");
  const subtitleLines = config.content?.subtitle || [];
  const subtitle = (isWhatsapp ? subtitleLines[0]?.trim() : subtitleLines.map((s) => s.trim()).filter(Boolean).join("\n")) || TEMPLATE9_DEFAULTS.subtitleLine1;
  const email = isWhatsapp && config.emailCapture?.enabled ? '<label class="template9__phone-label" for="template10-email">Email (opcional)</label><input id="template10-email" data-inline-email-input type="email" name="email" autocomplete="email" inputmode="email" maxlength="254" placeholder="Ej.: nombre@correo.com" aria-describedby="inline-email-error"><small id="inline-email-error" class="template9__email-error" data-inline-email-error role="status"></small>' : "";
  const cta = config.content?.ctaText?.trim() || (isWhatsapp ? TEMPLATE10_CTA_TEXT : TEMPLATE9_DEFAULTS.ctaText);
  const country = (config.workspaceCurrency || config.tracking?.currency) === "PYG" ? "Paraguay" : "Argentina";
  const continuity = !isWhatsapp && preview !== "gallery";
  const phone = config.template7Capture?.whatsapp ? '<label class="template9__phone-label" for="template9-whatsapp">WhatsApp (opcional)</label><input id="template9-whatsapp" data-template7-whatsapp type="tel" name="phone" autocomplete="tel-national" inputmode="tel" enterkeyhint="go" maxlength="32" placeholder="Ej.: 11 0000-0000">' : "";
  const phoneWarning = phone ? '<p data-template7-phone-warning role="status" hidden></p>' : "";
  const credentials = isTemplate11 ? template11CredentialsCopy(config.content) : null;
  const account = credentials ? `<section data-template11-credentials hidden aria-labelledby="template11-ready">
    <h2 id="template11-ready" tabindex="-1">${escape3(credentials.template11CredentialsTitle)}</h2>
    <div class="template11__credential"><label for="template11-user">Usuario</label><input id="template11-user" readonly autocapitalize="off"><button type="button" data-template11-copy="template11-user" aria-label="Copiar usuario">Copiar</button></div>
    <div class="template11__credential"><label for="template11-password">Clave</label><input id="template11-password" readonly autocomplete="off"><button type="button" data-template11-copy="template11-password" aria-label="Copiar clave">Copiar</button></div>
    <a class="template9__cta" data-template11-whatsapp rel="noreferrer noopener" referrerpolicy="no-referrer" target="_blank">${escape3(credentials.template11WhatsappCta)}</a>
    <p class="template9__subtitle template11__help">${escape3(credentials.template11CredentialsHelp)}</p>
  </section>` : "";
  const action = isWhatsapp ? `${email}<button type="button" class="template9__cta" data-public-landing-cta data-public-landing-rest-label="${escape3(cta)}" data-public-landing-loading-label="Abriendo WhatsApp\u2026" data-public-landing-disabled-label="Sin n\xFAmero disponible"${preview ? " disabled" : ""}><span data-public-landing-cta-label>${escape3(cta)}</span></button>` : `<form data-template7-form autocomplete="off"><label class="template9__sr-only" for="template9-name">Tu nombre</label><input id="template9-name" data-template7-name type="text" name="nombre" autocomplete="off" autocapitalize="words" enterkeyhint="go" maxlength="80" required placeholder="Ej: Mart\xEDn">${continuity ? `<div class="template9__phone-slot">${phone}</div>` : phone}${phoneWarning}${continuity ? '<div class="template9__action-slot">' : ""}<button type="${preview ? "button" : "submit"}" class="template9__cta" data-public-landing-cta data-public-landing-rest-label="${escape3(cta)}" data-public-landing-loading-label="Abriendo..." data-public-landing-disabled-label="No disponible" disabled><span data-public-landing-cta-label>${escape3(cta)}</span></button>${continuity ? "</div>" : ""}<p class="template9__error" data-template7-error role="alert" hidden></p></form>`;
  return `<main class="public-landing template9${continuity ? " template9--continuity" : ""}${preview ? " template9--preview" : ""}${preview === "gallery" ? " template9--gallery" : ""}" style="${template9Style(brand)}"><div class="template9__background" aria-hidden="true"></div><div class="template9__overlay" aria-hidden="true"></div><div class="template9__wrap"><section class="template9__card"><img src="${brand.logo}" alt="${escape3(brand.name)}" class="template9__logo" width="220" height="110" decoding="async" fetchpriority="high"><h1>${titleHtml}</h1><p class="template9__subtitle">${escape3(subtitle).replaceAll("\n", "<br>")}</p>${action}${account}<p class="template9__trust">\u{1F512} registro seguro \xB7 sin tarjeta \xB7 gratis</p></section><footer class="template9__footer"><nav aria-label="Informaci\xF3n del sitio">${template9LegalLinks(basePath, Boolean(preview))}</nav><p>Servicio disponible \xFAnicamente para mayores de 18 a\xF1os en ${country}.</p><p>Ning\xFAn resultado est\xE1 garantizado. Los bonos y promociones est\xE1n sujetos a <a href="${escape3(basePath)}/terminos" target="_blank" rel="noopener">t\xE9rminos y condiciones</a>.</p><p>Este sitio no forma parte de Facebook, Instagram ni Meta Platforms, Inc. y no est\xE1 respaldado por ellos. Facebook e Instagram son marcas de Meta Platforms, Inc.</p></footer></div><aside class="template9__cookies" data-template9-cookie-notice aria-label="Informaci\xF3n sobre cookies"><span>Usamos cookies propias y de Meta para el funcionamiento del sitio y para medir nuestra publicidad. <a href="${escape3(basePath)}/cookies" target="_blank" rel="noopener">M\xE1s informaci\xF3n.</a></span><button type="button" data-template9-cookie-dismiss>Entendido</button></aside></main>`;
}
var TEMPLATE9_UI_SCRIPT = `<script>(function(){
  var root=document.querySelector('.template9');
  if(!root)return;
  if(document.documentElement.hasAttribute('data-t9-simple')){
    var optionalPhone=root.querySelector('[data-template7-whatsapp]');
    if(optionalPhone){optionalPhone.value='';optionalPhone.disabled=true}
  }
  var notice=root.querySelector('[data-template9-cookie-notice]');
  try{if(localStorage.getItem('template9:cookie-notice:v1')==='ack')notice.hidden=true}catch(e){}
  root.addEventListener('click',function(event){
    var target=event.target.closest('button');
    if(target&&target.hasAttribute('data-template9-cookie-dismiss')){
      notice.hidden=true;
      try{localStorage.setItem('template9:cookie-notice:v1','ack')}catch(e){}
    }
  });
  var form=root.querySelector('[data-template7-form]'),button=form&&form.querySelector('[data-public-landing-cta]');
  var wrap=root.querySelector('.template9__wrap'),viewport=window.visualViewport;
  if(!button||button.type!=='submit')return;
  window.__T9_PREPARE_LAYOUT__=function(){
    var card=form.closest('.template9__card'),slot=button.closest('.template9__action-slot');
    if(!card||!slot)return '1';
    var action=button.hidden?slot.querySelector('[data-template7-creating]'):button;
    if(!action)return '1';
    return ['1',window.innerWidth,window.innerHeight,card.offsetTop,card.querySelector('h1'),card.querySelector('.template9__subtitle'),action].map(function(value){
      return typeof value==='object'?Math.round(value.getBoundingClientRect().height*10):value;
    }).join('-');
  };
  if(window.__T7_RUNTIME_READY__===false)button.disabled=false;
  if(!viewport)return;
  var frame;
  function fitForm(){
    var field=document.activeElement;
    if(!form.contains(field)||!field.matches('input')||viewport.scale!==1||viewport.width>900){
      root.style.removeProperty('--t9-visible-height');
      root.style.removeProperty('--t9-visible-top');
      return;
    }
    root.style.setProperty('--t9-visible-height',viewport.height+'px');
    root.style.setProperty('--t9-visible-top',viewport.offsetTop+'px');
    var bounds=wrap.getBoundingClientRect();
    var hiddenButton=button.getBoundingClientRect().bottom-bounds.bottom+8;
    var spaceAboveField=field.getBoundingClientRect().top-bounds.top-8;
    if(hiddenButton>0&&spaceAboveField>0)wrap.scrollTop+=Math.min(hiddenButton,spaceAboveField);
  }
  function scheduleFit(){cancelAnimationFrame(frame);frame=requestAnimationFrame(fitForm)}
  form.addEventListener('focusin',scheduleFit);
  form.addEventListener('focusout',scheduleFit);
  viewport.addEventListener('resize',scheduleFit);
  viewport.addEventListener('scroll',scheduleFit);
})();</script>`;

// components/public-landing/template9Css.ts
var TEMPLATE9_CSS = `
[data-template11-credentials][hidden],.template9 [data-template7-form][hidden]{display:none}
[data-template11-credentials]{display:grid;gap:14px;text-align:left}
[data-template11-credentials] h2{font-size:1.3rem;text-align:center;color:#fff;margin:0 0 4px}
.template11__credential{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 8px;align-items:center}
.template11__credential label{grid-column:1/-1;font-size:.85rem;color:#fff}
.template11__credential button{min-height:44px;padding:0 10px;border:1px solid #ffffff44;border-radius:8px;background:#ffffff0c;color:#fff;font:inherit;font-size:.8rem}
[data-template11-whatsapp]{display:flex;align-items:center;justify-content:center;text-decoration:none}
.template9,.template9 *{box-sizing:border-box}
.template9{position:fixed;inset:0;top:var(--t9-visible-top,0);height:100%;height:var(--t9-visible-height,100dvh);display:flex;flex-direction:column;padding-bottom:env(safe-area-inset-bottom);background:var(--t9-deep);font:16px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#fff;isolation:isolate}
.template9 [hidden]{display:none!important}
.template9 button{font-family:inherit;cursor:pointer}
.template9 input,.template9 .template9__cta,.template9__cookies button[data-template9-cookie-dismiss]{font-family:Arial,sans-serif}
.template9__background,.template9__overlay{position:absolute;inset:0;pointer-events:none;z-index:-1}
.template9__background{background:radial-gradient(130% 90% at 50% 6%,var(--t9-background-glow,color-mix(in srgb,var(--t9-primary) 34%,transparent)) 0%,var(--t9-background-mid,color-mix(in srgb,var(--t9-primary) 25%,var(--t9-deep))) 40%,var(--t9-background-low,color-mix(in srgb,var(--t9-primary) 8%,var(--t9-deep))) 70%,var(--t9-deep) 100%)}
.template9__overlay{background:radial-gradient(120% 90% at 50% 15%,var(--t9-overlay-glow,color-mix(in srgb,var(--t9-primary) 26%,transparent)),transparent 55%),radial-gradient(90% 60% at 50% 50%,color-mix(in srgb,var(--t9-deep) 50%,transparent),transparent 70%),linear-gradient(180deg,color-mix(in srgb,var(--t9-deep) 74%,transparent),color-mix(in srgb,var(--t9-deep) 90%,transparent))}
/* The notice takes its actual height in the layout; it never covers the form/footer. */
.template9__wrap{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:safe center;padding:max(22px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) 20px max(20px,env(safe-area-inset-left));overflow-y:auto;scroll-padding-block:16px}
.template9__card{flex-shrink:0;width:100%;max-width:400px;background:linear-gradient(180deg,var(--t9-card-top,color-mix(in srgb,var(--t9-primary) 9%,#140c24)),var(--t9-card-bottom,color-mix(in srgb,var(--t9-deep) 94%,#201330)));backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid color-mix(in srgb,var(--t9-secondary) 35%,transparent);border-radius:24px;padding:calc(32px - 32px * (var(--t9-logo-scale,1) - 1)) 26px calc(26px - 20px * (var(--t9-logo-scale,1) - 1));box-shadow:0 24px 70px #0009,0 0 0 1px #ffffff0a inset,0 0 60px color-mix(in srgb,var(--t9-primary) 25%,transparent);text-align:center;animation:t9-in .5s cubic-bezier(.16,1,.3,1) both}
.template9__logo{width:calc(220px * var(--t9-logo-scale,1));max-width:100%;height:calc(110px * var(--t9-logo-scale,1));margin:0 auto 18px;display:block;object-fit:contain}
.template9 h1{font-size:27px;line-height:1.15;font-weight:800;letter-spacing:-.5px;text-wrap:balance;margin:0 0 8px;overflow-wrap:anywhere}
.template9 h1 b{background:linear-gradient(90deg,var(--t9-secondary),var(--t9-highlight));background-clip:text;-webkit-background-clip:text;color:transparent}
.template9__subtitle{font-size:15px;color:var(--t9-subtitle,color-mix(in srgb,var(--t9-highlight) 22%,#c8bde0));line-height:1.4;margin:0 0 calc(24px - 24px * (var(--t9-logo-scale,1) - 1))}
.template9 input{width:100%;height:54px;font-size:17px;padding:16px 18px;border-radius:14px;border:1.5px solid color-mix(in srgb,var(--t9-secondary) 30%,transparent);background:var(--t9-input,#0a051499);color:#fff;outline:none;transition:border-color .2s,box-shadow .2s;-webkit-appearance:none}
.template9 input::placeholder{color:var(--t9-placeholder,#7a6e94)}
.template9 input:focus{border-color:var(--t9-secondary);box-shadow:0 0 0 4px color-mix(in srgb,var(--t9-secondary) 18%,transparent)}
.template9__phone-label{display:block;font-size:12px;text-align:left;margin:12px 0 6px}
.template9__email-error:not(:empty){display:block;margin:6px 0 0;color:var(--t9-error-text,#ffc2c2);font-size:12px;text-align:left}
.template9 .template9__cta{width:100%;margin-top:16px;min-height:60px;font-size:18px;font-weight:800;letter-spacing:.3px;line-height:normal;color:var(--t9-cta-foreground,#fff);border:0;border-radius:14px;padding:17px;background:linear-gradient(135deg,var(--t9-primary),var(--t9-cta-end,var(--t9-secondary)));box-shadow:0 10px 30px color-mix(in srgb,var(--t9-primary) 50%,transparent),0 0 20px color-mix(in srgb,var(--t9-secondary) 35%,transparent);transition:transform .12s,box-shadow .2s;animation:t9-glow 2.4s ease-in-out infinite}
@media(hover:hover){.template9__cta:hover:not(:disabled),.template9__cookies button[data-template9-cookie-dismiss]:hover{--t9-cta-end:var(--t9-cta-hover,var(--t9-secondary))}}
.template9__cta:active{transform:scale(.97)}
.template9__cta[disabled]{cursor:default;animation:none}
.template9__cta[aria-busy=true]{opacity:.75}
.template9__trust{margin:calc(18px - 16px * (var(--t9-logo-scale,1) - 1)) 0 0;font-size:12.5px;color:var(--t9-muted,#9d90ba);letter-spacing:.2px}
.template9__error{margin:14px 0 0;font-size:13.5px;color:var(--t9-error-text,#ffc2c2);background:var(--t9-error-fill,#ff40401a);border:1px solid var(--t9-error-border,#ff5a5a57);border-radius:12px;padding:10px 13px;line-height:1.35;text-align:left}
.template9__sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.template9__footer{flex-shrink:0;width:100%;max-width:460px;margin:calc(22px - 20px * (var(--t9-logo-scale,1) - 1)) auto 0;padding:0 8px;text-align:center}
.template9__footer nav{display:flex;flex-wrap:wrap;gap:0 8px;justify-content:center;margin-bottom:6px}
.template9__footer a{color:var(--t9-link,#b49ad6);font-size:11.5px;font-weight:600;text-decoration:underline;background:transparent;border:0;padding:0}
.template9__footer nav a{padding:9px 6px;min-height:40px;display:inline-flex;align-items:center;line-height:1}
.template9__footer p{font-size:10.5px;line-height:1.4;color:var(--t9-muted,#988cb3);margin:3px 0}
.template9__cookies{position:relative;flex-shrink:0;margin:0 max(12px,env(safe-area-inset-right)) 12px max(12px,env(safe-area-inset-left));z-index:3;display:flex;gap:10px;align-items:center;justify-content:center;background:var(--t9-surface,color-mix(in srgb,var(--t9-primary) 8%,#120a22));border:1px solid color-mix(in srgb,var(--t9-secondary) 45%,transparent);border-radius:14px;padding:11px 14px;font-size:13px;line-height:1.4;color:#f4ecff;box-shadow:0 12px 34px #0009}
.template9__cookies span{flex:0 1 auto;min-width:0}
.template9__cookies a{color:var(--t9-highlight);font-size:inherit;font-weight:700;text-decoration:underline;background:none;border:0;padding:0}
.template9__cookies button[data-template9-cookie-dismiss]{flex:none;min-height:44px;font-size:13px;font-weight:800;color:var(--t9-cta-foreground,#fff);border:0;border-radius:10px;padding:9px 18px;background:linear-gradient(135deg,var(--t9-primary),var(--t9-cta-end,var(--t9-secondary)))}
.template9 button:focus-visible,.template9 a:focus-visible{outline:2px solid var(--t9-highlight);outline-offset:3px}
.template9--preview{position:relative;width:100%;height:100dvh;min-height:0}
.template9--preview .template9__card,.template9--preview .template9__cta{animation:none}
.template9--preview a{pointer-events:none}
@keyframes t9-in{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}
@keyframes t9-glow{0%,100%{box-shadow:0 10px 30px color-mix(in srgb,var(--t9-primary) 50%,transparent),0 0 18px color-mix(in srgb,var(--t9-secondary) 30%,transparent)}50%{box-shadow:0 10px 34px color-mix(in srgb,var(--t9-primary) 62%,transparent),0 0 30px color-mix(in srgb,var(--t9-secondary) 50%,transparent)}}
@media(max-width:380px){.template9__card{padding:26px 20px 22px}.template9 h1{font-size:24px}}
@media(max-width:599px) and (max-height:740px){
  .template9__wrap{padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) 14px max(14px,env(safe-area-inset-left))}
  .template9__card{padding:calc(20px - 20px * (var(--t9-logo-scale,1) - 1)) 20px calc(18px - 20px * (var(--t9-logo-scale,1) - 1))}.template9__logo{width:calc(180px * var(--t9-logo-scale,1));height:calc(70px * var(--t9-logo-scale,1));margin-bottom:12px}
  .template9 h1{font-size:24px}.template9__subtitle{font-size:14px;margin-bottom:calc(16px - 12px * (var(--t9-logo-scale,1) - 1))}
  .template9 input{height:48px;padding:12px 14px}.template9 .template9__cta{min-height:50px;padding:13px;margin-top:12px;font-size:16px}
  .template9__trust{font-size:11.5px;margin-top:calc(12px - 8px * (var(--t9-logo-scale,1) - 1))}.template9__footer{margin-top:calc(12px - 12px * (var(--t9-logo-scale,1) - 1));padding:0 4px}
  .template9__footer nav{gap:0 4px;margin-bottom:3px}.template9__footer nav button{font-size:10.5px;min-height:36px;padding:8px 4px}
  .template9__footer p{font-size:10px;line-height:1.35}.template9__footer p a{font-size:inherit}
  .template9__cookies{font-size:11.5px;padding:9px 10px;gap:8px}
  .template9__cookies button[data-template9-cookie-dismiss]{font-size:12px;padding:9px 12px}
}
@media(max-width:599px) and (max-height:660px){
  .template9__wrap{padding-top:max(8px,env(safe-area-inset-top));padding-bottom:8px}
  .template9__card{padding:calc(12px - 16px * (var(--t9-logo-scale,1) - 1)) 16px}.template9__logo{width:calc(160px * var(--t9-logo-scale,1));height:calc(56px * var(--t9-logo-scale,1));margin-bottom:calc(6px - 12px * (var(--t9-logo-scale,1) - 1))}
  .template9 h1{font-size:22px;margin-bottom:6px}.template9__subtitle{font-size:13px;margin-bottom:8px}
  .template9 input{height:44px;padding:10px 12px;font-size:16px}.template9__phone-label{font-size:11px;margin-top:8px;margin-bottom:4px}
  .template9 .template9__cta{min-height:46px;margin-top:8px;padding:12px}.template9__trust{font-size:10.5px;margin-top:calc(8px - 8px * (var(--t9-logo-scale,1) - 1))}
  .template9__footer{margin-top:6px}.template9__footer p{font-size:9.5px;line-height:1.3;margin:2px 0}
  .template9__footer nav{gap:0}.template9__footer nav a{font-size:10px;min-height:28px;padding:6px 3px}
  .template9__cookies{font-size:10.5px;line-height:1.35;margin-bottom:6px}
}
@media(max-height:480px) and (min-width:600px){
  .template9__wrap{flex-direction:row;gap:24px;justify-content:center;padding-top:max(4px,env(safe-area-inset-top));padding-bottom:4px}.template9__card{max-width:320px;padding:calc(4px - 4px * (var(--t9-logo-scale,1) - 1)) 16px}
  .template9__logo{width:calc(120px * var(--t9-logo-scale,1));height:calc(38px * var(--t9-logo-scale,1));margin-bottom:calc(4px - 8px * (var(--t9-logo-scale,1) - 1))}
  .template9 h1{font-size:22px;margin-bottom:calc(6px - 4px * (var(--t9-logo-scale,1) - 1))}.template9__subtitle{font-size:13px;margin-bottom:calc(8px - 8px * (var(--t9-logo-scale,1) - 1))}
  .template9 input{height:44px;padding:10px 12px;font-size:16px}.template9__phone-label{font-size:11px;margin:8px 0 4px}
  .template9 .template9__cta{min-height:46px;margin-top:8px;padding:12px;font-size:16px}.template9__trust{font-size:10.5px;margin-top:calc(8px - 8px * (var(--t9-logo-scale,1) - 1))}
  .template9__footer{max-width:360px;margin:0}.template9__cookies{font-size:11px}
}
@media(min-width:600px) and (min-height:481px) and (max-height:740px){
  .template9__wrap{padding-bottom:12px}
  .template9__card{padding-top:calc(32px - 36px * (var(--t9-logo-scale,1) - 1));padding-bottom:calc(26px - 28px * (var(--t9-logo-scale,1) - 1))}
  .template9__logo{height:calc(84px * var(--t9-logo-scale,1));margin-bottom:12px}
  .template9__footer{max-width:560px;margin-top:calc(12px / var(--t9-logo-scale,1))}
  .template9__footer nav{margin-bottom:3px}.template9__footer nav a{min-height:28px;padding:7px 6px}
  .template9__footer p{font-size:10px;line-height:1.4}
  .template9__footer p a{font-size:inherit}
}
/* Full-width gallery composition. The public page/editor retain their legal content. */
.template9--gallery .template9__wrap{padding:24px 16px 100px;justify-content:flex-start;overflow:hidden}
.template9--gallery .template9__card{padding:20px 18px calc(16px - 8px * (var(--t9-logo-scale,1) - 1));border-radius:22px}
.template9--gallery .template9__logo{width:calc(220px * var(--t9-logo-scale,1));height:calc(96px * var(--t9-logo-scale,1));margin-bottom:14px}
.template9--gallery h1{font-size:24px;margin-bottom:6px}
.template9--gallery .template9__subtitle{font-size:14px;margin-bottom:18px}
.template9--gallery input{height:44px;padding:12px 14px;font-size:15px;border-radius:11px}
.template9--gallery .template9__cta{min-height:48px;font-size:16px;padding:13px;margin-top:12px;border-radius:11px;animation:none}
.template9--gallery .template9__trust{font-size:11px;margin-top:12px}
.template9--gallery .template9__footer,.template9--gallery .template9__cookies,.template9--gallery .template9__phone-label,.template9--gallery [data-template7-whatsapp]{display:none}
@media(prefers-reduced-motion:reduce){.template9__card,.template9__cta{animation:none}}

/* The form and the gateway use the same geometry, including the optional row. */
.template9--continuity{--t9-field-size:54px;--t9-row-gap:32px;--t9-action-size:60px}
.template9--continuity .template9__card{animation:none}
.template9 [data-template11-credentials] .template11__help{margin:10px 0 0;font-size:13px}
.template9--continuity .template9__subtitle{min-block-size:1.4em}
.template9--continuity .template9__phone-slot{display:flex;flex-direction:column;justify-content:flex-end;min-height:calc(var(--t9-field-size) + var(--t9-row-gap))}
.template9--continuity .template9__phone-label{margin:0 0 6px}
.template9--continuity .template9__action-slot{display:flow-root}
.template9--continuity .template9__cta{min-height:var(--t9-action-size)}
.template9--continuity .template9__action-slot [data-template7-creating]{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:var(--t9-action-size);margin-top:16px;padding:4px 0!important;font-size:16px}
.template9--continuity [data-template7-creating] .entry-progress{margin-top:0!important}
.template9--continuity .template9__trust{min-height:2.8em;line-height:1.4}
@media(max-width:360px){.template9--continuity .template9__card h1{min-block-size:2.3em}}
@media(max-width:599px) and (max-height:740px){
  .template9--continuity{--t9-field-size:48px;--t9-action-size:50px}
  .template9--continuity .template9__action-slot [data-template7-creating]{margin-top:12px}
}
@media(max-width:599px) and (max-height:660px),(max-height:480px) and (min-width:600px){
  .template9--continuity{--t9-field-size:44px;--t9-row-gap:25px;--t9-action-size:46px}
  .template9--continuity .template9__action-slot [data-template7-creating]{margin-top:8px}
}
`;

// components/public-landing/template7ResourceWarmup.ts
function buildTemplate7ResourceWarmup(gatewayOrigin, chatOrigin = process.env.INTERNAL_CHAT_ORIGIN || "", selectedGateway = false) {
  void chatOrigin;
  const origins = {};
  for (const [key, value] of [["gateway", gatewayOrigin]]) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:" && !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash) origins[key] = url.origin;
    } catch {
    }
  }
  if (!origins.gateway && !selectedGateway) return "";
  const settings = JSON.stringify(origins).replaceAll("<", "\\u003c");
  return `<script data-template7-resources>(function(){
    var cfg=${settings};
    function warm(selectedOrigin){
      if(window.__TEMPLATE7_REENTRY_PENDING__)return;
      try {
        var origin=selectedOrigin||cfg.gateway;
        if(origin){
          var parsed=new URL(origin);if(parsed.protocol!=="https:")return;origin=parsed.origin;
          window.__T7_GATEWAY_WARM__=window.__T7_GATEWAY_WARM__||{};
          if(!window.__T7_GATEWAY_WARM__[origin])window.__T7_GATEWAY_WARM__[origin]=fetch(origin+"/api/preparations/warm",{mode:"no-cors",credentials:"omit",cache:"no-store"}).catch(function(){});
        }
      }catch(e){}
    }
    window.__T7_WARM_RESOURCES__=warm;
    function intent(event){
      var target=event.target;
      if(target&&target.closest&&target.closest('[data-template7-form]'))warm(window.__T7_SELECTED_GATEWAY__);
    }
    // Optional gateway work starts only when the visitor interacts with the form.
    // Discovery/paint, PageView and typing never wait for this work.
    document.addEventListener("focusin",intent,{passive:true});
    document.addEventListener("input",intent,{passive:true});
    document.addEventListener("pointerdown",intent,{passive:true});
  })();</script>`;
}

// lib/landing/phoneCachePolicy.ts
function canUseCachedLandingPhone(data, now = Date.now()) {
  if (!data?.phone) return false;
  if (["fair", "weighted_quota"].includes(String(data.gerenciaSelectionMode ?? "").toLowerCase()) || String(data.phoneMode ?? "").toLowerCase() === "fair") return false;
  const refreshedAt = data.cacheRefreshedAt ? Date.parse(String(data.cacheRefreshedAt)) : 0;
  return Boolean(refreshedAt && now - refreshedAt <= 9e4);
}

// lib/landing/landingPhoneRequest.client.ts
function installLandingPhoneRequests(cachePolicy) {
  const host = window;
  if (host.__PUBLIC_LANDING_PHONE_CLIENT__?.version === 2) return host.__PUBLIC_LANDING_PHONE_CLIENT__;
  const records = /* @__PURE__ */ Object.create(null);
  const promises = host.__PUBLIC_LANDING_PHONE_PROMISES = host.__PUBLIC_LANDING_PHONE_PROMISES || {};
  function reset(slug) {
    if (!records[slug]?.settled) return false;
    delete records[slug];
    delete promises[slug];
    return true;
  }
  function request(config, retrySettledFailure = false) {
    const slug = config.slug;
    if (records[slug]) {
      if (!retrySettledFailure || !records[slug].settled || records[slug].result?.outcome === "ready") return records[slug];
      reset(slug);
    }
    const record = { settled: false };
    records[slug] = record;
    const previous = promises[slug];
    const initial = config.initialPhone;
    const initialFresh = cachePolicy(initial);
    record.navigation_id = host.__ENTRY_FUNNEL_NAVIGATION__?.id;
    let pending;
    if (previous && typeof previous.then === "function") {
      record.legacy = true;
      pending = Promise.resolve(previous).then((data) => data && typeof data === "object" && "phone" in data && data.phone ? { outcome: "ready", data } : { outcome: "legacy_unknown", data: null }, () => ({ outcome: "legacy_unknown", data: null }));
    } else if (initialFresh) {
      pending = Promise.resolve({ outcome: "ready", data: initial });
    } else if (!slug || !config.supabaseUrl || !config.supabaseAnonKey) {
      pending = Promise.resolve({ outcome: "unconfigured", data: null });
    } else {
      const started = Date.now();
      record.started_at = started;
      try {
        if (crypto.randomUUID) record.request_id = crypto.randomUUID();
        else {
          const bytes = crypto.getRandomValues(new Uint8Array(16));
          bytes[6] = bytes[6] & 15 | 64;
          bytes[8] = bytes[8] & 63 | 128;
          const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
          record.request_id = hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" + hex.slice(16, 20) + "-" + hex.slice(20);
        }
      } catch {
      }
      const headers = { apikey: config.supabaseAnonKey, Authorization: "Bearer " + config.supabaseAnonKey };
      if (record.request_id) headers["x-entry-request-id"] = record.request_id;
      pending = Promise.resolve().then(() => fetch(config.supabaseUrl.replace(/\/+$/, "") + "/functions/v1/landing-phone?name=" + encodeURIComponent(slug), {
        method: "GET",
        headers,
        cache: "default",
        keepalive: true
      })).then(async (response) => {
        const server_timings = {};
        const timing = response.headers?.get("server-timing") || "";
        if (timing.length <= 2048) for (const part of timing.split(",")) {
          const match = /^\s*phone-(owner|plan|cache|select|total);dur=([0-9]+(?:\.[0-9]+)?)\s*$/.exec(part);
          if (match && Number(match[2]) <= 864e5) server_timings["phone_" + match[1]] = Math.round(Number(match[2]));
        }
        const measured = { status: response.status, server_timings };
        if (!response.ok) {
          const outcome = response.headers?.get("x-landing-phone-outcome");
          return { ...measured, outcome: outcome === "no_phones" || outcome === "no_assignments" ? "empty" : "http_error", data: null };
        }
        try {
          const data = await response.json();
          if (!data || typeof data !== "object" || Array.isArray(data)) return { ...measured, outcome: "invalid_response", data: null };
          return { ...measured, outcome: "phone" in data && data.phone ? "ready" : "empty", data };
        } catch {
          return { ...measured, outcome: "invalid_response", data: null };
        }
      }, () => ({ outcome: "network_error", data: null })).then((result) => ({ ...result, duration_ms: Math.max(0, Date.now() - started) }));
    }
    record.promise = pending.then((result) => {
      record.result = { ...result, completed_at: Date.now() };
      record.settled = true;
      return record.result;
    });
    if (!previous) promises[slug] = record.promise.then((result) => result.outcome === "ready" ? result.data : null);
    return record;
  }
  function wait(record, milliseconds) {
    return new Promise((resolve) => {
      const timer = window.setTimeout(() => resolve({ outcome: "timeout", data: null }), milliseconds);
      record.promise.then((result) => {
        window.clearTimeout(timer);
        resolve(result);
      });
    });
  }
  const client = { version: 2, request, reset, wait };
  host.__PUBLIC_LANDING_PHONE_CLIENT__ = client;
  return client;
}
function buildLandingPhoneRequestFactoryScript() {
  return "(function(){var __name=function(fn){return fn;};return function(){return (" + installLandingPhoneRequests.toString() + ")(" + canUseCachedLandingPhone.toString() + ");};})()";
}

// components/public-landing/PhonePrewarmScript.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function escapeScriptJson(value) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    switch (character) {
      case "<":
        return "\\u003c";
      case ">":
        return "\\u003e";
      case "&":
        return "\\u0026";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        return character;
    }
  });
}
function PhonePrewarmScript({ slug, initialPhone }) {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!baseUrl || !anonKey || !slug) return null;
  const script = `
    (function () {
      try {
        (${buildLandingPhoneRequestFactoryScript()})().request(${escapeScriptJson({ slug, supabaseUrl: baseUrl, supabaseAnonKey: anonKey, initialPhone: initialPhone ?? null })});
      } catch (e) {}
    })();
  `;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { dangerouslySetInnerHTML: { __html: script } });
}

// ../supabase/functions/_shared/landing-meta-matrix.ts
function publicLandingMetaRules(value) {
  if (!value?.purchaseOptions) return value;
  const { purchaseOptions: _purchaseOptions, ...rules } = value;
  return Object.keys(rules).length ? rules : void 0;
}

// components/public-landing/trackingScriptHelpers.ts
var PHONE_NORMALIZER_BODY = String.raw`
  var digits = String(raw || "").replace(/\D+/g, "");
  var countryCallingCode = String(rawCountryCallingCode || "").replace(/\D+/g, "");
  if (!digits) return "";
  if (digits.indexOf("00") === 0) digits = digits.slice(2);
  if (countryCallingCode && digits.indexOf(countryCallingCode) === 0) return digits;

  var national = digits.replace(/^0+/, "");
  if (countryCallingCode === "54") {
    national = national.replace(/^15/, "");
    return national.length === 10 ? "54" + national : digits;
  }
  if (countryCallingCode === "595") {
    return national.length === 9 ? "595" + national : digits;
  }
  return digits;
`;
function buildPhoneNormalizerScript(functionName = "normalizePhone") {
  if (!/^[A-Za-z_$][\w$]*$/.test(functionName)) {
    throw new Error("Invalid phone normalizer function name");
  }
  return `function ${functionName}(raw, rawCountryCallingCode) {${PHONE_NORMALIZER_BODY}}`;
}

// lib/meta/ebpAssetManifest.ts
var META_EBP_COLLECTOR_URL = "/vendor/atrio-meta-click/v1/collect-click-id.313adead513e2b9aab4f3efb.js";

// components/public-landing/template4Motion.ts
var TEMPLATE4_BUBBLE_MOTION_CSS = String.raw`
.template4__bubble {
  position: relative;
  align-self: flex-start;
  width: fit-content;
  max-width: 82%;
  flex-shrink: 0;
  overflow-wrap: anywhere;
  padding: calc(8px * var(--template4-fit, 0.6)) calc(13px * var(--template4-fit, 0.6)) calc(30px * var(--template4-fit, 0.6));
  font-size: calc(31px * var(--template4-fit, 0.6));
  transform-origin: left bottom;
  animation: template4BubbleReveal 360ms cubic-bezier(0.16, 1, 0.3, 1) both;
}
.template4__bubble p { margin: 0; font-size: inherit; line-height: 1.38; }
.template4__bubble ul {
  list-style: none;
  margin: calc(8px * var(--template4-fit, 0.6)) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: calc(6px * var(--template4-fit, 0.6));
}
.template4__bubble li { font-size: calc(28px * var(--template4-fit, 0.6)); line-height: 1.34; }
.template4__bubble [data-template4-message-time] {
  position: absolute;
  right: calc(11px * var(--template4-fit, 0.6));
  bottom: calc(4px * var(--template4-fit, 0.6));
  font-size: calc(20px * var(--template4-fit, 0.6));
  line-height: 1;
}
.template4__bubble--delay-1 { animation-delay: 1s; }
.template4__bubble--delay-2 { animation-delay: 2s; }
.template4__bubble--delay-3 { animation-delay: 3s; }
@keyframes template4BubbleReveal {
  from { opacity: 0; transform: scale(0); }
  to { opacity: 1; transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .template4__bubble { animation: none; }
}
`;

// ../supabase/functions/_shared/landing-template.ts
function usesAtrioTemplate(template) {
  return template === 7 || template === 8 || template === 9;
}

// components/public-landing/PublicLandingRuntimeScript.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var SOCIAL_PROOF_ITEMS = [
  { quote: "Muy buena atencion, me respondieron al toque \u{1F64C}", name: "Nico R." },
  { quote: "Me guiaron con paciencia y buena onda \u2705", name: "Juan P." },
  { quote: "Todo super claro, sin vueltas y rapido \u{1F4AC}", name: "Mica F." },
  { quote: "Atencion de diez, se nota que estan atentos \u{1F91D}", name: "Seba L." },
  { quote: "Respondieron enseguida y me ayudaron con todo \u26A1", name: "Romi D." },
  { quote: "Muy buena predisposicion desde el primer mensaje \u{1F64F}", name: "Lau T." },
  { quote: "Me explicaron todo facil y con mucha claridad \u2728", name: "Dario C." },
  { quote: "Da confianza cuando te responden tan rapido \u{1F4F2}", name: "Cami V." },
  { quote: "Excelente trato, muy humanos para atender \u{1F60A}", name: "Pablo M." },
  { quote: "Me senti bien acompa\xF1ado en todo momento \u{1F64C}", name: "Gise A." },
  { quote: "Rapidos, claros y muy atentos \u2705", name: "Fede L." },
  { quote: "La atencion fue simple y re amable \u{1F4AC}", name: "Sofi B." },
  { quote: "Siempre contestan con buena onda \u{1F91D}", name: "Tomi A." },
  { quote: "Me resolvieron la consulta en minutos \u26A1", name: "Vale M." },
  { quote: "Muy prolijos para explicar cada paso \u2728", name: "Leo C." },
  { quote: "Atencion cercana, nada robotica \u{1F60A}", name: "Flor G." },
  { quote: "Te responden rapido y van al punto \u{1F4F2}", name: "Maxi N." },
  { quote: "Buena energia y mucha predisposicion \u{1F64F}", name: "Agus R." },
  { quote: "Todo facil desde el primer WhatsApp \u2705", name: "Dani P." },
  { quote: "Me gusto la claridad con la que atienden \u{1F4AC}", name: "Juli S." },
  { quote: "Super atentos, se nota el compromiso \u{1F64C}", name: "Mati V." },
  { quote: "Muy buena respuesta, cero vueltas \u26A1", name: "Carla D." },
  { quote: "Atencion amable y bien organizada \u{1F91D}", name: "Lucas E." },
  { quote: "Me ayudaron rapido y con paciencia \u{1F60A}", name: "Meli Q." },
  { quote: "Siempre atentos a cada mensaje \u{1F4F2}", name: "Nacho T." },
  { quote: "Muy claro todo, excelente predisposicion \u2728", name: "Ana K." },
  { quote: "Se nota que hay equipo atras respondiendo \u{1F64C}", name: "Bruno F." },
  { quote: "Buena atencion y seguimiento constante \u2705", name: "Rocio L." },
  { quote: "Responden rapido y con trato cordial \u{1F4AC}", name: "Marcos H." },
  { quote: "Todo ordenado, claro y muy humano \u{1F91D}", name: "Pau M." }
];
var META_PARAM_BUILDER_PUBLIC_PATH = "/vendor/meta-capi-param-builder/1.3.1/clientParamBuilder.bundle.js";
function escapeScriptJson2(value) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    switch (character) {
      case "<":
        return "\\u003c";
      case ">":
        return "\\u003e";
      case "&":
        return "\\u0026";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        return character;
    }
  });
}
function buildRuntimeConfig({ slug, config, engine = "constructor", apiBase = "/api", assetBase = "" }) {
  const runtimeConfig = {
    slug,
    engine,
    apiBase,
    assetBase,
    automaticLandingSelection: engine === "classic",
    landingId: config.id,
    landingName: config.name,
    ...config.whatsappPilotDiagnostics === true ? { whatsappPilotDiagnostics: true } : {},
    ...config.whatsappPilotDiagnostics === true ? { metaMatrix: publicLandingMetaRules(config.tracking?.metaMatrix) } : {},
    pixelId: String(config.tracking?.pixelId || "").trim(),
    storageNamespace: `landing-builder:${String(config.tracking?.pixelId || "").replace(/\D+/g, "") || "no-pixel"}:${slug}`,
    postUrl: config.tracking?.postUrl || "",
    landingTag: config.tracking?.landingTag || "LP",
    sendContactPixel: config.tracking?.sendContactPixel !== false,
    ctaMetaEvent: usesAtrioTemplate(Number(config.layout?.template)) || config.layout?.template === 11 ? config.tracking?.ctaMetaEvent === "CompleteRegistration" ? "CompleteRegistration" : "Lead" : null,
    ctaDestination: config.layout?.template === 7 ? "atrio" : "whatsapp",
    targetProvider: config.tracking?.target_provider === "multi_skin" ? "multi_skin" : config.tracking?.target_provider === "ases_del_norte" ? "ases_del_norte" : config.tracking?.target_provider === "ganamos_net" ? "ganamos_net" : "rey_de_ases",
    skinCode: config.tracking?.skin_code || "",
    atrioRedirectUrl: config.tracking?.atrioRedirectUrl || "",
    atrioClientId: config.tracking?.atrioClientId || "",
    atrioId: config.tracking?.atrioId || "",
    atrioSlug: config.tracking?.atrioSlug || "",
    phoneCountryCode: config.tracking?.phoneCountryCode || "54",
    workspaceCurrency: String(config.workspaceCurrency || config.tracking?.workspaceCurrency || config.tracking?.currency || "ARS").trim().toUpperCase(),
    ctaText: config.content?.ctaText || "\xA1Contactar ya!",
    template: config.layout?.template || 1,
    template7Whatsapp: config.template7Capture?.whatsapp === true,
    phoneSelectionMode: config.phoneSelection?.mode || "",
    backgroundMode: config.background?.mode || "",
    metaIpCollectorUrl: process.env.NEXT_PUBLIC_META_IP_COLLECTOR_URL || "",
    metaParamBuilderSrc: assetBase + META_PARAM_BUILDER_PUBLIC_PATH,
    metaEbpCollectorSrc: assetBase + META_EBP_COLLECTOR_URL,
    whatsappPrefillText: config.interactions?.enabled && config.interactions.whatsappPrefillText ? config.interactions.whatsappPrefillText : "",
    leadCapture: {
      enabled: config.layout?.template !== 10 && config.leadCapture?.enabled === true,
      title: config.leadCapture?.title || "Desbloque\xE1 atenci\xF3n personalizada",
      description: config.leadCapture?.description || "Complet\xE1 tus datos o segu\xED directo a WhatsApp.",
      fields: {
        firstName: config.leadCapture?.fields?.firstName === true,
        lastName: config.leadCapture?.fields?.lastName === true,
        phone: config.leadCapture?.fields?.phone === true,
        email: config.leadCapture?.fields?.email === true
      }
    },
    emailCapture: { enabled: config.emailCapture?.enabled === true },
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
    socialProofItems: SOCIAL_PROOF_ITEMS
  };
  return runtimeConfig;
}
function PublicLandingRuntimeScript(props) {
  const runtimeConfig = buildRuntimeConfig(props);
  const bootstrap = `window.__PUBLIC_LANDING_RUNTIME_CONFIG__=${escapeScriptJson2(runtimeConfig)};`;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("script", { dangerouslySetInnerHTML: { __html: bootstrap } });
}

// components/public-landing/publicLandingRuntimeAsset.generated.json
var publicLandingRuntimeAsset_generated_default = {
  name: "landing-a01c3e93b6db24bfd24a4b10.js"
};

// components/public-landing/publicLandingStyleAsset.generated.json
var publicLandingStyleAsset_generated_default = {
  name: "landing-ca49988fe2d14fb8610c8c72.css"
};

// components/public-landing/publicLandingFavicon.generated.json
var publicLandingFavicon_generated_default = {
  name: "landingbuilder-favicon-62c5fff643c37fc59332f6cd.svg"
};

// components/public-landing/publicLandingFavicon.ts
var PUBLIC_LANDING_FAVICON_LINK = `<link rel="icon" type="image/svg+xml" sizes="any" href="/public-assets/template-entry/${publicLandingFavicon_generated_default.name}">`;

// components/public-landing/template7BoundedRequest.ts
function buildTemplate7BoundedRequestScript(trackIdentity = false) {
  return `
    if (!window.__T7_FETCH_JSON__) window.__T7_FETCH_JSON__ = function(path, options, milliseconds) {
      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timer, finished = false, rejectRequest, startedAt = Date.now();
      function observeTiming(header) {
        try {
          if (!header || header.length > 2048) return;
          if(window.__entryFunnel) window.__entryFunnel.timings(header);
          else { var early=window.__ENTRY_FUNNEL_EARLY__;if(early){early.timings=early.timings||[];if(early.timings.length<8)early.timings.push(header);} }
        } catch (_) {}
      }
      var request = new Promise(function(resolve, reject) {
        rejectRequest = reject;
        timer = window.setTimeout(function() { cancel('request_timeout'); }, milliseconds);
        var init = Object.assign({}, options, controller ? {signal:controller.signal} : {});
        Promise.resolve().then(function() { return fetch(path, init); }).then(function(response) {
          if (finished) return;
          if (!response || !response.ok) {
            var error = new Error('entry_request_failed');
            error.code = response && response.status === 429 ? 'rate_limited' : 'network_error';
            error.status = response && response.status;
            throw error;
          }
          try { if (path === '/api/template7/destination') observeTiming(response.headers.get('server-timing')); } catch (_) {}
          return response.json();
        }).then(function(data) {
          if (finished) return;
          ${trackIdentity ? "if(path === '/api/client-identity/bootstrap') observeTiming('t7-identity-bootstrap;dur='+Math.max(0,Date.now()-startedAt));" : ""}
          finished = true; window.clearTimeout(timer); resolve(data);
        }, function(error) {
          if (finished) return;
          finished = true; window.clearTimeout(timer); reject(error);
        });
      });
      function cancel(code) {
        if (finished) return;
        finished = true; window.clearTimeout(timer);
        if (controller) controller.abort();
        var error = new Error('entry_request_cancelled'); error.code = code || 'request_cancelled'; rejectRequest(error);
      }
      request.cancel = cancel;
      return request;
    };
  `;
}

// components/public-landing/clientIdentityBootstrapScript.ts
function buildClientIdentityBootstrapScript(destination, transport = {}) {
  const apiBase = transport.apiBase || "/api";
  const recoveryKey = JSON.stringify(transport.recoveryNamespace || "template7:identity-recovery:v1");
  const destinationConfig = destination ? JSON.stringify(destination).replace(/[<>&\u2028\u2029]/g, (value) => `\\u${value.charCodeAt(0).toString(16).padStart(4, "0")}`) : "null";
  return `<script>
    ${buildTemplate7BoundedRequestScript(true)}
    window.__LB_BOOTSTRAP_IDENTITY__ = function () {
      if (window.__LB_IDENTITY_INFLIGHT__) return window.__LB_IDENTITY_INFLIGHT__;
      var destination = ${destinationConfig};
      var saved = ""; try { saved = localStorage.getItem(${recoveryKey}) || ""; } catch (e) {}
      var request = window.__T7_FETCH_JSON__(${JSON.stringify(apiBase + "/client-identity/bootstrap")}, {
        method: "POST", credentials: "same-origin", cache: "no-store",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ recovery_token: saved || null })
      }, 5000)
        .then(function (data) {
          if (!data || !data.ok) return false;
          if (typeof data.recovery_token === "string") {
            try { localStorage.setItem(${recoveryKey}, data.recovery_token); } catch(e) {}
          }
          if (destination) {
            return window.__T7_FETCH_JSON__(${JSON.stringify(apiBase + "/template7/destination")}, {
              method: "POST", credentials: "same-origin", cache: "no-store",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ landing_id: destination.landingId, landing_slug: destination.slug })
            }, 12000);
          }
          return window.__T7_FETCH_JSON__(${JSON.stringify(apiBase + "/client-identity/bootstrap")},{method:"POST",credentials:"same-origin",cache:"no-store",headers:{"Content-Type":"application/json"},body:JSON.stringify({verify:true})},5000).then(function(data){return !!(data && data.ok)});
        })
        .catch(function () { return false; });
      if (destination) {
        window.__PUBLIC_LANDING_ATRIO_PROMISES = window.__PUBLIC_LANDING_ATRIO_PROMISES || {};
        window.__PUBLIC_LANDING_ATRIO_PROMISES[destination.slug] = request.then(function (data) {
          if (data && data.entryUnavailable === true) return data;
          return data && (data.atrioClientId || data.atrio_client_id) &&
            (data.atrioId || data.atrio_id) && (data.atrioSlug || data.atrio_slug) ? data : null;
        });
        request = window.__PUBLIC_LANDING_ATRIO_PROMISES[destination.slug].then(function (data) { return !!data; });
      }
      var ready = request.finally(function () { if (window.__LB_IDENTITY_INFLIGHT__ === ready) window.__LB_IDENTITY_INFLIGHT__ = null; });
      window.__LB_IDENTITY_INFLIGHT__ = ready;
      window.__LB_IDENTITY_READY__ = ready;
      return ready;
    };
    window.__LB_IDENTITY_READY__ = window.__LB_BOOTSTRAP_IDENTITY__();
  </script>`;
}

// components/public-landing/publicLandingCss.ts
var PUBLIC_LANDING_CSS = String.raw`
html, body {
  margin: 0;
  min-height: 100%;
  background: #000;
  color: #fff;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

body {
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

*, *::before, *::after {
  box-sizing: border-box;
}

p, h1 {
  margin: 0;
}

img {
  max-width: 100%;
}

button, a {
  -webkit-tap-highlight-color: transparent;
}

.public-privacy-footer {
  position: fixed;
  z-index: 20;
  left: 50%;
  bottom: max(8px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
}

.public-privacy-link {
  appearance: none;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  padding: 5px 9px;
  color: rgba(255, 255, 255, 0.78);
  background: rgba(0, 0, 0, 0.66);
  font: 500 11px/1.2 Arial, Helvetica, sans-serif;
  cursor: pointer;
  backdrop-filter: blur(8px);
}

.public-privacy-link:hover,
.public-privacy-link:focus-visible {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.45);
}

.public-privacy-link:focus-visible,
.public-privacy-dialog__close:focus-visible,
.public-privacy-dialog a:focus-visible {
  outline: 2px solid #25d366;
  outline-offset: 2px;
}

.public-privacy-dialog {
  width: min(92vw, 620px);
  max-height: min(82vh, 720px);
  margin: auto;
  padding: 0;
  overflow: hidden;
  border: 1px solid #343a46;
  border-radius: 16px;
  color: #e8ebf0;
  background: #12151b;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.55);
}

.public-privacy-dialog::backdrop {
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(3px);
}

.public-privacy-dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 20px;
  border-bottom: 1px solid #2a2f39;
}

.public-privacy-dialog__header h2 {
  margin: 0;
  color: #fff;
  font: 700 18px/1.25 Arial, Helvetica, sans-serif;
}

.public-privacy-dialog__close {
  appearance: none;
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  border: 1px solid #3a414d;
  border-radius: 8px;
  color: #d8dde5;
  background: #1b2028;
  font: 400 24px/1 Arial, Helvetica, sans-serif;
  cursor: pointer;
}

.public-privacy-dialog__content {
  max-height: calc(min(82vh, 720px) - 69px);
  padding: 18px 20px 22px;
  overflow-y: auto;
  color: #c9cfd8;
  font: 400 13px/1.55 Arial, Helvetica, sans-serif;
}

.public-privacy-dialog__content p {
  margin: 0 0 13px;
}

.public-privacy-dialog__content strong {
  color: #fff;
}

.public-privacy-dialog__links {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  padding-top: 3px;
}

.public-privacy-dialog__links a {
  color: #67e8a5;
  text-decoration: underline;
  text-underline-offset: 3px;
}

body.public-lead-capture-open {
  overflow: hidden;
}

.public-lead-capture {
  position: fixed;
  z-index: 80;
  inset: 0;
  display: grid;
  place-items: center;
  padding: max(16px, env(safe-area-inset-top)) 16px max(16px, env(safe-area-inset-bottom));
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(7px);
}

.public-lead-capture[hidden] {
  display: none;
}

.public-lead-capture__card {
  position: relative;
  width: min(100%, 430px);
  max-height: min(86vh, 620px);
  overflow-y: auto;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 22px;
  padding: 24px;
  color: #f8fafc;
  background:
    radial-gradient(circle at 18% 0%, rgba(37, 211, 102, 0.18), transparent 36%),
    linear-gradient(180deg, rgba(19, 25, 34, 0.98), rgba(9, 12, 18, 0.98));
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.64);
}

.public-lead-capture__close {
  appearance: none;
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.82);
  background: rgba(255, 255, 255, 0.06);
  font: 400 22px/1 Arial, Helvetica, sans-serif;
  cursor: pointer;
}

.public-lead-capture__card h2 {
  margin: 0;
  padding-right: 34px;
  color: #fff;
  font: 800 22px/1.12 Arial, Helvetica, sans-serif;
  letter-spacing: -0.03em;
}

.public-lead-capture__description {
  margin: 10px 0 0;
  color: rgba(226, 232, 240, 0.78);
  font: 500 13px/1.45 Arial, Helvetica, sans-serif;
}

.public-lead-capture__grid {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.public-lead-capture__field {
  display: grid;
  gap: 6px;
  color: rgba(226, 232, 240, 0.86);
  font: 700 11px/1.2 Arial, Helvetica, sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.public-lead-capture__input {
  width: 100%;
  min-height: 46px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  border-radius: 14px;
  padding: 0 14px;
  color: #fff;
  background: rgba(2, 6, 12, 0.72);
  outline: none;
  font: 600 15px/1 Arial, Helvetica, sans-serif;
}

.public-lead-capture__input::placeholder {
  color: rgba(148, 163, 184, 0.62);
}

.public-lead-capture__input:focus {
  border-color: rgba(37, 211, 102, 0.72);
  box-shadow: 0 0 0 3px rgba(37, 211, 102, 0.16);
}

.public-lead-capture__actions {
  display: grid;
  gap: 10px;
  margin-top: 18px;
}

.public-lead-capture__submit,
.public-lead-capture__skip {
  appearance: none;
  min-height: 46px;
  border-radius: 999px;
  padding: 0 16px;
  font: 800 14px/1 Arial, Helvetica, sans-serif;
  cursor: pointer;
}

.public-lead-capture__submit {
  border: 0;
  color: #04130a;
  background: #25d366;
  box-shadow: 0 14px 30px rgba(37, 211, 102, 0.24);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  animation: publicLeadCapturePulse 2.7s ease-in-out infinite;
}

.public-lead-capture__skip {
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: rgba(226, 232, 240, 0.86);
  background: rgba(255, 255, 255, 0.04);
  text-transform: uppercase;
  letter-spacing: 0.035em;
}

.public-lead-capture__submit:focus-visible,
.public-lead-capture__skip:focus-visible,
.public-lead-capture__close:focus-visible {
  outline: 2px solid #25d366;
  outline-offset: 2px;
}

@media (max-width: 430px), (max-height: 720px) {
  .public-lead-capture {
    align-items: center;
    padding: 10px 10px max(10px, env(safe-area-inset-bottom));
  }

  .public-lead-capture__card {
    width: 100%;
    max-height: min(92svh, 580px);
    border-radius: 18px;
    padding: 16px;
  }

  .public-lead-capture__close {
    top: 9px;
    right: 9px;
    width: 28px;
    height: 28px;
    font-size: 19px;
  }

  .public-lead-capture__card h2 {
    padding-right: 30px;
    font-size: 18px;
    line-height: 1.08;
  }

  .public-lead-capture__description {
    margin-top: 7px;
    font-size: 12px;
    line-height: 1.32;
  }

  .public-lead-capture__grid {
    gap: 7px;
    margin-top: 12px;
  }

  .public-lead-capture__field {
    gap: 4px;
    font-size: 10px;
    letter-spacing: 0.06em;
  }

  .public-lead-capture__input {
    min-height: 40px;
    border-radius: 12px;
    padding-inline: 12px;
    font-size: 14px;
  }

  .public-lead-capture__actions {
    gap: 8px;
    margin-top: 12px;
  }

  .public-lead-capture__submit,
  .public-lead-capture__skip {
    min-height: 40px;
    font-size: 13px;
  }
}

@keyframes publicLeadCapturePulse {
  0%, 100% {
    box-shadow: 0 14px 30px rgba(37, 211, 102, 0.24);
    transform: translateZ(0) scale(1);
  }
  50% {
    box-shadow: 0 16px 36px rgba(37, 211, 102, 0.38);
    transform: translateZ(0) scale(1.015);
  }
}

.public-landing,
.public-landing * {
  box-sizing: border-box;
}

.public-landing {
  color: #fff;
  background: #000;
}

.public-landing button,
.public-landing a,
.public-landing input,
.public-landing textarea,
.public-landing select {
  font: inherit;
}

.public-landing.landing-shell {
  min-height: 100vh;
}

.public-landing .container.background-image {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #000;
}

.public-landing .background-layer {
  position: absolute;
  inset: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-color: #000;
}

.public-landing .background-layer__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.public-landing .overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
}

.public-landing .content {
  position: relative;
  z-index: 1;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: min(100%, 720px);
  padding: 32px 20px max(76px, calc(32px + env(safe-area-inset-bottom)));
}

.public-landing .content .title,
.public-landing .content .subtitle,
.public-landing .content .description {
  width: 100%;
  max-width: min(85vw, 620px);
}

.public-landing .logo {
  width: 200px;
  height: 150px;
  object-fit: contain;
  margin-bottom: 12px;
}

.public-landing .title {
  margin: 10px 0 15px;
  line-height: 1.2;
}

.public-landing .subtitle {
  margin-top: 40px;
  line-height: 1.45;
}

.public-landing .description {
  margin: 35px 0 50px;
  letter-spacing: 0.05em;
}

.public-landing .whatsapp-button {
  position: relative;
  overflow: hidden;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 180px;
  border: none;
  border-radius: 8px;
  padding: 12px 16px;
  margin-top: 25px;
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.public-landing .container.background-image.template1-bottom-layout {
  --cta-thumb-frame-height: 74svh;
  align-items: flex-start;
}

.public-landing .template1-bottom-layout .content {
  min-height: var(--cta-thumb-frame-height);
  justify-content: center;
  padding-bottom: 16px;
}

.public-landing .template1-bottom-cta-slot {
  position: absolute;
  z-index: 2;
  top: var(--cta-thumb-frame-height);
  left: 50%;
  width: min(100vw, 430px);
  padding: 0 16px;
  display: flex;
  justify-content: center;
  transform: translateX(-50%);
}

.public-landing .template1-bottom-cta-slot .whatsapp-button {
  margin-top: 10px;
}

.public-landing .whatsapp-button::before {
  content: "";
  position: absolute;
  inset: 0;
  width: 44%;
  background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.34), transparent);
  transform: translateX(-150%) skewX(-25deg);
  animation: publicLandingShineX 5.8s infinite;
  pointer-events: none;
}

.public-landing .whatsapp-button:hover {
  transform: scale(1.02);
}

.public-landing .whatsapp-button:active {
  transform: scale(0.97);
  opacity: 0.92;
}

.public-landing .whatsapp-button:disabled {
  cursor: not-allowed;
  opacity: 0.75;
  animation: none;
}

.public-landing .whatsapp-button:disabled::before {
  animation: none;
  opacity: 0;
}

.public-landing .whatsapp-icon {
  width: 29px;
  height: 29px;
  display: block;
}

@keyframes publicLandingShineX {
  from {
    transform: translateX(-150%) skewX(-25deg);
  }
  to {
    transform: translateX(300%) skewX(-25deg);
  }
}

@keyframes publicLandingHeartbeat {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.03);
  }
}

.public-landing.lp {
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  overscroll-behavior-y: none;
  touch-action: pan-x;
  background: #000;
}

.public-landing.lp .phone-view {
  height: 100vh;
  height: 100svh;
  display: flex;
  justify-content: center;
  overflow: hidden;
  overscroll-behavior-y: none;
  background: #000;
}

.public-landing.lp .artboard {
  --cta-thumb-frame-height: 74svh;
  width: min(100vw, 430px);
  height: 100vh;
  height: 100svh;
  padding: 0 16px calc(46px + env(safe-area-inset-bottom));
  background: #000;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
  overscroll-behavior-y: none;
}

.public-landing.lp .frame {
  position: relative;
  width: 100%;
  height: var(--cta-thumb-frame-height);
  min-height: 0;
  max-height: none;
  margin-top: 0;
  background: #000;
  border-radius: 0 0 34px 34px;
  overflow: hidden;
}

.public-landing.lp .frame__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 28px;
}

.public-landing.lp .frame::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.04) 0%,
    rgba(0, 0, 0, 0.08) 36%,
    rgba(0, 0, 0, 0.24) 56%,
    rgba(0, 0, 0, 0.72) 84%,
    rgba(0, 0, 0, 0.96) 100%
  );
  pointer-events: none;
  border-radius: 28px;
}

.public-landing.lp .frame__logo {
  position: absolute;
  z-index: 2;
  top: 8.5%;
  left: 50%;
  transform: translateX(-50%);
  width: 54%;
  max-width: 220px;
  min-width: 170px;
  filter:
    drop-shadow(0 8px 20px rgba(0, 0, 0, 0.55))
    drop-shadow(0 0 12px rgba(255, 208, 79, 0.15));
}

.public-landing.lp .frame__copy {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  width: 85%;
  max-width: 365px;
  bottom: 26px;
  padding: 0;
  margin: 0 auto;
  text-align: center;
}

.public-landing.lp .eyebrow {
  color: #dfb117;
  font-size: 21px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.9);
}

.public-landing.lp .frame__copy .title {
  margin-top: 10px;
  color: #fff;
  font-size: 23px;
  line-height: 1.05;
  font-weight: 900;
  text-shadow: 0 3px 10px rgba(0, 0, 0, 0.95);
}

.public-landing.lp .cta {
  position: relative;
  width: 80%;
  min-height: 45px;
  margin-top: 10px;
  border-radius: 16px;
  background: #08c95f;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 8px 14px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 10px 24px rgba(0, 0, 0, 0.26);
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease;
  overflow: visible;
  isolation: isolate;
  will-change: transform;
}

.public-landing.lp .cta::after {
  content: "";
  position: absolute;
  inset: -3px;
  border-radius: inherit;
  border: 1px solid rgba(255, 255, 255, 0.34);
  opacity: 0;
  transform: scale(1);
  pointer-events: none;
  z-index: 0;
  animation: publicLandingCtaPulseRing 2.8s ease-out infinite;
  will-change: transform, opacity;
}

.public-landing.lp .cta > * {
  position: relative;
  z-index: 1;
}

.public-landing.lp .cta:hover {
  transform: translateY(-1px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 14px 28px rgba(0, 0, 0, 0.28);
}

.public-landing.lp .cta:active {
  transform: scale(0.97);
  box-shadow:
    inset 0 2px 8px rgba(0, 0, 0, 0.2),
    0 4px 12px rgba(0, 0, 0, 0.2);
}

.public-landing.lp .cta:disabled {
  cursor: not-allowed;
  opacity: 0.75;
}

.public-landing.lp .cta:disabled::after {
  animation: none;
  opacity: 0;
}

@keyframes publicLandingCtaPulseRing {
  0% {
    opacity: 0.34;
    transform: scale(1);
  }
  70% {
    opacity: 0;
    transform: scale(1.07);
  }
  100% {
    opacity: 0;
    transform: scale(1.07);
  }
}

@keyframes publicLandingCtaHeartbeat {
  0%,
  64%,
  100% {
    transform: scale(1);
  }
  72% {
    transform: scale(1.02);
  }
  80% {
    transform: scale(1);
  }
  88% {
    transform: scale(1.013);
  }
}

.public-landing.lp .cta__fill {
  flex: 1 1 auto;
  min-width: 0;
  color: #fff;
  font-size: inherit;
  font-weight: inherit;
  line-height: 1.1;
  text-align: center;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.public-landing.lp .cta__icon {
  width: 29px;
  height: 29px;
  object-fit: contain;
  flex: 0 0 auto;
}

.public-landing.lp .social-proof {
  width: 80%;
  margin-top: 16px;
  padding: 8px 10px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(3px);
  -webkit-backdrop-filter: blur(3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.28);
}

.public-landing.lp .social-proof__quote {
  color: #fff;
  font-size: 12px;
  line-height: 1.22;
  font-weight: 600;
  text-align: left;
  animation: publicLandingSocialProofFadeIn 420ms ease;
  will-change: transform, opacity;
}

.public-landing.lp .social-proof__meta {
  margin-top: 4px;
  color: rgba(255, 255, 255, 0.92);
  font-size: 11px;
  line-height: 1;
  font-weight: 700;
  text-align: left;
}

.public-landing.lp .social-proof__stars {
  color: #ffd24b;
  letter-spacing: 1px;
}

.public-landing.lp .social-proof__progress {
  width: 100%;
  height: 3px;
  margin-top: 8px;
  border-radius: 999px;
  background: #25d366;
  transform: scaleX(0);
  transform-origin: left center;
  animation: publicLandingSocialProofProgress 5s linear forwards;
  will-change: transform;
}

@keyframes publicLandingSocialProofFadeIn {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes publicLandingSocialProofProgress {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

.public-landing.template4,
.public-landing.template5 {
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 0;
  color: #f8fafc;
  background:
    radial-gradient(circle at 50% -10%, rgba(37, 211, 102, 0.18), transparent 34%),
    linear-gradient(180deg, #070a0d 0%, #050608 100%);
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.template4__phone,
.template5__phone {
  position: relative;
  width: min(100vw, 430px);
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background:
    radial-gradient(circle at 16% 12%, rgba(229, 189, 66, 0.08), transparent 28%),
    linear-gradient(180deg, #120d09 0%, #080403 100%);
  box-shadow: 0 26px 80px rgba(0, 0, 0, 0.58);
}

.template4__phone::before,
.template5__phone::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.17;
  background-image:
    radial-gradient(circle at 20px 20px, transparent 0 6px, rgba(148, 163, 184, 0.45) 7px, transparent 8px),
    radial-gradient(circle at 76px 58px, transparent 0 8px, rgba(148, 163, 184, 0.3) 9px, transparent 10px),
    linear-gradient(45deg, transparent 0 44%, rgba(148, 163, 184, 0.26) 45% 55%, transparent 56%),
    linear-gradient(135deg, transparent 0 44%, rgba(148, 163, 184, 0.22) 45% 55%, transparent 56%);
  background-size: 96px 96px, 120px 120px, 86px 86px, 132px 132px;
  background-position: 0 0, 18px 24px, 8px 18px, -16px 10px;
  pointer-events: none;
}

.template4__intro,
.template5__curtain {
  position: absolute;
  inset: 0;
  z-index: 10;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 10px;
  background: #071013;
  animation: publicLandingCurtain 2.2s ease forwards;
  pointer-events: none;
}

.template4__intro span,
.template5__curtain span {
  color: #7cf86e;
  font-size: 11px;
  font-weight: 900;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.template4__intro strong,
.template5__curtain strong {
  color: #fff;
  font-size: 28px;
  line-height: 1;
}

.template4__header,
.template5__topbar {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 76px;
  padding: calc(12px + env(safe-area-inset-top)) 16px 12px;
  background: rgba(8, 16, 20, 0.92);
  border-bottom: 1px solid rgba(148, 163, 184, 0.14);
}

.template4__avatar,
.template5__avatar {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: #c2f970;
  background: linear-gradient(145deg, #102126, #1e3338);
  border: 1px solid rgba(124, 248, 110, 0.2);
  font-size: 13px;
  font-weight: 900;
}

.template4__name {
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  line-height: 1.1;
}

.template4__status {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 3px;
  color: rgba(226, 232, 240, 0.72);
  font-size: 12px;
  font-weight: 600;
}

.template4__status span,
.template5__live-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #7cf86e;
  box-shadow: 0 0 0 4px rgba(124, 248, 110, 0.12);
}

.template4__time {
  margin-left: auto;
  color: rgba(226, 232, 240, 0.56);
  font-size: 11px;
  font-weight: 700;
}

.template4__thread {
  position: relative;
  z-index: 1;
  height: calc(100% - 222px);
  padding: 18px 14px 12px;
  overflow: hidden;
}

.template4__date {
  width: max-content;
  margin: 0 auto 16px;
  border-radius: 999px;
  padding: 6px 12px;
  color: rgba(226, 232, 240, 0.76);
  background: rgba(15, 23, 42, 0.62);
  font-size: 11px;
  font-weight: 800;
}

.template4__bubble {
  position: relative;
  width: fit-content;
  max-width: 83%;
  margin-bottom: 10px;
  border-radius: 16px;
  padding: 11px 12px 20px;
  color: #fff;
  font-size: 14px;
  line-height: 1.35;
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
}

.template4__bubble span {
  position: absolute;
  right: 11px;
  bottom: 5px;
  color: rgba(226, 232, 240, 0.56);
  font-size: 10px;
  font-weight: 700;
}

.template4__bubble--in {
  background: #202c31;
  border-top-left-radius: 5px;
}

.template4__bubble--out {
  margin-left: auto;
  background: #075e54;
  border-top-right-radius: 5px;
}

.template4__bubble ul {
  margin: 9px 0 0;
  padding-left: 18px;
}

.template4__bubble li + li {
  margin-top: 3px;
}

.template4__footer,
.template5__footer {
  position: absolute;
  z-index: 2;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 14px 16px max(16px, env(safe-area-inset-bottom));
  background: linear-gradient(180deg, rgba(7, 16, 19, 0), rgba(7, 16, 19, 0.96) 24%, #071013 100%);
}

.template4__footer p {
  margin-bottom: 9px;
  color: rgba(226, 232, 240, 0.7);
  font-size: 12px;
  font-weight: 700;
  text-align: center;
}

.template4__cta,
.template5__cta {
  appearance: none;
  width: 100%;
  min-height: 52px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 0;
  border-radius: 999px;
  color: #04130a;
  background: #7cf86e;
  font-size: 15px;
  font-weight: 900;
  cursor: pointer;
  box-shadow: 0 16px 34px rgba(124, 248, 110, 0.22);
}

.template4__cta b {
  font-size: 24px;
  line-height: 0.8;
}

.template5__cta {
  min-height: 58px;
  gap: 12px;
  border: 1px solid rgba(8, 112, 55, 0.46);
  font-size: 17px;
  font-weight: 950;
  letter-spacing: -0.02em;
  box-shadow:
    0 0 0 9px rgba(37, 211, 102, 0.13),
    0 14px 28px rgba(37, 211, 102, 0.2);
}

.template4__cta:disabled,
.template5__cta:disabled {
  cursor: not-allowed;
  opacity: 0.72;
}

.template4__footer small,
.template5__footer small {
  display: block;
  margin-top: 9px;
  color: rgba(226, 232, 240, 0.55);
  font-size: 11px;
  line-height: 1.3;
  text-align: center;
}

.template5__topline {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: calc(16px + env(safe-area-inset-top)) 18px 0;
}

.template5__live-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 26px;
  padding: 0 12px;
  border-radius: 999px;
  color: #fff;
  background: #f51d38;
  font-size: 11px;
  font-weight: 950;
  letter-spacing: 0.08em;
}

.template5__live-badge time {
  color: #fff;
  font: 900 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.04em;
}

.template5__viewers {
  color: rgba(226, 232, 240, 0.82);
  font: 700 11px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: nowrap;
}

.template5__hero {
  position: relative;
  z-index: 1;
  padding: 18px 18px 14px;
}

.template5__hero h1 {
  color: #fff;
  font-size: clamp(36px, 11.5vw, 48px);
  line-height: 0.88;
  font-weight: 950;
  letter-spacing: -0.055em;
  text-transform: uppercase;
}

.template5__hero h1 span,
.template5__hero h1 b {
  display: block;
}

.template5__hero h1 b {
  color: #e5bd42;
}

.template5__hero p {
  max-width: 390px;
  margin-top: 11px;
  color: rgba(244, 244, 245, 0.78);
  font-size: 15.5px;
  font-weight: 850;
  line-height: 1.45;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.42);
}

.template5__advisor,
.template5__feed {
  position: relative;
  z-index: 1;
  margin: 0 18px;
  border: 1px solid rgba(229, 189, 66, 0.18);
  border-radius: 18px;
  background: rgba(22, 15, 9, 0.82);
  backdrop-filter: blur(8px);
}

.template5__advisor {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px 15px;
}

.template5__avatar {
  width: 50px;
  height: 50px;
  color: rgba(226, 232, 240, 0.72);
  background:
    linear-gradient(145deg, rgba(15, 37, 39, 0.98), rgba(26, 49, 51, 0.98)),
    repeating-linear-gradient(135deg, transparent 0 7px, rgba(255, 255, 255, 0.05) 7px 9px);
  border-color: rgba(229, 189, 66, 0.18);
  font: 800 9px/1.05 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-align: center;
}

.template5__avatar-wrap {
  position: relative;
  flex: 0 0 auto;
  width: 50px;
  height: 50px;
}

.template5__avatar-img,
.template5__avatar-placeholder {
  display: grid;
  width: 50px;
  height: 50px;
  place-items: center;
  overflow: hidden;
  border: 1px solid rgba(229, 189, 66, 0.18);
  border-radius: 999px;
  background: #050505;
  color: rgba(226, 232, 240, 0.72);
  font: 800 9px/1.05 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-align: center;
}

.template5__avatar-img {
  object-fit: cover;
}

.template5__advisor-dot {
  position: absolute;
  right: -1px;
  bottom: 2px;
  width: 13px;
  height: 13px;
  border: 2px solid rgba(22, 15, 9, 0.98);
  border-radius: 999px;
  background: #25d366;
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.12);
}

.template5__advisor > div:nth-child(2) {
  min-width: 0;
  flex: 1 1 auto;
}

.template5__advisor > i {
  width: 13px;
  height: 13px;
  flex: 0 0 auto;
  border-radius: 999px;
  background: #25d366;
  box-shadow: 0 0 0 6px rgba(37, 211, 102, 0.12);
}

.template5__advisor strong,
.template5__advisor span {
  display: block;
}

.template5__advisor strong {
  color: #fff;
  font-size: 15.5px;
  font-weight: 950;
}

.template5__advisor span {
  margin-top: 2px;
  color: #25d366;
  font-size: 12px;
  font-weight: 850;
}

.template5__progress {
  position: relative;
  z-index: 1;
  height: 7px;
  margin: 12px 18px 14px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.16);
}

.template5__progress span {
  display: block;
  width: 68%;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #f3ce58, #ff2b44);
  box-shadow: 0 0 22px rgba(243, 206, 88, 0.26);
}

.template5__feed {
  overflow: hidden;
  padding: 0;
}

.template5__feed div {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  padding: 10px 13px;
  border-bottom: 1px solid rgba(229, 189, 66, 0.13);
}

.template5__feed strong {
  color: #fff;
  font-size: 10px;
  font-weight: 850;
  letter-spacing: 0.18em;
}

.template5__feed p {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 0 14px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(229, 189, 66, 0.11);
  color: #f8fafc;
  font-size: 14px;
  line-height: 1.2;
}

.template5__feed p:last-child {
  border-bottom: 0;
}

.template5__feed p span,
.template5__feed p b,
.template5__feed p small {
  display: block;
}

.template5__feed p b {
  color: #f8fafc;
  font-size: 14.8px;
  font-weight: 950;
}

.template5__feed p small {
  margin-top: 2px;
  color: rgba(226, 232, 240, 0.62);
  font-size: 10px;
  font-weight: 700;
}

.template5__feed p > strong {
  color: #25d366;
  font: 950 15px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
  white-space: nowrap;
}

.template5__feed-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-right: 7px;
  border-radius: 999px;
  background: #25d366;
}

.template5__cta-icon {
  width: 25px;
  height: 25px;
}

@keyframes template5AmbientDrift {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(-18px, 14px, 0) scale(1.03);
  }
  100% {
    transform: translate3d(0, 0, 0) scale(1);
  }
}

@keyframes template5Pulse {
  0%,
  100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(245, 29, 56, 0.32);
  }
  50% {
    transform: scale(1.035);
    box-shadow: 0 0 0 9px rgba(245, 29, 56, 0);
  }
}

@keyframes template5DotBlink {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.38;
    transform: scale(0.86);
  }
}

@keyframes template5EnterUp {
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@keyframes template5ProgressLoop {
  0% {
    transform: scaleX(1);
  }
  100% {
    transform: scaleX(0.03);
  }
}

@keyframes template5FeedPulse {
  0% {
    background: rgba(37, 211, 102, 0.12);
  }
  100% {
    background: transparent;
  }
}

.public-landing.template5 {
  min-height: 100vh;
  min-height: 100dvh;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background:
    radial-gradient(circle at 50% -18%, rgba(229, 189, 66, 0.18), transparent 32%),
    radial-gradient(circle at 92% 16%, rgba(245, 29, 56, 0.12), transparent 28%),
    #070403;
}

.public-landing.template5 ~ .public-privacy-footer {
  bottom: max(1px, calc(env(safe-area-inset-bottom) - 4px));
  z-index: 25;
}

.public-landing.template5 .template5__phone {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background:
    radial-gradient(circle at 82% 14%, rgba(245, 29, 56, 0.13), transparent 30%),
    radial-gradient(circle at 12% 8%, rgba(229, 189, 66, 0.13), transparent 34%),
    linear-gradient(180deg, #120806 0%, #070302 100%);
}

.public-landing.template5 .template5__phone::before {
  opacity: 0.08;
  background-image:
    linear-gradient(90deg, rgba(229, 189, 66, 0.14) 1px, transparent 1px),
    linear-gradient(rgba(229, 189, 66, 0.1) 1px, transparent 1px);
  background-size: 36px 36px;
  animation: template5AmbientDrift 16s ease-in-out infinite;
}

.public-landing.template5 .template5__phone::after {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  content: "";
  opacity: var(--template5-background-opacity, 0);
  background:
    linear-gradient(rgba(7, 3, 2, 0.58), rgba(7, 3, 2, 0.76)),
    var(--template5-background-image, none);
  background-position: center;
  background-size: cover;
}

.template5__ambient {
  position: absolute;
  inset: -28px;
  opacity: 0.23;
  pointer-events: none;
  background-image:
    radial-gradient(circle at 20px 20px, transparent 0 11px, rgba(229, 189, 66, 0.8) 12px, transparent 14px),
    radial-gradient(circle at 118px 76px, transparent 0 14px, rgba(37, 211, 102, 0.44) 15px, transparent 17px),
    linear-gradient(45deg, transparent 0 43%, rgba(229, 189, 66, 0.58) 44% 56%, transparent 57%),
    linear-gradient(135deg, transparent 0 43%, rgba(245, 29, 56, 0.42) 44% 56%, transparent 57%);
  background-position: 0 0, 32px 18px, 9px 14px, -24px 10px;
  background-size: 118px 118px, 156px 156px, 92px 92px, 138px 138px;
  filter: drop-shadow(0 0 12px rgba(229, 189, 66, 0.14));
  animation: template5AmbientDrift 18s ease-in-out infinite;
}

.template5__scroll {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
  padding-bottom: 104px;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.template5__scroll::-webkit-scrollbar {
  display: none;
}

.public-landing.template5 .template5__curtain {
  display: none;
  background:
    radial-gradient(circle at 50% 34%, rgba(229, 189, 66, 0.18), transparent 24%),
    #080403;
  animation: publicLandingCurtain 1.85s ease forwards;
}

.public-landing.template5 .template5__topline,
.public-landing.template5 .template5__hero,
.public-landing.template5 .template5__advisor,
.public-landing.template5 .template5__progress,
.public-landing.template5 .template5__feed,
.public-landing.template5 .template5__activity {
  opacity: 1;
  animation: none;
}

.public-landing.template5 .template5__topline {
  padding-top: calc(12px + env(safe-area-inset-top));
  animation-delay: 0.2s;
}

.public-landing.template5 .template5__hero {
  padding-top: 14px;
  animation-delay: 0.42s;
}

.public-landing.template5 .template5__advisor {
  animation-delay: 0.66s;
}

.public-landing.template5 .template5__progress {
  animation-delay: 0.82s;
}

.public-landing.template5 .template5__feed {
  animation-delay: 1s;
}

.public-landing.template5 .template5__activity {
  animation-delay: 1.14s;
}

.public-landing.template5 .template5__live-dot {
  background: #ffffff;
  box-shadow: 0 0 12px rgba(255, 255, 255, 0.82);
  animation: template5DotBlink 1.35s ease-in-out infinite;
}

.public-landing.template5 .template5__advisor-dot,
.public-landing.template5 .template5__feed-dot {
  background: #25d366;
  box-shadow: 0 0 12px rgba(37, 211, 102, 0.8);
  animation: template5DotBlink 1.35s ease-in-out infinite;
}

.public-landing.template5 .template5__hero h1 {
  text-shadow:
    0 2px 0 rgba(0, 0, 0, 0.95),
    0 16px 30px rgba(0, 0, 0, 0.42);
}

.public-landing.template5 .template5__advisor,
.public-landing.template5 .template5__feed,
.template5__activity article {
  background: rgba(0, 0, 0, 0.88);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    0 18px 40px rgba(0, 0, 0, 0.28);
}

.public-landing.template5 .template5__progress {
  height: 7px;
  background: rgba(245, 29, 56, 0.22);
}

.public-landing.template5 .template5__progress span {
  width: 100%;
  transform-origin: left center;
  animation: template5ProgressLoop 5.2s linear infinite;
}

.template5__feed-row--pulse {
  animation: template5FeedPulse 0.9s ease-out;
}

.template5__activity {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin: 10px 18px 0;
}

.template5__activity article {
  border: 1px solid rgba(229, 189, 66, 0.14);
  border-radius: 16px;
  padding: 10px 11px;
}

.template5__activity span,
.template5__activity strong {
  display: block;
}

.template5__activity span {
  color: rgba(226, 232, 240, 0.66);
  font-size: 9.5px;
  font-weight: 850;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.template5__activity strong {
  margin-top: 4px;
  color: #e5bd42;
  font-size: 13px;
  font-weight: 950;
}

.public-landing.template5 .template5__footer {
  bottom: max(58px, calc(env(safe-area-inset-bottom) + 46px));
  padding-top: 22px;
  padding-bottom: 12px;
  background: transparent;
}

.public-landing.template5 .template5__cta {
  color: #ffffff;
  background: linear-gradient(180deg, #2af071 0%, #10c858 100%);
  font-size: clamp(18px, 5.5vw, 22px);
  font-weight: 900;
  line-height: 1.1;
  text-shadow: 0 1px 0 rgba(0, 0, 0, 0.24);
  transform: translateZ(0);
  animation: template5Pulse 2.3s ease-in-out infinite;
}

.public-landing.template5 .template5__cta [data-public-landing-cta-label] {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.public-landing.template5 .template5__cta-icon {
  width: 32px;
  height: 32px;
  flex: none;
}

@media (max-height: 700px) {
  .public-landing.template5 .template5__topline {
    padding-top: calc(8px + env(safe-area-inset-top));
  }

  .public-landing.template5 .template5__hero {
    padding-top: 10px;
  }

  .template5__hero {
    padding-bottom: 10px;
  }

  .template5__hero h1 {
    font-size: clamp(32px, 9.6vw, 40px);
  }

  .template5__hero p {
    margin-top: 8px;
    font-size: 13px;
    line-height: 1.34;
  }

  .template5__advisor {
    padding: 10px 12px;
  }

  .template5__avatar,
  .template5__avatar-wrap,
  .template5__avatar-img,
  .template5__avatar-placeholder {
    width: 44px;
    height: 44px;
  }

  .template5__advisor strong {
    font-size: 14px;
  }

  .template5__advisor span {
    font-size: 11px;
  }

  .template5__progress {
    margin-top: 9px;
    margin-bottom: 11px;
  }

  .template5__feed div {
    padding: 8px 12px;
  }

  .template5__feed p {
    padding: 7px 0;
  }

  .template5__feed p b,
  .template5__feed p > strong {
    font-size: 13px;
  }

  .template5__activity {
    margin-top: 8px;
  }

  .template5__activity article {
    padding: 8px 10px;
  }

  .public-landing.template5 .template5__footer {
    bottom: max(46px, calc(env(safe-area-inset-bottom) + 34px));
    padding-top: 18px;
    padding-bottom: 10px;
  }

  .public-landing.template5 .template5__cta {
    min-height: 54px;
  }
}

${TEMPLATE4_BUBBLE_MOTION_CSS}

.public-landing.template4 {
  background: #102326;
  font-family: Manrope, Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
}

.public-landing.template4 ~ .public-privacy-footer {
  bottom: max(1px, calc(env(safe-area-inset-bottom) - 4px));
}

.public-landing.template4 .template4__phone {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  max-height: none;
  margin-bottom: 0;
  background: #102326;
}

.public-landing.template4 .template4__phone::before {
  display: block;
  opacity: var(--template4-chat-background-opacity, 0.22);
  background-image:
    var(--template4-chat-background-overlay, none),
    var(--template4-chat-background-image, url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'%3E%3Cg fill='none' stroke='%236ee7b7' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' opacity='.72'%3E%3Ccircle cx='24' cy='24' r='16'/%3E%3Ccircle cx='24' cy='24' r='8'/%3E%3Cpath d='M24 8v7M24 33v7M8 24h7M33 24h7M14 14l5 5M34 14l-5 5M14 34l5-5M34 34l-5-5'/%3E%3Crect x='60' y='10' width='34' height='46' rx='5' transform='rotate(-10 77 33)'/%3E%3Cpath d='M77 22c-6 8-13 16 0 23 13-7 6-15 0-23zM72 45h10'/%3E%3Crect x='122' y='14' width='38' height='31' rx='5'/%3E%3Cpath d='M131 24h20M131 35h20M129 30h.5M153 30h.5'/%3E%3Cpath d='M28 76c8-11 20-1 10 10 10-11 22-1 10 10-8 8-20 4-20-4 0 8-12 12-20 4-12-11 0-21 10-10-10-11 2-21 10-10zM28 96v12'/%3E%3Cpath d='M82 72l16 16-16 16-16-16zM82 80v16M74 88h16'/%3E%3Crect x='124' y='70' width='34' height='34' rx='7'/%3E%3Ccircle cx='134' cy='80' r='1.5'/%3E%3Ccircle cx='148' cy='80' r='1.5'/%3E%3Ccircle cx='141' cy='87' r='1.5'/%3E%3Ccircle cx='134' cy='94' r='1.5'/%3E%3Ccircle cx='148' cy='94' r='1.5'/%3E%3Cpath d='M25 124c-8 10-16 18 0 28 16-10 8-18 0-28zM18 152h14'/%3E%3Crect x='62' y='122' width='48' height='30' rx='6'/%3E%3Cpath d='M73 132l6 10 6-10M92 132l6 10 6-10'/%3E%3Cpath d='M130 130c0-9 8-16 17-16s17 7 17 16-8 16-17 16-17-7-17-16zM139 128l8-8 8 8M139 136l8 8 8-8'/%3E%3C/g%3E%3Cg fill='%23e5bd42' opacity='.58'%3E%3Ccircle cx='48' cy='54' r='2'/%3E%3Ccircle cx='112' cy='58' r='2'/%3E%3Ccircle cx='164' cy='60' r='2'/%3E%3Ccircle cx='52' cy='112' r='2'/%3E%3Ccircle cx='112' cy='112' r='2'/%3E%3Ccircle cx='166' cy='162' r='2'/%3E%3Cpath d='M48 150l3 6 6 3-6 3-3 6-3-6-6-3 6-3zM114 20l2 4 4 2-4 2-2 4-2-4-4-2 4-2z'/%3E%3C/g%3E%3C/svg%3E"));
  background-size: var(--template4-chat-background-size, 180px 180px);
  background-position: var(--template4-chat-background-position, -18px 2px);
}

.public-landing.template4 .template4__intro {
  display: none;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: #11191b;
  animation: publicLandingTemplate4Intro 2.15s ease forwards;
}

.public-landing.template4 .template4__spinner {
  position: relative;
  width: 100px;
  height: 100px;
  display: grid;
  place-items: center;
}

.public-landing.template4 .template4__spinner::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 2px solid rgba(37, 211, 102, 0.18);
  border-top-color: #25d366;
  border-radius: 999px;
  animation: publicLandingTemplate4Ring 1.1s linear infinite;
}

.public-landing.template4 .template4__photo {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 999px;
  color: rgba(203, 213, 225, 0.74);
  background: #050608;
  border: 1px solid rgba(255, 255, 255, 0.12);
  font: 700 8px/1.25 "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
  text-align: center;
  text-transform: lowercase;
  object-fit: cover;
}

.public-landing.template4 .template4__photo--large {
  width: 74px;
  height: 74px;
  font-size: 9px;
}

.public-landing.template4 .template4__intro-copy {
  display: flex;
  flex-direction: column;
  gap: 7px;
  max-width: 330px;
  padding: 0 28px;
  text-align: center;
}

.public-landing.template4 .template4__intro-copy span {
  color: #25d366;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.public-landing.template4 .template4__intro-copy strong {
  color: #f8fafc;
  font-size: 24px;
  line-height: 1.08;
  font-weight: 900;
  letter-spacing: -0.02em;
}

.public-landing.template4 .template4__intro-copy p {
  color: rgba(203, 213, 225, 0.76);
  font-size: 13.5px;
  line-height: 1.35;
}

.public-landing.template4 .template4__header {
  flex: 0 0 auto;
  gap: clamp(10px, 4.18vw, 18px);
  min-height: 99px;
  padding: calc(15px + env(safe-area-inset-top)) clamp(12px, 5.58vw, 24px) 15px;
  background: #102326;
  border-bottom: 1px solid rgba(148, 163, 184, 0.16);
}

.public-landing.template4 .template4__avatar-wrap {
  position: relative;
  flex: 0 0 auto;
}

.public-landing.template4 .template4__header .template4__photo {
  width: clamp(48px, 14.65vw, 63px);
  height: clamp(48px, 14.65vw, 63px);
  font-size: 12px;
}

.public-landing.template4 .template4__online-dot {
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 18px;
  height: 18px;
  border: 3px solid #102326;
  border-radius: 999px;
  background: #25d366;
  animation: publicLandingTemplate4Blink 1.45s ease-in-out infinite;
}

.public-landing.template4 .template4__who {
  min-width: 0;
  flex: 1 1 auto;
}

.public-landing.template4 .template4__who b {
  display: block;
  overflow: hidden;
  color: #f8fafc;
  font-size: clamp(18px, 5.6vw, 24px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.public-landing.template4 .template4__who span {
  display: block;
  margin-top: 4.5px;
  color: #25d366;
  font-size: var(--template4-status-size, 12px);
  line-height: 1.2;
  font-weight: 700;
  white-space: nowrap;
}

.public-landing.template4 .template4__time {
  color: rgba(203, 213, 225, 0.68);
  font: 700 clamp(12px, 3.84vw, 16.5px)/1.45 ui-monospace, SFMono-Regular, Menlo, monospace;
  text-align: right;
}

.public-landing.template4 .template4__time i {
  color: #e5bd42;
  font-style: normal;
}

.public-landing.template4 .template4__thread {
  position: relative;
  z-index: 1;
  flex: 1 1 auto;
  height: auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: clamp(12px, 3vh, 32px) 16px 12px;
}

.public-landing.template4 .template4__stack {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  gap: calc(9px * var(--template4-fit, 0.6));
  margin-top: 0;
  margin-bottom: auto;
}

.public-landing.template4 .template4__live-pill {
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 100%;
  padding: 4px 6.5px;
  border: 1px solid rgba(37, 211, 102, 0.3);
  border-radius: 999px;
  color: #eef7f1;
  background: rgba(37, 211, 102, 0.11);
  font-size: clamp(9px, 2.56vw, 12.5px);
  line-height: 1.2;
  font-weight: 700;
  text-align: center;
}

.public-landing.template4 .template4__live-pill > span {
  min-width: 0;
}

.public-landing.template4 .template4__live-pill i,
.public-landing.template4 .template4__cta-sub i {
  width: 6px;
  height: 6px;
  flex: 0 0 auto;
  border-radius: 999px;
  background: #25d366;
  animation: publicLandingTemplate4Blink 1.45s ease-in-out infinite;
}

.public-landing.template4 .template4__live-pill i {
  width: 6px;
  height: 6px;
}

.public-landing.template4 .template4__live-pill b {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}

.public-landing.template4 .template4__bubble {
  max-width: 82%;
  margin: 0;
  border-radius: 14px 14px 14px 4px;
  padding: calc(8px * var(--template4-fit, 0.6)) calc(13px * var(--template4-fit, 0.6)) calc(30px * var(--template4-fit, 0.6));
  background: #223237;
  color: #ffffff;
  flex-shrink: 0;
  overflow-wrap: anywhere;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.34);
}

.public-landing.template4 .template4__bubble p {
  margin: 0;
  color: #ffffff;
  font-size: calc(31px * var(--template4-fit, 0.6));
  font-weight: 650;
  line-height: 1.38;
}

.public-landing.template4 .template4__bubble ul {
  list-style: none;
  margin: calc(8px * var(--template4-fit, 0.6)) 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: calc(6px * var(--template4-fit, 0.6));
}

.public-landing.template4 .template4__bubble li {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  color: #f8fafc;
  font-size: calc(28px * var(--template4-fit, 0.6));
  font-weight: 600;
  line-height: 1.34;
}

.public-landing.template4 .template4__bubble li::before {
  content: "";
  width: calc(14px * var(--template4-fit, 0.6));
  height: calc(14px * var(--template4-fit, 0.6));
  flex: 0 0 auto;
  margin-top: calc(10px * var(--template4-fit, 0.6));
  border-radius: 2px;
  background: #e5bd42;
  transform: rotate(45deg);
}

.public-landing.template4 .template4__bubble span {
  position: absolute;
  right: 11px;
  bottom: 4px;
  color: rgba(226, 232, 240, 0.82);
  font: 700 calc(20px * var(--template4-fit, 0.6))/1 ui-monospace, SFMono-Regular, Menlo, monospace;
}

.public-landing.template4 .template4__footer {
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
  padding: 9px 14px max(68px, calc(env(safe-area-inset-bottom) + 58px));
  background: #102326;
  border-top: 1px solid rgba(148, 163, 184, 0.16);
}

.public-landing.template4 .template4__cta {
  justify-content: center;
  gap: 10px;
  min-height: 54px;
  padding: 8px 18px;
  color: #ffffff;
  background: #25d366;
  border: 1px solid rgba(8, 112, 55, 0.64);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 0 0 0 rgba(37, 211, 102, 0.5),
    0 10px 22px rgba(0, 0, 0, 0.18);
  animation: publicLandingTemplate4Pulse 2.4s ease-out infinite;
}

.public-landing.template4 .template4__cta span {
  color: inherit;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: clamp(18px, 5.5vw, 22px);
  line-height: 1.15;
  font-weight: 900;
  letter-spacing: -0.01em;
}

.public-landing.template4 .template4__cta-icon {
  width: 32px;
  height: 32px;
  flex: 0 0 auto;
  color: inherit;
}

.public-landing.template4 .template4__cta-sub {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  margin-top: 8px;
  color: rgba(203, 213, 225, 0.76);
  font-size: 12.5px;
  line-height: 1.2;
}

.public-landing.template4 .template4__footer small {
  margin-top: 8px;
  color: rgba(203, 213, 225, 0.48);
  font: 600 9.5px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;
}

@keyframes publicLandingTemplate4Intro {
  0%,
  74% {
    opacity: 1;
    visibility: visible;
  }
  100% {
    opacity: 0;
    visibility: hidden;
  }
}

@keyframes publicLandingTemplate4Ring {
  to {
    transform: rotate(360deg);
  }
}

@keyframes publicLandingTemplate4Blink {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.25;
  }
}

@keyframes publicLandingTemplate4Rise {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes publicLandingTemplate4Pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5);
  }
  70% {
    box-shadow: 0 0 0 15px rgba(37, 211, 102, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
  }
}

@keyframes publicLandingCurtain {
  0%,
  72% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-12px);
    visibility: hidden;
  }
}

@keyframes publicLandingTyping {
  0%,
  100% {
    opacity: 0.35;
    transform: translateY(0);
  }
  50% {
    opacity: 1;
    transform: translateY(-3px);
  }
}

.public-landing.lp .features {
  width: 85%;
  max-width: 365px;
  margin-top: 8px;
  text-align: center;
  color: #f4f4f4;
  font-size: 12px;
  line-height: 1.05;
  font-weight: 500;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.8);
}

.public-landing.lp .features p + p {
  margin-top: 1px;
}

.public-landing.template3 {
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 12px;
  color: #10213a;
  text-align: center;
  background: #f2f4f5;
}

.public-landing.template3 .template3__card {
  width: min(100%, 384px);
  min-height: 396px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 31px 32px 26px;
  border-radius: 17px;
  background: #fff;
  box-shadow: 0 8px 18px rgba(16, 33, 58, 0.13);
}

.public-landing.template3 .template3__whatsapp {
  width: 82px;
  height: 82px;
  flex: none;
  color: #00cf70;
  filter: drop-shadow(0 3px 2px rgba(0, 207, 112, 0.18));
}

.public-landing.template3 .template3__title {
  margin: 20px 0 6px;
  color: #10213a;
  font-size: 24px;
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.025em;
}

.public-landing.template3 .template3__copy {
  margin: 0;
  color: #586577;
  font-size: 14px;
  line-height: 1.5;
  font-weight: 400;
}

.public-landing.template3 .template3__spinner {
  width: 48px;
  height: 48px;
  margin-top: 23px;
  border: 4px solid #eef0f0;
  border-top-color: #00cf70;
  border-right-color: #00cf70;
  border-radius: 50%;
  animation: publicLandingTemplate3Spin 850ms linear infinite;
}

.public-landing.template3 .template3__fallback {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 31px;
  padding-top: 16px;
  border-top: 1px solid #dde1e4;
  color: #8a94a3;
  font-size: 12px;
  line-height: 1.35;
}

.public-landing.template3 .template3__retry {
  appearance: none;
  margin: 0;
  padding: 0;
  border: 0;
  color: #00ba66;
  background: transparent;
  font: inherit;
  font-weight: 700;
  line-height: inherit;
  cursor: pointer;
}

.public-landing.template3 .template3__retry:hover {
  color: #009f57;
  text-decoration: underline;
}

.public-landing.template3 .template3__retry:focus-visible {
  outline: 2px solid #00ba66;
  outline-offset: 3px;
  border-radius: 2px;
}

.public-landing.template3 .template3__retry:disabled {
  cursor: wait;
  opacity: 0.65;
}

@keyframes publicLandingTemplate3Spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .public-landing .whatsapp-button,
  .public-landing .whatsapp-button::before,
  .public-landing.lp .cta,
  .public-landing.lp .cta::after,
  .public-landing.lp .social-proof__quote,
  .public-landing.lp .social-proof__progress,
  .template4__intro,
  .template5__curtain,
  .public-landing.template3 .template3__spinner {
    animation: none !important;
  }

  .template4__intro,
  .template5__curtain {
    opacity: 0;
    visibility: hidden;
  }

  .public-landing .whatsapp-button,
  .public-landing.lp .cta {
    transition: none;
  }

  .public-landing.lp .cta:hover {
    transform: none;
  }
}

@media (max-width: 640px) {
  .public-landing .logo {
    width: 170px;
    height: 130px;
  }

  .public-landing .subtitle {
    margin-top: 30px;
  }

  .public-landing .description {
    margin-bottom: 32px;
  }
}

@media (max-height: 720px) {
  .public-landing.template4 .template4__header {
    min-height: 90px;
    padding: calc(12px + env(safe-area-inset-top)) clamp(12px, 5.58vw, 21px) 12px;
  }

  .public-landing.template4 .template4__thread {
    padding-top: clamp(10px, 2vh, 18px);
  }

  .public-landing.template4 .template4__cta {
    min-height: 50px;
  }

  .public-landing.template4 .template4__footer {
    padding-top: 7px;
    padding-bottom: max(58px, calc(env(safe-area-inset-bottom) + 52px));
  }
}

@media (max-height: 480px) and (min-width: 480px) {
  .public-landing.template4 .template4__phone {
    width: min(100vw, 720px);
  }
  .public-landing.template4 .template4__thread {
    padding-top: 8px;
  }
  .public-landing.template4 .template4__footer {
    padding-bottom: max(32px, calc(env(safe-area-inset-bottom) + 24px));
  }
}

@media (max-width: 390px) {
  .public-landing .container.background-image.template1-bottom-layout,
  .public-landing.lp .artboard {
    --cta-thumb-frame-height: 72svh;
  }

  .public-landing .template1-bottom-cta-slot {
    padding: 0 12px;
  }

  .public-landing.lp .artboard {
    padding: 0 12px calc(42px + env(safe-area-inset-bottom));
  }

  .public-landing.lp .frame {
    min-height: 0;
  }

  .public-landing.lp .frame__bg,
  .public-landing.lp .frame::after {
    border-radius: 23px;
  }

  .public-landing.lp .frame__logo {
    width: 56%;
    top: 8%;
  }

  .public-landing.lp .frame__copy {
    bottom: 22px;
  }

  .public-landing.lp .eyebrow {
    font-size: 18px;
  }

  .public-landing.lp .frame__copy .title {
    font-size: 20px;
  }

  .public-landing.lp .cta {
    width: 80%;
    min-height: 38px;
    border-radius: 14px;
    padding: 6px 11px;
    gap: 8px;
  }

  .public-landing.lp .cta__icon {
    width: 24px;
    height: 24px;
  }

  .public-landing.lp .social-proof {
    width: 80%;
    margin-top: 14px;
    padding: 7px 9px;
    border-radius: 11px;
  }

  .public-landing.lp .social-proof__quote {
    font-size: 12px;
  }

  .public-landing.lp .social-proof__meta {
    font-size: 11px;
  }

  .public-landing.lp .features {
    font-size: 11px;
  }
}

@media (max-height: 720px) {
  .public-landing.lp .artboard {
    --cta-thumb-frame-height: 69svh;
  }

  .public-landing.lp .social-proof {
    margin-top: 10px;
    padding: 6px 9px;
  }

  .public-landing.lp .social-proof__quote {
    font-size: 11px;
    line-height: 1.16;
  }

  .public-landing.lp .social-proof__progress {
    margin-top: 6px;
  }

  .public-landing.lp .features {
    margin-top: 6px;
    line-height: 1.02;
  }
}

.public-landing .inline-email-capture {
  width: min(85vw, 340px);
  max-width: 100%;
  margin: 6px auto 0;
  text-align: center;
  flex: 0 0 auto;
}
.public-landing .inline-email-capture__field {
  width: 100%;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 0 4px;
  border: 1px solid rgba(241, 205, 108, 0.72);
  border-radius: 10px;
  background: rgba(23, 24, 18, 0.96);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
}
.public-landing .inline-email-capture__field:focus-within {
  border-color: #25D366;
  box-shadow: 0 0 0 2px rgba(37, 211, 102, 0.18);
}
.public-landing .inline-email-capture__icon {
  width: 13px;
  height: 13px;
  flex: 0 0 13px;
  fill: none;
  stroke: #F1CD6C;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.public-landing .inline-email-capture input {
  width: 20.5em;
  max-width: calc(100% - 17px);
  min-width: 0;
  flex: 0 1 auto;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: #fff;
  font: 500 16px/1.2 system-ui, sans-serif;
  text-align: center;
  outline: none;
}
.public-landing .inline-email-capture input::placeholder {
  color: rgba(255, 255, 255, 0.88);
  font-size: clamp(10px, 2.8vw, 13px);
  font-style: normal;
}
.public-landing .inline-email-capture small {
  display: block;
  min-height: 14px;
  color: #ffb4b4;
  font-size: 10px;
  line-height: 14px;
}
.public-landing .has-inline-email .whatsapp-button,
.public-landing .has-inline-email .cta { margin-top: 2px; }
.public-landing .container.background-image.has-inline-email .inline-email-capture,
.public-landing .container.background-image.has-inline-email .whatsapp-button {
  width: min(80vw, 320px);
}
.public-landing .template1-bottom-cta-slot { flex-direction: column; align-items: center; }
.public-landing .container.background-image.has-inline-email { min-height: 100svh; height: 100svh; }
.public-landing .container.background-image.has-inline-email .content { padding-top: 8px; padding-bottom: 8px; }
.public-landing .container.background-image.has-inline-email .logo { width: min(35vw, 150px); height: min(16svh, 110px); margin-bottom: 4px; }
.public-landing .container.background-image.has-inline-email .title { margin: 4px 0 6px; }
.public-landing .container.background-image.has-inline-email .subtitle { margin-top: 10px; }
.public-landing .container.background-image.has-inline-email .description { margin: 10px 0 8px; }
.public-landing .container.background-image.has-inline-email.template1-bottom-layout { --cta-thumb-frame-height: 63svh; }
.public-landing.lp .artboard.has-inline-email .frame { flex-shrink: 0; }
.public-landing.lp .artboard.has-inline-email .inline-email-capture { width: 80%; }
.public-landing.lp .artboard.has-inline-email .social-proof { margin-top: 8px; padding-top: 4px; padding-bottom: 4px; }
.public-landing.lp .artboard.has-inline-email .social-proof__progress { margin-top: 4px; }
@media (max-height: 720px) {
  .public-landing .container.background-image.has-inline-email.template1-bottom-layout { --cta-thumb-frame-height: 55svh; }
  .public-landing .container.background-image.has-inline-email .subtitle { margin-top: 5px; }
  .public-landing .container.background-image.has-inline-email .description { margin: 5px 0; }
}
@media (max-height: 780px), (min-width: 391px) and (max-height: 900px) {
  .public-landing.lp .artboard.has-inline-email { position: relative; }
  .public-landing.lp .artboard.has-inline-email .social-proof {
    position: absolute;
    top: 31svh;
    left: 50%;
    margin: 0;
    transform: translateX(-50%);
  }
}

@media (max-width: 420px) {
  .public-landing.template3 .template3__card {
    min-height: 0;
    padding-inline: 24px;
  }
}

@media (min-width: 431px) {
  .public-landing .container.background-image.template1-bottom-layout,
  .public-landing.lp .artboard {
    --cta-thumb-frame-height: 74vh;
  }

  .public-landing.lp .artboard {
    width: 430px;
  }

  .public-landing .template1-bottom-cta-slot {
    width: 430px;
  }
}

@media (min-width: 768px) {
  .public-landing .container.background-image.template1-bottom-layout,
  .public-landing.lp .artboard {
    --cta-thumb-frame-height: min(74vh, 840px);
  }

  .public-landing.lp .artboard {
    padding-bottom: calc(56px + env(safe-area-inset-bottom));
  }

  .public-landing.lp .frame {
    max-height: 840px;
  }

  .public-landing.lp .frame__copy .title {
    font-size: 25px;
  }
}

.public-landing.template6 {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100svh;
  background: radial-gradient(circle at 50% -10%, rgba(37, 211, 102, .15), transparent 38%), #080d11;
}

.template6__background {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.template6__background img { width: 100%; height: 100%; object-fit: cover; }

.template6__background::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(5, 9, 13, .68), rgba(5, 9, 13, .76));
}

.template6__shell {
  position: relative;
  z-index: 1;
  width: min(100%, 430px);
  min-height: 100vh;
  min-height: 100svh;
  margin: 0 auto;
  padding: max(22px, env(safe-area-inset-top)) 14px calc(62px + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  background: rgba(5, 9, 13, .48);
}

.template6.has-background .template6__shell { background: rgba(5, 9, 13, .16); }

.template6__header {
  padding: 5px 8px 20px;
  text-align: center;
}

.template6__header h1 {
  color: var(--template6-title, #fff);
  font-size: clamp(20px, 6vw, 28px);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -.025em;
}

.template6__header span,
.template6__footer span { display: block; }

.template6__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-content: center;
  gap: 12px;
}

.template6__card {
  min-width: 0;
  padding: 6px;
  border: 1px solid rgba(255, 255, 255, .12);
  border-radius: 16px;
  background: rgba(255, 255, 255, .045);
  box-shadow: 0 10px 26px rgba(0, 0, 0, .18);
}

.template6__image {
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  background: linear-gradient(140deg, #24302e, #11191a 68%, #09100e);
  color: rgba(255, 255, 255, .42);
  font-size: 12px;
}

.template6__image img { width: 100%; height: 100%; object-fit: cover; }

.template6__caption {
  min-height: 38px;
  margin: 7px 2px 4px;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  color: var(--template6-caption, #fff);
  text-align: center;
  font-size: 12px;
  font-weight: 650;
  line-height: 1.4;
}

.template6__cta {
  width: 100%;
  min-height: 40px;
  padding: 6px 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  border: 0;
  border-radius: 9px;
  background: var(--template6-cta-background, #ffd700);
  color: var(--template6-cta-text, #000);
  box-shadow: 0 3px 12px color-mix(in srgb, var(--template6-cta-glow, #ffd700) 30%, transparent);
  font-size: var(--template6-cta-size, 14px);
  font-weight: var(--template6-cta-weight, 700);
  line-height: 1.15;
  cursor: pointer;
}

.template6__cta span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.template6__cta-icon { width: 19px; height: 19px; flex: none; }
.template6__cta:disabled { cursor: wait; opacity: .72; }
.template6__cta:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

.template6__footer {
  margin-top: auto;
  padding: 20px 10px 8px;
  color: var(--template6-footer, #ffd700);
  text-align: center;
  font-size: 12px;
  line-height: 1.35;
}

@media (max-width: 359px) {
  .template6__shell { padding-inline: 9px; }
  .template6__grid { gap: 8px; }
  .template6__card { padding: 5px; }
  .template6__caption { font-size: 11px; }
  .template6__cta { font-size: min(var(--template6-cta-size, 14px), 12px); }
}

/* Override the public button font reset without changing the card/button geometry or T8. */
.public-landing.template6:not(.template8) .template6__cta {
  min-width: 0;
  font-size: clamp(18px, var(--template6-cta-size, 18px), 22px);
  font-weight: 800;
  line-height: 1.15;
}
.public-landing.template6:not(.template8) .template6__cta span { min-width: 0; max-width: 100%; }
.public-landing.template6:not(.template8) .template6__cta-icon { width: 24px; height: 24px; }

/* Keep the original brand paths; reinforce only the white CTA contours. */
.public-landing.template4 .template4__cta-icon > path:last-child,
.public-landing.template5 .template5__cta-icon > path:last-child,
.public-landing.template6:not(.template8) .template6__cta-icon > path:last-child {
  stroke: #fff;
  stroke-width: 0.6;
  stroke-linejoin: round;
  paint-order: stroke fill;
}
.public-landing.template7 {
  --template7-top-space: clamp(12px, 3svh, 42px);
  --template7-bottom-space: max(48px, calc(env(safe-area-inset-bottom) + 38px));
  position: relative;
  display: grid;
  height: 100svh;
  min-height: 100svh;
  place-items: center;
  overflow: hidden;
  isolation: isolate;
  padding: var(--template7-top-space) 18px var(--template7-bottom-space);
  background: #080807;
  font-family: Arial, Helvetica, sans-serif;
}
.template7__background-image,
.template7__veil { position: absolute; inset: 0; width: 100%; height: 100%; }
.template7__background-image { object-fit: cover; z-index: -2; }
.template7 > picture { position: absolute; inset: 0; z-index: -2; }
.template7 > picture .template7__background-image { z-index: 0; }
.template7__veil { z-index: -1; background: linear-gradient(180deg, rgba(0,0,0,.28), rgba(0,0,0,.42)), radial-gradient(circle at 50% 30%, rgba(255,215,0,.12), transparent 70%); }
.template7__card {
  width: min(100%, 490px);
  max-height: calc(100svh - var(--template7-top-space) - var(--template7-bottom-space));
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: clamp(18px, 3svh, 44px) clamp(18px, 5vw, 42px);
  border: 1px solid rgba(255,255,255,.2);
  border-radius: 28px;
  background: rgba(10,10,10,.64);
  box-shadow: 0 26px 80px rgba(0,0,0,.55), inset 0 1px rgba(255,255,255,.08);
  backdrop-filter: blur(8px);
  text-align: center;
}
.template7__logo { display: block; width: min(50%, 170px); height: clamp(58px, 13svh, 138px); margin: 0 auto clamp(9px, 2svh, 24px); object-fit: contain; }
.template7__title { margin: 0; font-size: min(var(--template7-title-size, 26px), clamp(20px, 4svh, 32px)); line-height: 1.14; overflow-wrap: anywhere; text-wrap: balance; }
.template7__subtitle { margin: clamp(8px, 1.8svh, 16px) 0 0; font-size: min(var(--template7-subtitle-size, 16px), clamp(14px, 2.7svh, 22px)); line-height: 1.35; overflow-wrap: anywhere; }
.template7__form { display: grid; gap: clamp(8px, 1.8svh, 14px); margin-top: clamp(12px, 3svh, 32px); text-align: left; }
.template7__label { color: #f3f3f3; font-size: 14px; font-weight: 600; }
.template7__label span { color: #bdbdbd; font-weight: 400; }
.template7__input { box-sizing: border-box; width: 100%; min-height: clamp(44px, 7.8svh, 58px); padding: 0 18px; border: 1px solid rgba(255,255,255,.26); border-radius: 14px; outline: none; background: rgba(0,0,0,.5); color: #fff; font: inherit; font-size: 18px; }
.template7__input::placeholder { color: #a9a9a9; }
.template7__input:focus { border-color: #ffd700; box-shadow: 0 0 0 3px rgba(255,215,0,.18); }
.template7__cta { width: 100%; min-height: clamp(46px, 8svh, 60px); padding: 10px 18px; border: 0; border-radius: 14px; box-shadow: 0 10px 28px rgba(0,0,0,.3); cursor: pointer; font-size: min(var(--template7-cta-size, 18px), clamp(14px, 2.7svh, 20px)); line-height: 1.2; overflow-wrap: anywhere; transition: transform .15s ease, opacity .15s ease; }
.template7__cta:not(:disabled):hover { transform: translateY(-2px); }
.template7__cta:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.template7__cta:disabled { cursor: not-allowed; opacity: .52; box-shadow: none; }
.template7__error { margin: 0; color: #ffd2d2; font-size: 13px; line-height: 1.4; text-align: center; }
.template7__error[hidden] { display: none; }
.template7__phone-warning { margin: -3px 0 0; color: #ffe49a; font-size: 12px; line-height: 1.35; }
.template7__phone-warning[hidden] { display: none; }
.template7__handoff-panel { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: 20px; background: rgba(0,0,0,.8); }
.template7__handoff-card { width: min(100%, 420px); display: grid; gap: 14px; padding: 28px; border: 1px solid rgba(255,215,0,.35); border-radius: 22px; background: #17121f; color: #fff; text-align: center; box-shadow: 0 20px 70px rgba(0,0,0,.6); }
.template7__handoff-card h2 { margin: 0; font-size: 24px; }
.template7__handoff-card p { margin: 0; line-height: 1.5; }
.template7__handoff-card a, .template7__handoff-card button { display: block; min-height: 48px; padding: 12px; border: 0; border-radius: 12px; font: 700 15px/1.3 system-ui,sans-serif; text-decoration: none; cursor: pointer; }
.template7__handoff-card a { color: #111; background: #ffd700; }
.template7__handoff-card button { color: #fff; background: #363042; }
.template7__handoff-card small { color: #c2bbc9; line-height: 1.4; }
@media (max-width: 480px) { .public-landing.template7 { padding-inline: 16px; } .template7__card { border-radius: 22px; } }
@media (max-height: 480px) { .public-landing.template7 { height: auto; min-height: 100svh; overflow: visible; } .template7__card { max-height: none; } }
.public-landing.template7:focus-within { height: auto; min-height: 100svh; overflow: visible; }
.public-landing.template7:focus-within .template7__card { max-height: none; }
`;
var TEMPLATE7_CRITICAL_CSS = PUBLIC_LANDING_CSS.slice(0, PUBLIC_LANDING_CSS.indexOf("body.public-lead-capture-open")) + PUBLIC_LANDING_CSS.slice(PUBLIC_LANDING_CSS.indexOf(".public-landing.template7 {"));
var TEMPLATE8_CRITICAL_CSS = TEMPLATE7_CRITICAL_CSS + PUBLIC_LANDING_CSS.slice(PUBLIC_LANDING_CSS.indexOf(".public-landing.template6 {"), PUBLIC_LANDING_CSS.indexOf(".public-landing.template7 {")) + `
[data-template8-grid][hidden],[data-template8-entry][hidden]{display:none!important}
.template8 .template6__card:last-child:nth-child(odd){grid-column:1 / -1;width:calc((100% - var(--template8-gap,12px))/2);justify-self:center}
.template8 .template6__shell{height:100svh;min-height:100svh;padding-top:12px;padding-bottom:60px}
.template8 .template6__header{padding:6px 8px 10px}.template8 .template6__footer{padding:10px 6px 0}
.template8 .template6__image{height:clamp(36px,calc((100svh - 200px - var(--template8-extra-copy,0px))/var(--template8-rows,2) - 84px),180px);aspect-ratio:auto}
.template8 .template6__caption{min-height:30px;font-size:11px;line-height:1.3;margin:5px 2px}
.template8 .template6__cta{min-height:36px}.template8 .template6__grid{align-content:start}
@media(max-width:359px){.template8{--template8-gap:8px}}
.template8__back{position:fixed;top:12px;left:12px;z-index:5;border:1px solid #ffffff40;border-radius:10px;background:#111;color:white;padding:10px 14px;font:inherit;cursor:pointer}
.template8__status:empty{display:none}.template8__status{color:#ffd2d2;text-align:center;font:14px system-ui}
`;

// lib/landing/entryFormBusy.ts
var ENTRY_FORM_BUSY_SCRIPT = `
function setEntryFormBusy(action,busy,creationScreen) {
  var form=action && action.closest && action.closest('form');
  if(!form)return false;
  var status=form.querySelector('[data-template7-creating]');
  if(busy&&!status){
    status=document.createElement('div');
    status.setAttribute('data-template7-creating','');
    status.setAttribute('role','status');
    status.style.cssText='text-align:center;padding:12px 0';
    if(!creationScreen)status.textContent='Ingresando a tu cuenta\u2026';
    else status.innerHTML='Creando tu cuenta\u2026<div class="entry-progress" data-start="initial" data-phase="creating" role="progressbar" aria-label="Creando tu cuenta" style="margin:10px auto 0;--entry-primary:var(--t9-primary,currentColor);--entry-accent:var(--t9-secondary,currentColor);--entry-track:rgba(128,128,128,.25)"><span class="entry-progress-track"><span class="entry-progress-fill"></span></span></div>';
    action.after(status);
  }
  if(!status)return false;
  var slot=action.closest('.template9__action-slot');
  if(slot){
    if(busy&&!action.hidden)slot.style.setProperty('--t9-action-size',Math.ceil(action.getBoundingClientRect().height)+'px');
    if(!busy)slot.style.removeProperty('--t9-action-size');
  }
  status.hidden=!busy;
  action.hidden=busy;
  // Some custom CTA styles set display explicitly, overriding the native hidden rule.
  if(busy)action.style.display='none';else action.style.removeProperty('display');
  form.querySelectorAll('input[type=text],input[type=tel]').forEach(function(field){field.readOnly=busy});
  return true;
}
`;

// lib/landing/gatewayEntry.ts
function normalizeGatewayEntry(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return void 0;
  const input = value;
  if (Object.keys(input).some((key) => key !== "mode" && key !== "seconds") || input.mode !== "direct" && input.mode !== "credentials" && input.mode !== "credentials_manual" || !Number.isInteger(input.seconds) || Number(input.seconds) < 1 || Number(input.seconds) > 60) return void 0;
  return { mode: input.mode, seconds: Number(input.seconds) };
}
function gatewayEntryWait(value, template9Created = false) {
  const policy = normalizeGatewayEntry(value);
  if (!policy) return void 0;
  return {
    enabled: policy.mode === "credentials",
    seconds: policy.seconds,
    continueButtonEnabled: policy.mode !== "direct",
    ...template9Created && policy.mode !== "direct" ? { template9Created: true } : {}
  };
}

// components/public-landing/template7FastRuntime.ts
function buildTemplate7RuntimeConfig(slug, config, classicDeviceIdScript = "", transport = {}) {
  const isTemplate8 = config.layout?.template === 8;
  return {
    ...buildRuntimeConfig({ slug, config, ...transport }),
    socialProofItems: [],
    automaticLandingSelection: !!classicDeviceIdScript,
    ...(config.layout?.template === 7 || config.layout?.template === 9) && gatewayEntryWait(config.gatewayEntry)?.continueButtonEnabled ? { creationScreen: true } : {},
    ...config.layout?.template === 9 ? { template: 7, entryTemplate: 9, ctaDestination: "atrio" } : {},
    ...isTemplate8 ? {
      template: 7,
      entryTemplate: 8,
      template8: true,
      ctaDestination: "atrio",
      targetProvider: "",
      cardIndex: null,
      template8Cards: (config.content?.template8?.cards || []).map((card, i) => {
        const skinCode = card.targetProvider === "multi_skin" ? card.multiSkinCode ?? "ganamos_plus" : null;
        const gatewayOrigin = gatewayOriginFor(card.targetProvider, skinCode) || "";
        const brand = resolveGatewayEntryBrand(card.targetProvider, skinCode ? getMultiSkinBrand(skinCode) : void 0);
        return {
          ...card,
          index: i + 1,
          gatewayOrigin,
          transitionBrand: brand,
          transitionLogo: gatewayOrigin + brand.logo.replace(/\.avif$/, ".webp"),
          transitionLogoAvif: brand.logo.endsWith(".avif") ? gatewayOrigin + brand.logo : ""
        };
      })
    } : {}
  };
}

// components/public-landing/template7RuntimeNames.generated.json
var template7RuntimeNames_generated_default = {
  "t7-builder": {
    name: "t7-builder-4aee2aaa16286100fff820f1.js"
  },
  "t7-classic": {
    name: "t7-classic-32255c43096b90f0dacbfdc1.js"
  },
  "t8-builder": {
    name: "t8-builder-b6b730174318655ebcc2dbfe.js"
  },
  "t8-classic": {
    name: "t8-classic-e55b063cd3cbe186ddba6458.js"
  }
};

// components/public-landing/template7ReturnHint.ts
var TEMPLATE7_RETURN_HINT_SCRIPT = `
(function(){
  var cfg=window.__PUBLIC_LANDING_RUNTIME_CONFIG__;
  if(!cfg.creationScreen || !cfg.landingId || window.self !== window.top || window.__TEMPLATE7_REENTRY_PENDING__)return;
  var key="template7:return-view:"+JSON.stringify([cfg.landingId,cfg.slug,cfg.targetProvider,cfg.skinCode,cfg.atrioClientId,cfg.atrioId]);
  window.__T7_REMEMBER_RETURN_VIEW__=function(){
    try{localStorage.setItem(key,String(Date.now()))}catch(_){}
  };
  try{
    var seen=Number(localStorage.getItem(key)),now=Date.now();
    if(!seen || seen>now || now-seen>31536000000)return;
    localStorage.removeItem(key);
  }catch(_){return}
  var page=document.documentElement,overlay=null,delayed=false;
  page.setAttribute("data-t7-return-check","");
  function paint(){
    overlay=document.getElementById("gateway-entry-transition");
    if(!overlay)return;
    overlay.dataset.stage="verifying";
    overlay.querySelector("[data-entry-title]").textContent=delayed?"Verificando tu cuenta\u2026":"";
    overlay.querySelector("[data-entry-description]").textContent="";
    overlay.querySelector("[data-entry-progress]").hidden=true;
    overlay.querySelectorAll("[data-entry-source]").forEach(function(el){el.srcset=el.dataset.srcset});
    overlay.querySelectorAll("[data-entry-logo]").forEach(function(el){el.src=el.dataset.src});
    overlay.hidden=false;
  }
  function dismiss(){
    clearTimeout(messageTimer);clearTimeout(expiry);
    if(overlay)overlay.hidden=true;
    page.removeAttribute("data-t7-return-check");
    window.__T7_RETURN_CHECK__=null;
  }
  var messageTimer=setTimeout(function(){delayed=true;if(overlay)overlay.querySelector("[data-entry-title]").textContent="Verificando tu cuenta\u2026"},300);
  // Release the form even if the versioned runtime or its request never arrives.
  var expiry=setTimeout(dismiss,4000);
  window.__T7_RETURN_CHECK__={paint:paint,dismiss:dismiss,claim:function(){clearTimeout(expiry)}};
  window.addEventListener("pageshow",function(event){if(event.persisted && window.__T7_RETURN_CHECK__)dismiss()});
})();
`;
var TEMPLATE7_RETURN_HINT_STYLE = "<style>html[data-t7-return-check] body{visibility:hidden}html[data-t7-return-check] #gateway-entry-transition{visibility:visible}</style>";

// components/public-landing/template7RuntimeAsset.ts
function template7RuntimeAsset(template, classic) {
  const variant = `t${template}-${classic ? "classic" : "builder"}`;
  const asset = template7RuntimeNames_generated_default[variant];
  if (!asset) throw new Error("Run scripts/build-template7-runtime-assets.mjs before rendering Template 7/8");
  return asset;
}
var EARLY_FORM = `
window.__T7_RUNTIME_READY__=false;
var t7AssetTimer,t7AssetRetries=0,t7AssetLoadSerial=0,t7AssetFailed=false;
function t7AssetStatus(message){
  var grid=document.querySelector('[data-template8-grid]');
  var status=document.querySelector(grid&&!grid.hidden?'[data-template8-status]':'[data-template7-error]');
  if(status){status.textContent=message;status.hidden=!message;}
}
${ENTRY_FORM_BUSY_SCRIPT}
window.__T7_SET_FORM_BUSY__=function(action,busy){
  return t7Cfg.template===7 && !t7Cfg.template8 && t7Cfg.ctaDestination==='atrio' && !!t7Cfg.targetProvider && setEntryFormBusy(action,busy,t7Cfg.creationScreen);
};
function t7EarlyBusy(action,busy){
  if(!action)return;
  action.setAttribute('aria-busy',String(busy));
  if(window.__T7_SET_FORM_BUSY__(action,busy))return;
  var label=action.querySelector('[data-public-landing-cta-label]');
  if(label)label.textContent=busy?'Preparando...':action.getAttribute('data-public-landing-rest-label')||'Continuar';
}
window.__T7_ASSET_READY__=function(){
  clearTimeout(t7AssetTimer);t7AssetFailed=false;t7AssetStatus('');
  t7EarlyBusy(window.__T7_EARLY_ACTION__,false);
};
function t7AssetRetry(){
  if(window.__T7_RUNTIME_READY__)return;
  clearTimeout(t7AssetTimer);
  var script=document.createElement('script');script.src=window.__T7_RUNTIME_ASSET_URL__+'?entry_retry='+(++t7AssetLoadSerial);
  script.onload=function(){if(!window.__T7_RUNTIME_READY__)t7AssetFailure()};script.onerror=t7AssetFailure;
  document.head.appendChild(script);t7AssetTimer=setTimeout(t7AssetFailure,10000);
}
function t7AssetFailure(){
  if(window.__T7_RUNTIME_READY__)return;
  clearTimeout(t7AssetTimer);
  if(t7AssetRetries++<1){setTimeout(t7AssetRetry,400);return;}
  t7AssetFailed=true;t7EarlyBusy(window.__T7_EARLY_ACTION__,false);
  t7EarlyStage('entry_error','network_error');t7EarlyFlush();
  t7AssetStatus('No pudimos preparar el acceso. Toc\xE1 nuevamente el bot\xF3n para reintentar; tus datos siguen ac\xE1.');
}
window.__T7_ASSET_FAILED__=t7AssetFailure;
t7AssetTimer=setTimeout(t7AssetFailure,10000);
window.__ENTRY_FUNNEL_EARLY__=window.__ENTRY_FUNNEL_EARLY__||{started_at:Math.round(performance.timeOrigin||Date.now()),events:[]};
function t7Provenance(value){
  value=value||{};var result={};
  if(typeof value.engine==='string'&&['classic','constructor','nexobet','gateway'].includes(value.engine))result.engine=value.engine;
  if(typeof value.release==='string'&&/^[0-9a-f]{7,40}$/.test(value.release))result.release=value.release;
  if(typeof value.environment==='string'&&['production','preview','development','unknown'].includes(value.environment))result.environment=value.environment;
  if(typeof value.source==='string'&&['synthetic','unknown'].includes(value.source))result.source=value.source;
  return result;
}
try{
  var t7Cfg=window.__PUBLIC_LANDING_RUNTIME_CONFIG__||{};
  var t7Metadata=t7Provenance(window.__ENTRY_FUNNEL_METADATA__);
  t7Metadata.environment=t7Metadata.environment||'unknown';
  t7Metadata.source=navigator.webdriver===true?'synthetic':t7Metadata.source||'unknown';
  var t7Uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if(!window.__ENTRY_FUNNEL_EARLY__.context&&t7Uuid.test(String(t7Cfg.landingId))&&crypto.randomUUID){
    var t7Key='entry-funnel:v1:'+t7Cfg.landingId,t7Template=t7Cfg.entryTemplate===9?9:t7Cfg.template8?8:7,t7Flow=null,t7Now=Date.now();
    try{t7Flow=JSON.parse(sessionStorage.getItem(t7Key)||'null')}catch(e){}
    if(!t7Flow||!t7Uuid.test(String(t7Flow.flow_id))||t7Flow.landing_id!==t7Cfg.landingId||t7Flow.template!==t7Template||t7Flow.telemetry_origin!==location.origin||!Number.isSafeInteger(t7Flow.started_at)||t7Flow.started_at>t7Now||t7Flow.started_at<t7Now-86400000||(t7Flow.engine&&t7Metadata.engine&&t7Flow.engine!==t7Metadata.engine)||(t7Flow.release&&t7Metadata.release&&t7Flow.release!==t7Metadata.release))
      t7Flow={flow_id:crypto.randomUUID(),landing_id:t7Cfg.landingId,template:t7Template,telemetry_origin:location.origin,started_at:window.__ENTRY_FUNNEL_EARLY__.started_at};
    Object.assign(t7Flow,t7Metadata);
    var nav=window.__ENTRY_FUNNEL_NAVIGATION__=window.__ENTRY_FUNNEL_NAVIGATION__||{id:crypto.randomUUID(),started_at:Math.round(performance.timeOrigin||t7Now)};t7Flow.navigation_id=nav.id;
    window.__ENTRY_FUNNEL_EARLY__.context=t7Flow;window.__ENTRY_FUNNEL_EARLY__.started_at=t7Flow.started_at;
    try{sessionStorage.setItem(t7Key,JSON.stringify(t7Flow))}catch(e){}
  }
}catch(e){}
function t7EarlyStage(name,errorCode){
  var early=window.__ENTRY_FUNNEL_EARLY__;
  if(early&&typeof early.record==='function'){early.record(name,errorCode);return;}
  if(!early||early.events.some(function(item){return item.name===name}))return;
  var navigation=window.__ENTRY_FUNNEL_NAVIGATION__;
  if(early.events.length<8)early.events.push({id:crypto.randomUUID?crypto.randomUUID():undefined,name:name,at:Date.now(),navigation_id:navigation&&navigation.id,navigation_started_at:navigation&&navigation.started_at,...(errorCode?{error_code:errorCode}:{})});
}
function t7EarlyFlush(){
  if(window.__T7_RUNTIME_READY__)return;
  try{
    var early=window.__ENTRY_FUNNEL_EARLY__,flow=early&&early.context;
    if(early&&typeof early.flush==='function'){early.flush();return;}
    if(!flow||!early.events.length||!navigator.sendBeacon)return;
    var events=early.events.filter(function(event){return event.id}).map(function(event){return Object.assign(t7Provenance(flow),{id:event.id,name:event.name,elapsed_ms:Math.max(0,Math.min(86400000,event.at-flow.started_at)),navigation_id:event.navigation_id,navigation_elapsed_ms:Math.max(0,Math.min(86400000,event.at-event.navigation_started_at)),component:'landing',...(flow.release?{component_release:flow.release}:{}),...(event.error_code?{error_code:event.error_code}:{})})});
    var runtimeConfig=window.__PUBLIC_LANDING_RUNTIME_CONFIG__;
    navigator.sendBeacon(((runtimeConfig&&runtimeConfig.apiBase)||'/api') + '/entry-funnel',new Blob([JSON.stringify({landing_id:flow.landing_id,flow_id:flow.flow_id,template:flow.template,events:events})],{type:'text/plain'}));
  }catch(e){}
}
if(typeof window.__ENTRY_FUNNEL_EARLY__.flush!=='function'){
window.addEventListener('pagehide',t7EarlyFlush);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')t7EarlyFlush()});
}
requestAnimationFrame(function(){if(document.visibilityState!=='hidden')t7EarlyStage('page_visible')});
function t7Early(event){
  var target=event.target;
  if(!target||!target.closest||window.__T7_RUNTIME_READY__)return;
  var form=target.closest('[data-template7-form]');
  if(form){
    window.__T7_FORM_INTERACTED__=true;
    var input=form.querySelector('[data-template7-name]');
    var cta=form.querySelector('[data-public-landing-cta]');
    if(cta&&cta.type!=='submit')cta.disabled=!input||!String(input.value||'').trim();
    if(event.type==='focusin'&&target.matches('[data-template7-name]'))t7EarlyStage('name_focus');
    if(event.type==='input'&&target.matches('[data-template7-name]')){
      if(target.value.length)t7EarlyStage('name_started');
      if(target.value.trim()&&target.checkValidity())t7EarlyStage('name_valid');
    }
  }
  var action=target.closest('[data-template8-card-index],[data-public-landing-cta]');
  if(event.type==='submit'&&form)action=form.querySelector('[data-public-landing-cta]');
  if((event.type==='click'||event.type==='submit')&&action){
    event.preventDefault();event.stopImmediatePropagation();
    if(action.type==='submit'&&input&&!input.value.trim()){input.focus();return;}
    if(!action.disabled && (t7AssetFailed || window.__T7_EARLY_ACTION__!==action)){
      if(action.matches('[data-public-landing-cta]')){
        t7EarlyStage('cta_clicked');window.__T7_EARLY_CTA_RECORDED__=true;
        if(form&&input&&input.value.trim()&&window.__T7_WHATSAPP_FORM_SUBMITTED__)window.__T7_WHATSAPP_FORM_SUBMITTED__();
      }
      if(window.__T7_EARLY_ACTION__!==action)t7EarlyBusy(window.__T7_EARLY_ACTION__,false);
      window.__T7_EARLY_ACTION__=action;t7EarlyBusy(action,true);
      if(t7AssetFailed){t7AssetFailed=false;t7AssetRetries=0;t7AssetStatus('');t7AssetRetry();}
    }
  }
}
['focusin','input','click','submit'].forEach(function(type){window.addEventListener(type,t7Early,true)});
`;
function renderTemplate7RuntimeAsset(slug, config, deviceIdScript = "", transport = {}) {
  const asset = template7RuntimeAsset(config.layout?.template === 8 ? 8 : 7, !!deviceIdScript);
  const runtimeConfig = buildTemplate7RuntimeConfig(slug, config, deviceIdScript, transport);
  const settings = JSON.stringify(runtimeConfig).replace(/[<>&\u2028\u2029]/g, (value) => `\\u${value.charCodeAt(0).toString(16).padStart(4, "0")}`);
  const identity = deviceIdScript ? `(function(){${deviceIdScript};window.__TEMPLATE7_GET_DEVICE_ID__=getOrCreateDeviceId;})();` : "";
  const url = `${transport.publicAssetBase ?? transport.assetBase ?? ""}/public-assets/template-entry/${asset.name}`;
  return {
    preload: `<link rel="preload" as="script" href="${url}">`,
    config: `${runtimeConfig.creationScreen ? TEMPLATE7_RETURN_HINT_STYLE : ""}<script data-template7-runtime-config>window.__PUBLIC_LANDING_RUNTIME_CONFIG__=${settings};window.__T7_RUNTIME_ASSET_URL__=${JSON.stringify(url)};${identity}${runtimeConfig.creationScreen ? TEMPLATE7_RETURN_HINT_SCRIPT : ""}${EARLY_FORM}</script>`,
    script: `${runtimeConfig.creationScreen ? "<script>if(window.__T7_RETURN_CHECK__)window.__T7_RETURN_CHECK__.paint();</script>" : ""}<script src="${url}" data-template7-runtime defer onerror="window.__T7_ASSET_FAILED__()"></script>`
  };
}

// components/public-landing/AtrioPrewarmScript.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function escapeScriptJson3(value) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => ({
    "<": "\\u003c",
    ">": "\\u003e",
    "&": "\\u0026",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
  })[character] || character);
}
function AtrioPrewarmScript({ slug, landingId, deviceIdScript = "", apiBase = "/api" }) {
  if (!slug || !landingId) return null;
  const script = `
    (function () {
      try {
        ${deviceIdScript}
        ${deviceIdScript ? buildTemplate7BoundedRequestScript() : ""}
        var slug = ${escapeScriptJson3(slug)};
        window.__PUBLIC_LANDING_ATRIO_PROMISES = window.__PUBLIC_LANDING_ATRIO_PROMISES || {};
        if (!window.__PUBLIC_LANDING_ATRIO_PROMISES[slug]) {
          var active = null, cancelled = false;
          var pending = Promise.resolve(window.__LB_IDENTITY_READY__ || true).then(function (ready) {
            if (cancelled || ready !== true) return null;
            active = window.__T7_FETCH_JSON__(${escapeScriptJson3(apiBase + "/template7/destination")}, {
            method: "POST", credentials: "same-origin",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ landing_id: ${escapeScriptJson3(landingId)}, landing_slug: slug${deviceIdScript ? ", device_id: getOrCreateDeviceId()" : ""} }),
            cache: "no-store"
          },12000); return active; }).catch(function () { return null; });
          pending.cancel=function(){cancelled=true;if(active&&active.cancel)active.cancel();};
          window.__PUBLIC_LANDING_ATRIO_PROMISES[slug] = pending;
        }
      } catch (e) {}
    })();
  `;
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("script", { dangerouslySetInnerHTML: { __html: script } });
}

// components/public-landing/template7ReentryScript.ts
function buildTemplate7ReentryScript(gatewayOrigin, landingPath, checkGatewaySession = true) {
  let origin;
  try {
    const url = new URL(gatewayOrigin);
    if (url.protocol !== "https:" || url.username || url.password) return "";
    origin = url.origin;
  } catch {
    return "";
  }
  const encoded = JSON.stringify(origin).replace(/</g, "\\u003c");
  const encodedPath = JSON.stringify(landingPath || "").replace(/</g, "\\u003c");
  const landingOrigins = [
    "https://mkt.panelbotadmin.com",
    "https://landing.panelbotadmin.com",
    ...(process.env.TEMPLATE7_LANDING_ORIGINS || "").split(",").map((value) => value.trim()).filter(Boolean)
  ];
  const allowed = JSON.stringify(landingOrigins).replace(
    /[<>&\u2028\u2029]/g,
    (value) => `\\u${value.charCodeAt(0).toString(16).padStart(4, "0")}`
  );
  return `<script data-template7-reentry>
    (function () {
      if (window.self !== window.top) return;
      try {
        var gateway = ${encoded};
        var url = new URL(window.location.href);
        var landingPath = ${encodedPath} || url.pathname;
        if (${allowed}.indexOf(url.origin) === -1) return;
        if (!/^\\/(?:l\\/)?[a-z0-9][a-z0-9_-]{0,159}\\/?$/i.test(url.pathname) && url.pathname !== "/") return;
        var key = "template7:reentry:" + gateway;
        var stored = JSON.parse(window.sessionStorage.getItem(key) || "null");
        var returned = url.searchParams.get("__t7_resume");
        if (returned && stored && stored.nonce === returned && stored.expiresAt > Date.now()) {
          var original = new URL(stored.url);
          if (original.origin === url.origin && (stored.returnPath || original.pathname) === url.pathname && url.pathname === landingPath) {
            window.sessionStorage.removeItem(key);
            // A missing gateway session should not bounce on every refresh.
            try { window.localStorage.removeItem("template7:gateway-visited:" + gateway); } catch(e) {}
            window.history.replaceState(window.history.state, "", original.pathname + original.search + original.hash);
            return;
          }
        }
        // Shared accounts can carry another skin's gateway cookie. Resolve that
        // account through this landing's saved skin instead of reopening it.
        if (!${JSON.stringify(checkGatewaySession)}) return;
        // This hint never authorizes access or identifies an account. The
        // gateway must validate its own cookie; start validates local identity.
        var visited = Number(window.localStorage.getItem("template7:gateway-visited:" + gateway) || 0);
        if (!visited || visited > Date.now() || Date.now() - visited > 31536000000) return;
        // Keep attribution and form-prefill parameters on the landing's origin.
        // Return to the rendered landing, even when ?landing selected it from
        // the root or another route. The gateway sees no attribution/prefill.
        url.searchParams.delete("__t7_resume");
        var nonce = window.crypto.randomUUID();
        var back = new URL(landingPath, url.origin);
        window.sessionStorage.setItem(key, JSON.stringify({ nonce: nonce, url: url.href, returnPath: back.pathname, expiresAt: Date.now() + 120000 }));
        back.searchParams.set("__t7_resume", nonce);
        var destination = new URL("/resume", gateway);
        destination.searchParams.set("return_to", back.href);
        window.__TEMPLATE7_REENTRY_PENDING__ = true;
        window.location.replace(destination.href);
      } catch (e) { window.__TEMPLATE7_REENTRY_PENDING__ = false; }
    })();
  </script>`;
}
function guardTemplate7ReentryScripts(html) {
  return html.replace(
    /<script>([\s\S]*?)<\/script>/g,
    (_, source) => `<script>if (!window.__TEMPLATE7_REENTRY_PENDING__) {${source}
}</script>`
  );
}

// components/public-landing/metaPixelHtml.ts
function escapeHtml2(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function escapeScriptJson4(value) {
  return JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (character) => {
    switch (character) {
      case "<":
        return "\\u003c";
      case ">":
        return "\\u003e";
      case "&":
        return "\\u0026";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        return character;
    }
  });
}
function buildPixelInitScript(pixelId, slug, phoneCountryCode = "54", legacyClassicTracking = false) {
  const safePixelId = pixelId.replace(/\D+/g, "");
  if (!safePixelId) return "";
  const storageNamespace = `landing-builder:${safePixelId}:${slug}`;
  return `<script>
    (function () {
      !function(f,b,e,v,n,t,s){
        if(f.fbq) return;
        n=f.fbq=function(){
          n.callMethod
            ? n.callMethod.apply(n, arguments)
            : n.queue.push(arguments);
        };
        if(!f._fbq) f._fbq=n;
        n.push=n;
        n.loaded=!0;
        n.version='2.0';
        n.queue=[];
        t=b.createElement(e);
        t.async=!0;
        t.src=v;
        s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s);
      }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

      try {${legacyClassicTracking ? "\n        if (!/(?:^|; )_fbp=/.test(document.cookie)) document.cookie = '_fbp=' + encodeURIComponent('fb.1.' + Date.now() + '.' + Math.floor(Math.random() * 10000000000)) + '; path=/; max-age=7776000; SameSite=Lax';" : ""}
        var params = new URLSearchParams(window.location.search);
        var storageNamespace = ${escapeScriptJson4(storageNamespace)};

        function storageKey(key){
          return storageNamespace + ':' + key;
        }

        function readMeta(key){
          try {
            return window.__META && window.__META[key] ? window.__META[key] : '';
          } catch (e) {
            return '';
          }
        }

        function readLocalStorage(key){
          try {
            return localStorage.getItem(storageKey(key)) || '';
          } catch (e) {
            return '';
          }
        }

        function writeLocalStorage(key, value){
          try {
            if (value) localStorage.setItem(storageKey(key), value);
          } catch (e) {}
        }

        function sanitizeAddressBar(){
          try {
            var url = new URL(window.location.href);
            var sensitiveKeys = ['email', 'em', 'phone', 'ph', 'fn', 'ln', 'external_id', 'eid', 'ct', 'st', 'zip', 'country'];
            var changed = false;
            sensitiveKeys.forEach(function(key){
              if (url.searchParams.has(key)) {
                url.searchParams.delete(key);
                changed = true;
              }
            });
            if (changed) {
              window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
            }
          } catch (e) {}
        }

        function firstNonEmpty(values){
          for (var i = 0; i < values.length; i += 1) {
            var value = values[i];
            if (value != null) {
              var text = String(value).trim();
              if (text) return text;
            }
          }
          return '';
        }

        function normEmail(v){
          v = (v || '').trim().toLowerCase();
          return v || undefined;
        }

        ${buildPhoneNormalizerScript("normPhone")}

        function safeUUID(){
          if (window.crypto && typeof window.crypto.randomUUID === 'function') {
            return window.crypto.randomUUID();
          }
          return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c){
            var r = Math.random() * 16 | 0;
            var v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
          });
        }

        function getOrCreateExternalId(){
          try {
            var existing = readLocalStorage('external_id');
            if (existing) return existing;
            var created = safeUUID();
            localStorage.setItem(storageKey('external_id'), created);
            return created;
          } catch (e) {
            return safeUUID();
          }
        }

        var userEmail = normEmail(firstNonEmpty([
          params.get('email'),
          params.get('em'),
          readLocalStorage('em'),
          readMeta('userEmail')
        ]));

        var userPhone = normPhone(firstNonEmpty([
          params.get('phone'),
          params.get('ph'),
          readLocalStorage('ph'),
          readMeta('userPhone')
        ]), ${escapeScriptJson4(phoneCountryCode)}) || undefined;

        var userFn = firstNonEmpty([
          params.get('fn'),
          readMeta('userFn')
        ]) || undefined;

        var userLn = firstNonEmpty([
          params.get('ln'),
          readMeta('userLn')
        ]) || undefined;

        var externalId =
          firstNonEmpty([readMeta('externalId'), readLocalStorage('external_id')${legacyClassicTracking ? ", params.get('external_id'), params.get('eid')" : ""}]) ||
          getOrCreateExternalId();

        writeLocalStorage('external_id', externalId);
        writeLocalStorage('em', userEmail);
        writeLocalStorage('ph', userPhone);
        writeLocalStorage('ct', params.get('ct') || '');
        writeLocalStorage('st', params.get('st') || '');
        writeLocalStorage('zip', params.get('zip') || '');
        writeLocalStorage('country', params.get('country') || '');
        sanitizeAddressBar();

        fbq('init', ${escapeScriptJson4(safePixelId)}, {
          em: userEmail,
          ph: userPhone,
          fn: userFn,
          ln: userLn,
          external_id: externalId
        });

        fbq('trackSingle', ${escapeScriptJson4(safePixelId)}, 'PageView');

        window.__META = {
          PIXEL_ID: ${escapeScriptJson4(safePixelId)},
          userEmail: userEmail,
          userPhone: userPhone,
          userFn: userFn,
          userLn: userLn,
          externalId: externalId,
          safeUUID: safeUUID
        };
      } catch (e) {
        console.error('Meta Pixel init error', e);
      }
    })();
  </script>`;
}
function buildPixelNoscript(pixelId) {
  const safePixelId = pixelId.replace(/\D+/g, "");
  if (!safePixelId) return "";
  return `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${escapeHtml2(
    safePixelId
  )}&amp;ev=PageView&amp;noscript=1" alt=""></noscript>`;
}

// components/public-landing/whatsappLandingExtras.ts
function renderInlineEmailCapture() {
  return `<div class="inline-email-capture"><div class="inline-email-capture__field"><svg class="inline-email-capture__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg><input data-inline-email-input type="email" inputmode="email" autocomplete="email" maxlength="254" aria-label="Email para desbloquear un bono" aria-describedby="inline-email-error" placeholder="Ingresa tu email para desbloquear un bono"></div><small id="inline-email-error" data-inline-email-error role="status"></small></div>`;
}

// lib/landing/entryFunnel.bootstrap.ts
function publicEntryFunnelMetadata(engine) {
  const release = process.env.VERCEL_GIT_COMMIT_SHA || process.env.ENTRY_FUNNEL_RELEASE;
  const environment = process.env.VERCEL_ENV || (process.env.NODE_ENV === "development" ? "development" : "unknown");
  return entryFunnelProvenance({
    engine,
    ...release && /^[0-9a-f]{7,40}$/.test(release) ? { release } : {},
    environment: ["production", "preview", "development"].includes(environment) ? environment : "unknown",
    source: process.env.ENTRY_FUNNEL_SYNTHETIC === "1" ? "synthetic" : "unknown"
  });
}
var EARLY_PUBLIC_TELEMETRY = `(function(c){
var w=window,m=c.telemetry,endpoint=c.telemetryPath||'/api/entry-funnel';
m.source=navigator.webdriver===true?'synthetic':m.source;
w.__ENTRY_FUNNEL_METADATA__=Object.assign({},m);
if(w.__entryFunnel||w.__ENTRY_FUNNEL_EARLY__)return;
var uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
if(!uuid.test(c.landingId)||![1,2,3,4,5,6,7,8,9,10,11].includes(c.template))return;
function id(){
  if(crypto.randomUUID)return crypto.randomUUID();
  var b=crypto.getRandomValues(new Uint8Array(16));b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;
  var h=Array.from(b,function(n){return n.toString(16).padStart(2,'0')}).join('');
  return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}
var key='entry-funnel:v1:'+c.landingId,now=Date.now(),old,start=Math.round(performance.timeOrigin||now);
if(!Number.isSafeInteger(start)||start>now||start<=now-86400000)start=now;
try{old=JSON.parse(sessionStorage.getItem(key)||'null')}catch(_){}
if(!old||!uuid.test(String(old.flow_id))||old.landing_id!==c.landingId||old.template!==c.template||old.telemetry_origin!==location.origin||old.telemetry_path!==c.telemetryPath||!Number.isSafeInteger(old.started_at)||old.started_at>now||old.started_at<=now-86400000||(old.engine&&old.engine!==m.engine)||(old.release!==undefined&&m.release!==undefined&&old.release!==m.release))old=null;
var f=Object.assign({},m,{landing_id:c.landingId,flow_id:old?old.flow_id:id(),template:c.template,telemetry_origin:location.origin,started_at:old?old.started_at:start});
if(c.telemetryPath)f.telemetry_path=c.telemetryPath;
if(old&&uuid.test(String(old.attempt_id))&&Number.isInteger(old.attempt_number)&&old.attempt_number>=1&&old.attempt_number<=1000){f.attempt_id=old.attempt_id;f.attempt_number=old.attempt_number;if(['new','existing'].includes(old.account_kind))f.account_kind=old.account_kind;}
var nav=w.__ENTRY_FUNNEL_NAVIGATION__={id:id(),started_at:start};f.navigation_id=nav.id;
var e=w.__ENTRY_FUNNEL_EARLY__={started_at:f.started_at,context:Object.assign({},f),events:[]};
var names=['page_visible','form_visible','name_focus','name_started','name_valid','cta_clicked','entry_error','visibility_hidden'].concat(c.whatsappStages||[]);
var limit=names.length;
try{sessionStorage.setItem(key,JSON.stringify(f))}catch(_){}
function active(){return w.__ENTRY_FUNNEL_EARLY__===e&&!w.__entryFunnel;}
function stage(name,error){
  if(!active()||e.events.length>=limit||!names.includes(name)||e.events.some(function(v){return v.name===name}))return;
  var v={id:id(),name:name,at:Date.now(),navigation_id:nav.id,navigation_started_at:nav.started_at};if(error)v.error_code=error;e.events.push(v);
}
function beginAttempt(){
  if(!active())return w.__entryFunnel&&w.__entryFunnel.context?w.__entryFunnel.context():null;
  f.attempt_id=id();f.attempt_number=Math.min(1000,(Number(f.attempt_number)||0)+1);delete f.account_kind;delete f.entry_strategy;
  e.context=Object.assign({},f);try{sessionStorage.setItem(key,JSON.stringify(f))}catch(_){}
  var cta=e.events.slice().reverse().find(function(v){return v.name==='cta_clicked'&&!v.attempt_id});
  if(!cta){cta={id:id(),name:'cta_clicked',at:Date.now(),navigation_id:nav.id,navigation_started_at:nav.started_at};if(e.events.length>=limit)e.events.shift();e.events.push(cta);}
  cta.attempt_id=f.attempt_id;cta.attempt_number=f.attempt_number;
  return Object.assign({},f);
}
function visible(){
  if(!active()||document.visibilityState==='hidden')return;
  stage('page_visible');var form=document.querySelector('[data-entry-funnel-form], [data-template7-form]');
  if(form&&form.getClientRects().length)stage('form_visible');
}
function flush(){
  if(!active()||!e.events.length)return;
  try{
    var events=e.events.slice(0,limit).filter(function(v){return typeof v.id==='string'&&uuid.test(v.id)&&names.includes(v.name)&&Number.isSafeInteger(v.at)&&uuid.test(String(v.navigation_id))&&Number.isSafeInteger(v.navigation_started_at)}).map(function(v){
      var row=Object.assign({},m,{id:v.id,name:v.name,elapsed_ms:Math.max(0,Math.min(86400000,v.at-f.started_at)),navigation_id:v.navigation_id,navigation_elapsed_ms:Math.max(0,Math.min(86400000,v.at-v.navigation_started_at)),component:'landing'});if(m.release)row.component_release=m.release;
      if(v.name==='cta_clicked'&&uuid.test(String(v.attempt_id))&&Number.isInteger(v.attempt_number)&&v.attempt_number>=1&&v.attempt_number<=1000){row.attempt_id=v.attempt_id;row.attempt_number=v.attempt_number;}
      if(v.name==='entry_error'){row.error_code=['network_error','request_timeout'].includes(v.error_code)?v.error_code:'unknown';row.error_stage='runtime';}return row;
    });
    if(!events.length)return;
    var body=JSON.stringify({landing_id:f.landing_id,flow_id:f.flow_id,template:f.template,events:events,experiment_cohort:c.template===9?w.__T9_ENTRY_COHORT__:undefined});
    try{if(navigator.sendBeacon&&navigator.sendBeacon(endpoint,new Blob([body],{type:'text/plain'})))return;}catch(_){}
    if(typeof fetch==='function')fetch(endpoint,{method:'POST',body:body,headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',keepalive:true}).catch(function(){});
  }catch(_){}
}
e.record=stage;e.flush=flush;e.beginAttempt=beginAttempt;
function hidden(){if(active()){stage('visibility_hidden');flush();}}
w.addEventListener('pagehide',hidden);
w.addEventListener('pageshow',function(event){if(active()&&event.persisted){nav=w.__ENTRY_FUNNEL_NAVIGATION__={id:id(),started_at:Date.now()};f.navigation_id=nav.id;e.context.navigation_id=nav.id;e.events=[];visible();}});
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')hidden();else visible();});
w.addEventListener('error',function(event){if(active()&&event.target&&event.target.matches&&event.target.matches('script[data-public-landing-runtime]')){stage('entry_error','network_error');flush();}},true);
document.addEventListener('focusin',function(event){if(active()&&event.target&&event.target.matches&&event.target.matches('[data-entry-funnel-name], [data-template7-name]')){visible();stage('name_focus');}});
document.addEventListener('input',function(event){var t=event.target;if(active()&&t&&t.matches&&t.matches('[data-entry-funnel-name], [data-template7-name]')){if(t.value.length)stage('name_started');if(t.value.trim()&&t.checkValidity())stage('name_valid');}});
document.addEventListener('click',function(event){if(!active())return;var t=event.target,a=t&&t.closest&&t.closest('[data-public-landing-cta], [data-entry-funnel-cta], [data-template7-submit]');if(a&&!a.disabled&&a.getAttribute('aria-disabled')!=='true')stage('cta_clicked');},true);
requestAnimationFrame(visible);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',visible,{once:true});
setTimeout(function(){if(active()){stage('entry_error','request_timeout');flush();}},10000);
})`.replace(/^ +/gm, "");
var WHATSAPP_FORM_OBSERVER = `(function(){
  var w=window, selector='[data-template7-form] [data-template7-whatsapp]';
  if(w.__T7_WHATSAPP_FORM_SUBMITTED__||!w.__ENTRY_FUNNEL_EARLY__||document.documentElement.hasAttribute('data-t9-simple'))return;
  function record(name){
    if(w.__entryFunnel)w.__entryFunnel.emit(name);
    else if(w.__ENTRY_FUNNEL_EARLY__)w.__ENTRY_FUNNEL_EARLY__.record(name);
  }
  function visible(){
    var field=document.querySelector(selector);
    if(!field||field.disabled||document.visibilityState==='hidden'||w.__T7_ENTRY_STARTED__||!field.getClientRects().length||getComputedStyle(field).visibility!=='visible')return;
    var rect=field.getBoundingClientRect();
    if(rect.bottom>0&&rect.top<innerHeight&&rect.right>0&&rect.left<innerWidth)record('whatsapp_field_visible');
  }
  function observe(){
    var field=document.querySelector(selector);
    if(!field)return;
    visible();
    if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(visible).observe(field);
    if(typeof MutationObserver!=='undefined')new MutationObserver(visible).observe(document.documentElement,{attributes:true,attributeFilter:['data-t7-return-check']});
  }
  document.addEventListener('focusin',function(event){
    if(event.target.matches&&event.target.matches(selector)){visible();record('whatsapp_field_focus');}
  });
  document.addEventListener('input',function(event){
    if(event.target.matches&&event.target.matches(selector)&&event.target.value)record('whatsapp_field_started');
  });
  w.__T7_WHATSAPP_FORM_SUBMITTED__=function(){try{if(document.querySelector(selector))record('whatsapp_form_submitted');}catch(_){}};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});else observe();
  requestAnimationFrame(visible);
  document.addEventListener('visibilitychange',visible);
  w.addEventListener('pageshow',function(){requestAnimationFrame(visible);});
})()`;
function buildLandingEntryFunnelScript(config) {
  const telemetryPath = config.apiBase ? config.apiBase + "/entry-funnel" : void 0;
  if (config.engine === "gateway" ? !telemetryPath || !ENTRY_FUNNEL_GATEWAY_PATH.test(telemetryPath) : telemetryPath !== void 0)
    throw new Error("Invalid gateway telemetry route");
  const watchWhatsapp = config.captureWhatsapp === true && (config.template === 7 || config.template === 9) && (config.engine === "constructor" || config.engine === "classic");
  const settings = JSON.stringify({
    landingId: config.landingId,
    template: config.template,
    ...watchWhatsapp ? { whatsappStages: ["whatsapp_field_visible", "whatsapp_field_focus", "whatsapp_field_started", "whatsapp_form_submitted"] } : {},
    ...telemetryPath ? { telemetryPath } : {},
    telemetry: publicEntryFunnelMetadata(config.engine)
  }).replace(/</g, "\\u003c");
  return `try{${EARLY_PUBLIC_TELEMETRY}(${settings});${watchWhatsapp ? WHATSAPP_FORM_OBSERVER : ""}}catch(_){};`;
}

// components/public-landing/renderPublicLandingHtml.tsx
var TEMPLATE7_EXAMPLE_NAMES = [
  "Mart\xEDn",
  "Luc\xEDa",
  "Sof\xEDa",
  "Mateo",
  "Valentina",
  "Tom\xE1s",
  "Camila",
  "Nicol\xE1s",
  "Julieta",
  "Benjam\xEDn",
  "Florencia",
  "Agust\xEDn"
];
var SOCIAL_PROOF_ITEMS2 = [
  { quote: "Muy buena atencion, me respondieron al toque \u{1F64C}", name: "Nico R." },
  { quote: "Me guiaron con paciencia y buena onda \u2705", name: "Juan P." },
  { quote: "Todo super claro, sin vueltas y rapido \u{1F4AC}", name: "Mica F." },
  { quote: "Atencion de diez, se nota que estan atentos \u{1F91D}", name: "Seba L." },
  { quote: "Respondieron enseguida y me ayudaron con todo \u26A1", name: "Romi D." },
  { quote: "Muy buena predisposicion desde el primer mensaje \u{1F64F}", name: "Lau T." },
  { quote: "Me explicaron todo facil y con mucha claridad \u2728", name: "Dario C." },
  { quote: "Da confianza cuando te responden tan rapido \u{1F4F2}", name: "Cami V." },
  { quote: "Excelente trato, muy humanos para atender \u{1F60A}", name: "Pablo M." },
  { quote: "Me senti bien acompa\xF1ado en todo momento \u{1F64C}", name: "Gise A." },
  { quote: "Rapidos, claros y muy atentos \u2705", name: "Fede L." },
  { quote: "La atencion fue simple y re amable \u{1F4AC}", name: "Sofi B." },
  { quote: "Siempre contestan con buena onda \u{1F91D}", name: "Tomi A." },
  { quote: "Me resolvieron la consulta en minutos \u26A1", name: "Vale M." },
  { quote: "Muy prolijos para explicar cada paso \u2728", name: "Leo C." },
  { quote: "Atencion cercana, nada robotica \u{1F60A}", name: "Flor G." },
  { quote: "Te responden rapido y van al punto \u{1F4F2}", name: "Maxi N." },
  { quote: "Buena energia y mucha predisposicion \u{1F64F}", name: "Agus R." },
  { quote: "Todo facil desde el primer WhatsApp \u2705", name: "Dani P." },
  { quote: "Me gusto la claridad con la que atienden \u{1F4AC}", name: "Juli S." },
  { quote: "Super atentos, se nota el compromiso \u{1F64C}", name: "Mati V." },
  { quote: "Muy buena respuesta, cero vueltas \u26A1", name: "Carla D." },
  { quote: "Atencion amable y bien organizada \u{1F91D}", name: "Lucas E." },
  { quote: "Me ayudaron rapido y con paciencia \u{1F60A}", name: "Meli Q." },
  { quote: "Siempre atentos a cada mensaje \u{1F4F2}", name: "Nacho T." },
  { quote: "Muy claro todo, excelente predisposicion \u2728", name: "Ana K." },
  { quote: "Se nota que hay equipo atras respondiendo \u{1F64C}", name: "Bruno F." },
  { quote: "Buena atencion y seguimiento constante \u2705", name: "Rocio L." },
  { quote: "Responden rapido y con trato cordial \u{1F4AC}", name: "Marcos H." },
  { quote: "Todo ordenado, claro y muy humano \u{1F91D}", name: "Pau M." }
];
function escapeHtml3(value) {
  return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function attr2(name, value) {
  if (value === void 0 || value === null || value === false || value === "") return "";
  return ` ${name}="${escapeHtml3(value)}"`;
}
function styleAttr2(styles) {
  const css = Object.entries(styles).filter(([, value]) => value !== void 0 && value !== null && value !== false && value !== "").map(([key, value]) => `${key}:${String(value)}`).join(";");
  return css ? attr2("style", css) : "";
}
function renderScriptElement(element) {
  const script = element?.props?.dangerouslySetInnerHTML?.__html;
  return script ? `<script>${script}</script>` : "";
}
function buildImageSrcSet2(image) {
  if (!image) return "";
  return [
    image.mobile ? `${image.mobile} 640w` : "",
    image.tablet ? `${image.tablet} 1024w` : "",
    image.desktop ? `${image.desktop} 1600w` : ""
  ].filter(Boolean).join(", ");
}
function buildPreloadLinks(config, assetBase = "") {
  if (usesTemplate9Design(config.layout?.template)) return `<link rel="preload" as="image" href="${getTemplate9Brand(config.tracking?.target_provider || "rey_de_ases", config.tracking?.skin_code, assetBase).logo}" fetchpriority="high">`;
  if (config.layout?.template === 7) {
    const logo = config.content;
    return logo?.logoUrl ? `<link rel="preload" as="image" href="${escapeHtml3(logo.logoUrl)}"${attr2("imagesrcset", logo.logoSrcSet)} fetchpriority="high">` : "";
  }
  if (config.layout?.template === 8) {
    const background = config.content?.template8?.backgroundImageUrl || "";
    const image = template8Image(background || config.content?.template8?.cards?.[0]?.imageUrl || "", !!background);
    return image.src ? `<link rel="preload" as="image" href="${escapeHtml3(image.src)}"${attr2("imagesrcset", image.srcSet)}${attr2("imagesizes", image.srcSet ? image.sizes : "")} fetchpriority="high">` : "";
  }
  if (config.layout?.template === 6) {
    const background = config.content?.template6?.backgroundImageUrl || "";
    const image = template8Image(background || config.content?.template6?.cards?.[0]?.imageUrl || "", !!background);
    return image.src ? `<link rel="preload" as="image" href="${escapeHtml3(image.src)}"${attr2("imagesrcset", image.srcSet)}${attr2("imagesizes", image.srcSet ? image.sizes : "")} fetchpriority="high">` : "";
  }
  if (config.layout?.template === 4 || config.layout?.template === 5) {
    const section = config.layout.template === 4 ? config.content?.template4 : config.content?.template5;
    const image = section?.backgroundImageUrl || section?.profileImageUrl || "";
    return image ? `<link rel="preload" as="image" href="${escapeHtml3(image)}" fetchpriority="high">` : "";
  }
  const selected = getResponsiveBackgroundData2(config);
  const firstBackground = selected.currentImage;
  const firstBackgroundSrcSet = selected.srcSet;
  const firstBackgroundSizes = config.layout?.template === 2 ? "(max-width: 430px) 100vw, 430px" : "100vw";
  const logoUrl = config.content?.logoUrl || "";
  return [
    firstBackground ? `<link rel="preload" as="image" href="${escapeHtml3(firstBackground)}"${firstBackgroundSrcSet ? ` imagesrcset="${escapeHtml3(firstBackgroundSrcSet)}" imagesizes="${escapeHtml3(firstBackgroundSizes)}"` : ""} fetchpriority="high">` : "",
    logoUrl ? `<link rel="preload" as="image" href="${escapeHtml3(logoUrl)}"${attr2("imagesrcset", config.content?.logoSrcSet)} fetchpriority="high">` : ""
  ].filter(Boolean).join("");
}
function template7GatewayOrigin2(config) {
  if (config.layout?.template !== 7 && config.layout?.template !== 9) return "";
  const raw = gatewayOriginFor(config.tracking?.target_provider, config.tracking?.skin_code);
  try {
    const url = new URL(raw || "");
    return url.protocol === "https:" ? url.origin : "";
  } catch {
    return "";
  }
}
function publicMetadata(config, slug) {
  if (usesTemplate9Design(config.layout?.template)) return {
    title: config.content?.title?.map((line) => line.trim()).filter(Boolean).join(" ") || TEMPLATE9_DEFAULTS.titleLine1,
    description: config.content?.subtitle?.map((line) => line.trim()).filter(Boolean).join(" ") || TEMPLATE9_DEFAULTS.subtitleLine1,
    image: getTemplate9Brand(config.tracking?.target_provider || "rey_de_ases", config.tracking?.skin_code).logo
  };
  if (config.layout?.template === 6 || config.layout?.template === 8) {
    const isTemplate8 = config.layout?.template === 8;
    const cover = { ...config.content?.template6, ...isTemplate8 ? { ...config.content?.template8, showWhatsAppLogo: false } : {} };
    return {
      title: cover?.headerText?.replace(/\s+/g, " ").trim() || config.name || slug,
      description: cover?.footerText?.replace(/\s+/g, " ").trim() || (isTemplate8 ? "Eleg\xED tu p\xE1gina y convers\xE1 con tu asesor." : "Contactanos por WhatsApp."),
      image: cover?.cards?.[0]?.imageUrl || ""
    };
  }
  const contentTitle = (config.content?.title ?? []).map((line) => String(line ?? "").trim()).filter(Boolean).join(" ");
  const contentDescription = (config.content?.subtitle ?? []).map((line) => String(line ?? "").trim()).filter(Boolean).join(" ");
  const title = contentTitle || config.name || slug;
  const description = contentDescription || "Contactanos por WhatsApp para recibir atenci\xF3n inmediata.";
  const responsiveImage = config.background?.imagesResponsive?.[0];
  const image = responsiveImage?.desktop || responsiveImage?.tablet || responsiveImage?.mobile || config.background?.images?.[0] || config.content?.logoUrl || "";
  return { title, description, image };
}
function buildPublicMetadataTags(config, slug, canonicalUrl) {
  const metadata = publicMetadata(config, slug);
  const canonical = String(canonicalUrl ?? "").trim();
  if (usesTemplate9Design(config.layout?.template) && canonical) metadata.image = new URL(metadata.image, canonical).href;
  return [
    `<meta name="description" content="${escapeHtml3(metadata.description)}">`,
    canonical ? `<link rel="canonical" href="${escapeHtml3(canonical)}">` : "",
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${escapeHtml3(metadata.title)}">`,
    `<meta property="og:description" content="${escapeHtml3(metadata.description)}">`,
    canonical ? `<meta property="og:url" content="${escapeHtml3(canonical)}">` : "",
    metadata.image ? `<meta property="og:image" content="${escapeHtml3(metadata.image)}">` : "",
    `<meta name="twitter:card" content="${metadata.image ? "summary_large_image" : "summary"}">`,
    `<meta name="twitter:title" content="${escapeHtml3(metadata.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml3(metadata.description)}">`,
    metadata.image ? `<meta name="twitter:image" content="${escapeHtml3(metadata.image)}">` : ""
  ].filter(Boolean).join("");
}
function renderWhatsAppIcon2(className) {
  return `<svg class="${escapeHtml3(
    className
  )}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="#25D366" d="${WHATSAPP_GREEN_PATH}"/><path fill="#FFFFFF" d="${WHATSAPP_WHITE_PATH}"/></svg>`;
}
function formatTemplate4Time(offsetMinutes = 0) {
  return new Intl.DateTimeFormat("es-AR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Argentina/Buenos_Aires"
  }).format(new Date(Date.now() + offsetMinutes * 60 * 1e3));
}
function renderTemplate4Avatar(profileImageUrl, large = false) {
  const className = large ? "template4__photo template4__photo--large" : "template4__photo";
  if (profileImageUrl) {
    return `<img src="${escapeHtml3(profileImageUrl)}"${imageFallbackAttributes2(profileImageUrl)} alt="" class="${className}" decoding="async" loading="eager">`;
  }
  return `<div class="${className}">foto${large ? "<br>asesora" : ""}</div>`;
}
function template4Text(value, fallback, name) {
  return escapeHtml3((value || fallback).replace(/\{\{\s*name\s*\}\}/gi, name));
}
function template5Lines2(value, fallback, maxLines) {
  const lines = String(value || fallback).split(/\r?\n/).map((line) => line.trim()).filter(Boolean).slice(0, maxLines);
  return lines.length > 0 ? lines : fallback.split(/\r?\n/).slice(0, maxLines);
}
function renderTemplate5Title(lines) {
  return lines.map(
    (line, index) => index === 0 ? `<span>${escapeHtml3(line)}</span>` : `<b>${escapeHtml3(line)}</b>`
  ).join("");
}
function renderTemplate5Avatar(profileImageUrl) {
  if (profileImageUrl) {
    return `<img src="${escapeHtml3(profileImageUrl)}"${imageFallbackAttributes2(profileImageUrl)} alt="" class="template5__avatar-img" decoding="async" loading="eager">`;
  }
  return `<div class="template5__avatar-placeholder">foto<br>asesor</div>`;
}
function renderPrivacyFooter(config) {
  if (usesTemplate9Design(config.layout?.template)) return "";
  const businessName = config.name || "el responsable de esta landing";
  const template7IdentityNotice = config.layout?.template === 7 ? "<p><strong>Identidad t\xE9cnica.</strong> Usamos la cookie propia necesaria <code>lb_cid</code> para conservar su identidad t\xE9cnica y evitar cuentas duplicadas. Dura dos a\xF1os. Si elimina las cookies del navegador, puede generarse una identidad nueva.</p>" : "";
  return `${config.layout?.template === 9 ? "" : `<footer class="public-privacy-footer"><button type="button" class="public-privacy-link" data-public-privacy-open aria-haspopup="dialog">Pol\xEDtica de privacidad</button></footer>`}<dialog class="public-privacy-dialog" data-public-privacy-dialog aria-labelledby="public-privacy-title"><div class="public-privacy-dialog__header"><h2 id="public-privacy-title">Pol\xEDtica de privacidad</h2><button type="button" class="public-privacy-dialog__close" data-public-privacy-close aria-label="Cerrar pol\xEDtica de privacidad">\xD7</button></div><div class="public-privacy-dialog__content"><p><strong>Responsable.</strong> Esta landing es gestionada por ${escapeHtml3(
    businessName
  )}.</p>${template7IdentityNotice}<p><strong>Datos tratados.</strong> Al navegar o utilizar el bot\xF3n de contacto pueden procesarse datos t\xE9cnicos del dispositivo y la conexi\xF3n, cookies e identificadores publicitarios, la procedencia de la visita y los datos que usted proporcione voluntariamente.</p><p><strong>Finalidades.</strong> Los datos se utilizan para atender consultas por WhatsApp, operar el servicio, medir resultados y atribuir conversiones publicitarias.</p><p><strong>Meta.</strong> Esta landing puede utilizar Meta Pixel y Conversions API. En consecuencia, cierta informaci\xF3n puede compartirse con Meta Platforms para medici\xF3n, atribuci\xF3n y publicidad, de acuerdo con sus pol\xEDticas.</p><p><strong>Derechos y contacto.</strong> Puede solicitar informaci\xF3n, actualizaci\xF3n o supresi\xF3n de sus datos mediante el canal de WhatsApp ofrecido en esta landing.</p><p>Tambi\xE9n puede administrar las cookies desde su navegador y revisar sus preferencias publicitarias en Meta.</p><div class="public-privacy-dialog__links"><a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer noopener">Pol\xEDtica de privacidad de Meta</a><a href="https://www.facebook.com/adpreferences/ad_settings" target="_blank" rel="noreferrer noopener">Preferencias de anuncios de Meta</a></div></div></dialog>`;
}
function pixelScriptForTemplate(pixelId, slug, phoneCountryCode, template, legacyExternalId = false) {
  const original = buildPixelInitScript(pixelId, slug, phoneCountryCode, legacyExternalId);
  if (template !== 7 && template !== 9 || !original) return original;
  const body = original.slice("<script>".length, -"</script>".length);
  return `<script>(function(){function init(){${body}}var ready=window.__LB_IDENTITY_READY__;if(ready&&typeof ready.then==="function")ready.then(init,init);else init();})();</script>`;
}
function renderTextLines2(lines) {
  return lines.map((line, index) => `${escapeHtml3(line)}${index < lines.length - 1 ? "<br>" : ""}`).join("");
}
function getResponsiveBackgroundData2(config) {
  const images = config.background?.images || [];
  const responsiveImages = config.background?.imagesResponsive || [];
  const safeImages = images.filter(Boolean);
  const mobileImages = responsiveImages.map((image) => image.mobile).filter((image) => Boolean(image));
  const rotationImages = mobileImages.length ? mobileImages : safeImages;
  const interval = Math.max(1, Number(config.background?.rotateEveryHours) || 24) * 36e5;
  const index = rotationImages.length > 1 ? Math.floor(Date.now() / interval) % rotationImages.length : 0;
  const firstResponsiveImage = responsiveImages[index];
  const currentImage = firstResponsiveImage?.mobile || safeImages[index] || "";
  const srcSet = buildImageSrcSet2(firstResponsiveImage);
  return {
    currentImage,
    rotationImages,
    srcSet,
    rotateEveryHours: config.background?.rotateEveryHours ?? 24,
    index
  };
}
function backgroundVariantAttributes(config) {
  const { index } = getResponsiveBackgroundData2(config);
  const variants = (config.background?.imagesResponsive || []).map((image, i) => ({
    srcSet: buildImageSrcSet2(image),
    original: config.background?.imagesOriginal?.[i] || ""
  }));
  return attr2("data-template7-background-variants", variants.length ? JSON.stringify(variants) : "") + attr2("data-image-fallback", config.background?.imagesOriginal?.[index]);
}
function imageFallbackAttributes2(source) {
  const original = originalUrl(source);
  return source === original ? "" : attr2("data-image-fallback", original) + ` onerror="this.onerror=null;this.removeAttribute('srcset');this.src=this.dataset.imageFallback"`;
}
function cssBackgroundFallback(source, property) {
  const original = originalUrl(source);
  if (source === original) return "";
  return `<img hidden aria-hidden="true" alt="" style="display:none" decoding="async" src="${escapeHtml3(source)}" data-background-original="${escapeHtml3(original)}" onerror="this.onerror=null;var p=this.parentElement;if(p)p.style.setProperty('${property}','url('+JSON.stringify(this.dataset.backgroundOriginal)+')')">`;
}
function renderRotatingBackground(config, overlay = true) {
  const { currentImage, rotationImages, srcSet, rotateEveryHours } = getResponsiveBackgroundData2(config);
  if (currentImage) {
    return `<img src="${escapeHtml3(currentImage)}"${backgroundVariantAttributes(config)}${imageFallbackAttributes2(currentImage)}${attr2("srcset", srcSet)} sizes="100vw" alt="" class="background-layer background-layer__image" data-public-landing-rotating-image="true" data-public-landing-images="${escapeHtml3(
      JSON.stringify(rotationImages)
    )}" data-public-landing-rotate-hours="${escapeHtml3(rotateEveryHours)}" loading="eager" fetchpriority="high" decoding="async" width="1080" height="1920">${overlay ? '<div class="overlay"></div>' : ""}`;
  }
  return `<div class="background-layer">${overlay ? '<div class="overlay"></div>' : ""}</div>`;
}
function renderFrameBackgroundTemplate2(config) {
  const { currentImage, rotationImages, srcSet, rotateEveryHours } = getResponsiveBackgroundData2(config);
  if (!currentImage) return "";
  return `<img src="${escapeHtml3(currentImage)}"${backgroundVariantAttributes(config)}${imageFallbackAttributes2(currentImage)}${attr2(
    "srcset",
    srcSet
  )} sizes="(max-width: 430px) 100vw, 430px" alt="" class="frame__bg"${attr2(
    "data-public-landing-rotating-image",
    rotationImages.length > 0 ? "true" : ""
  )} data-public-landing-images="${escapeHtml3(
    JSON.stringify(rotationImages)
  )}" data-public-landing-rotate-hours="${escapeHtml3(
    rotateEveryHours
  )}" loading="eager" fetchpriority="high" decoding="async" width="430" height="780">`;
}
function renderWhatsAppButton(config, templateVariant = "default", options = {}) {
  const ctaText = config.content?.ctaText || "\xA1Contactar ya!";
  if (templateVariant === "template3") {
    return `<button type="button" class="template3__retry"${styleAttr2({
      display: options.hideButton ? "none" : void 0
    })} data-public-landing-cta${attr2(
      "data-public-landing-auto-start",
      options.autoStart ? "true" : ""
    )} data-public-landing-rest-label="haz clic aqu\xED." data-public-landing-loading-label="conectando..." data-public-landing-disabled-label="reintenta en un momento" aria-label="Reintentar redirecci\xF3n a WhatsApp"><span data-public-landing-cta-label>haz clic aqu\xED.</span></button>`;
  }
  const isTemplate2Like = templateVariant === "template2";
  const buttonClass = isTemplate2Like ? "cta" : "whatsapp-button";
  const iconClass = isTemplate2Like ? "cta__icon" : "whatsapp-icon";
  const buttonStyle = {
    color: config.colors?.ctaText ?? "#FFFFFF",
    background: config.colors?.ctaBackground ?? "#25D366",
    "font-size": `${config.typography?.cta?.sizePx ?? 18}px`,
    "font-weight": config.typography?.cta?.weight ?? 700,
    display: options.hideButton ? "none" : void 0,
    "box-shadow": isTemplate2Like ? void 0 : `0 0 30px 8px ${config.colors?.ctaGlow ?? "#FFD700"}`
  };
  return `<button type="button" class="${buttonClass}"${styleAttr2(buttonStyle)} data-public-landing-cta${attr2(
    "data-public-landing-auto-start",
    options.autoStart ? "true" : ""
  )} aria-label="${escapeHtml3(ctaText)}"><span${isTemplate2Like ? ' class="cta__fill"' : ""} data-public-landing-cta-label>${escapeHtml3(ctaText)}</span>${options.hideButton ? "" : renderWhatsAppIcon2(iconClass)}</button>`;
}
function normalizeCtaPosition(config) {
  const rawPosition = config.layout?.ctaPosition ?? "between_title_and_info";
  const value = rawPosition === "below_info" ? "between_info_and_badge" : rawPosition;
  const allowed = ["top", "between_title_and_info", "between_info_and_badge", "bottom"];
  return allowed.includes(value) ? value : "between_title_and_info";
}
function renderTemplate1({ config }) {
  const hasLogo = Boolean(config.content?.logoUrl);
  const titleLines = config.content?.title || [];
  const subtitleLines = config.content?.subtitle || [];
  const badgeText = config.content?.footerBadgeText || "";
  const ctaPosition = normalizeCtaPosition(config);
  const isBottomCta = ctaPosition === "bottom";
  const emailCaptureEnabled = config.emailCapture?.enabled === true;
  const cta = `${emailCaptureEnabled ? renderInlineEmailCapture() : ""}${renderWhatsAppButton(config)}`;
  return `<main class="public-landing landing-shell"><section class="container background-image${isBottomCta ? " template1-bottom-layout" : ""}${emailCaptureEnabled ? " has-inline-email" : ""}">${renderRotatingBackground(
    config,
    false
  )}<div class="content">${hasLogo ? `<img src="${escapeHtml3(config.content?.logoUrl)}"${attr2("srcset", config.content?.logoSrcSet)}${imageFallbackAttributes2(config.content?.logoUrl || "")} class="logo" alt="${escapeHtml3(
    config.name
  )}" decoding="async" fetchpriority="high" width="200" height="150" data-public-landing-trigger style="cursor:pointer">` : ""}${ctaPosition === "top" ? cta : ""}<p class="title" data-public-landing-trigger${styleAttr2(
    {
      color: config.colors?.title ?? "#FFFFFF",
      "font-size": `${config.typography?.title?.sizePx ?? 26}px`,
      "font-weight": config.typography?.title?.weight ?? 700,
      cursor: "pointer"
    }
  )}>${renderTextLines2(titleLines)}</p>${ctaPosition === "between_title_and_info" ? cta : ""}<p class="subtitle" data-public-landing-trigger${styleAttr2({
    color: config.colors?.subtitle ?? "#FFFFFF",
    "font-size": `${config.typography?.subtitle?.sizePx ?? 16}px`,
    "font-weight": config.typography?.subtitle?.weight ?? 400,
    cursor: "pointer"
  })}>${renderTextLines2(subtitleLines)}</p>${ctaPosition === "between_info_and_badge" ? cta : ""}${badgeText ? `<p class="description" data-public-landing-trigger${styleAttr2({
    color: config.colors?.badge ?? "#FFD700",
    "font-size": `${config.typography?.badge?.sizePx ?? 16}px`,
    "font-weight": config.typography?.badge?.weight ?? 700,
    cursor: "pointer"
  })}>-${escapeHtml3(badgeText)}-</p>` : ""}</div>${isBottomCta ? `<div class="template1-bottom-cta-slot">${cta}</div>` : ""}</section></main>`;
}
function renderTemplate2({ config }) {
  const hasLogo = Boolean(config.content?.logoUrl);
  const titleLines = config.content?.title || [];
  const subtitleLines = config.content?.subtitle || [];
  const badgeArray = config.content?.footerBadge || [];
  const badgeText = (badgeArray.find((line) => line && line.trim().length > 0) || config.content?.footerBadgeText || "").trim();
  const isSocialProofEnabled = config.socialProof?.enabled !== false;
  const activeSocialProof = SOCIAL_PROOF_ITEMS2[0];
  const emailCaptureEnabled = config.emailCapture?.enabled === true;
  return `<main class="public-landing lp"><section class="phone-view"><div class="artboard${emailCaptureEnabled ? " has-inline-email" : ""}"><div class="frame">${renderFrameBackgroundTemplate2(config)}${hasLogo ? `<img src="${escapeHtml3(config.content?.logoUrl)}"${attr2("srcset", config.content?.logoSrcSet)}${imageFallbackAttributes2(config.content?.logoUrl || "")} alt="${escapeHtml3(
    config.name
  )}" class="frame__logo" decoding="async" fetchpriority="high" width="220" height="160" data-public-landing-trigger style="cursor:pointer">` : ""}<div class="frame__copy">${badgeText ? `<p class="eyebrow"${styleAttr2({
    color: config.colors?.badge ?? "#FFD700",
    "font-size": `${config.typography?.badge?.sizePx ?? 16}px`,
    "font-weight": config.typography?.badge?.weight ?? 700,
    cursor: "pointer"
  })} data-public-landing-trigger>${escapeHtml3(badgeText)}</p>` : ""}<h1 class="title"${styleAttr2({
    color: config.colors?.title ?? "#FFFFFF",
    "font-size": `${config.typography?.title?.sizePx ?? 26}px`,
    "font-weight": config.typography?.title?.weight ?? 700,
    cursor: "pointer"
  })} data-public-landing-trigger>${renderTextLines2(titleLines)}</h1></div></div>${emailCaptureEnabled ? renderInlineEmailCapture() : ""}${renderWhatsAppButton(
    config,
    "template2"
  )}${isSocialProofEnabled ? `<section class="social-proof" aria-label="Prueba social" data-public-landing-social-proof data-public-landing-trigger style="cursor:pointer"><p class="social-proof__quote" data-public-landing-social-quote>&quot;${escapeHtml3(
    activeSocialProof.quote
  )}&quot;</p><p class="social-proof__meta" data-public-landing-social-meta>${escapeHtml3(
    activeSocialProof.name
  )} <span aria-hidden="true">-</span> <span class="social-proof__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span></p><div class="social-proof__progress" data-public-landing-social-progress aria-hidden="true"></div></section>` : ""}<div class="features" data-public-landing-trigger style="cursor:pointer">${subtitleLines.map(
    (line) => `<p${styleAttr2({
      color: config.colors?.subtitle ?? "#FFFFFF",
      "font-size": `${config.typography?.subtitle?.sizePx ?? 16}px`,
      "font-weight": config.typography?.subtitle?.weight ?? 400
    })}>${escapeHtml3(line)}</p>`
  ).join("")}</div></div></section></main>`;
}
function renderTemplate3({ config }) {
  return `<main class="public-landing template3"><section class="template3__card" aria-live="polite"><svg class="template3__whatsapp" viewBox="0 0 32 32" role="img" aria-label="WhatsApp"><path fill="currentColor" d="M16.04 3A12.82 12.82 0 0 0 5.08 22.47L3 30l7.72-2.02A12.88 12.88 0 1 0 16.04 3Zm0 23.58a10.66 10.66 0 0 1-5.43-1.49l-.39-.23-4.58 1.2 1.22-4.46-.25-.4a10.68 10.68 0 1 1 9.43 5.38Zm5.85-7.99c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.72.16-.21.32-.82 1.05-1.01 1.26-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.63 9.63 0 0 1-1.78-2.22c-.19-.32-.02-.49.14-.65.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.06-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.84.77.33 1.36.53 1.83.68.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.52.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38Z"></path></svg><h1 class="template3__title">Conectando...</h1><p class="template3__copy">Te estamos redirigiendo a nuestro chat de<br>WhatsApp para atenderte enseguida.</p><span class="template3__spinner" aria-hidden="true"></span><div class="template3__fallback"><span>Si no eres redirigido en unos segundos,</span>${renderWhatsAppButton(config, "template3", {
    autoStart: true
  })}</div></section></main>`;
}
function renderTemplate4({ config }) {
  const rawName = config.content?.title?.[0]?.trim() || "Asesor";
  const name = escapeHtml3(rawName);
  const chat = config.content?.template4;
  const profileImageUrl = chat?.profileImageUrl || "";
  const backgroundImageUrl = chat?.backgroundImageUrl || "";
  const backgroundStyle = backgroundImageUrl ? ` style="--template4-chat-background-image:url(&quot;${escapeHtml3(backgroundImageUrl)}&quot;);--template4-chat-background-size:cover;--template4-chat-background-position:center;--template4-chat-background-opacity:1;--template4-chat-background-overlay:linear-gradient(rgba(7,16,19,.42),rgba(7,16,19,.42))"` : "";
  const bubble1 = template4Text(
    chat?.bubble1Text,
    "Hola, soy {{name}}, enviame un mensaje y comenzamos ya mismo.",
    rawName
  );
  const bubble2Intro = template4Text(
    chat?.bubble2Intro,
    "Te acompa\xF1o en todo el proceso",
    rawName
  );
  const bubble2Items = chat?.bubble2Items?.filter((item) => item.trim().length > 0) || [
    "\u{1F4B8} Cargas y retiros las 24hs",
    "\u{1F464} Atencion personalizada",
    "\u{1F6E1}\uFE0F Respaldo y mas de 5 anos de experiencia"
  ];
  const bubble3 = template4Text(
    chat?.bubble3Text,
    "Arrancamos? Toca abajo y comenzamos",
    rawName
  );
  const ctaText = config.content?.ctaText?.trim() || "ABRIR WHATSAPP";
  const ctaColor = config.colors?.ctaText || "#FFFFFF";
  const ctaBackground = config.colors?.ctaBackground || "#25D366";
  const timeOne = formatTemplate4Time(-2);
  const timeTwo = formatTemplate4Time(-1);
  const timeThree = formatTemplate4Time();
  return `<main class="public-landing template4"><section class="template4__phone" aria-label="Chat en vivo"${backgroundStyle}>${cssBackgroundFallback(backgroundImageUrl, "--template4-chat-background-image")}<div class="template4__intro"><div class="template4__spinner">${renderTemplate4Avatar(profileImageUrl, true)}</div><div class="template4__intro-copy"><span>Abriendo sala</span><strong>Abriendo tu chat con ${name}</strong><p>Atencion abierta ahora</p></div></div><header class="template4__header"><div class="template4__avatar-wrap">${renderTemplate4Avatar(profileImageUrl)}<i class="template4__online-dot"></i></div><div class="template4__who"><b>${name} \xB7 Asesora</b><span data-template4-status>En linea \xB7 responde en ~40 seg</span></div><time class="template4__time" data-template4-current-time>${timeThree}<br><i>24/7</i></time></header><div class="template4__thread" data-public-landing-trigger><div class="template4__stack" data-template4-stack><div class="template4__live-pill"><i></i><span><b data-template4-live-count>14</b> personas est\xE1n escribiendo en este momento</span></div><div class="template4__bubble template4__bubble--in template4__bubble--delay-1"><p>${bubble1}</p><span data-template4-message-time>${timeOne}</span></div><div class="template4__bubble template4__bubble--in template4__bubble--delay-2"><p>${bubble2Intro}</p><ul>${bubble2Items.map((item) => `<li>${template4Text(item, "", rawName)}</li>`).join("")}</ul><span data-template4-message-time>${timeTwo}</span></div><div class="template4__bubble template4__bubble--in template4__bubble--delay-3"><p>${bubble3}</p><span data-template4-message-time>${timeThree}</span></div></div></div><footer class="template4__footer"><button type="button" class="template4__cta" style="color:${escapeHtml3(ctaColor)};background:${escapeHtml3(ctaBackground)}" data-public-landing-cta data-public-landing-rest-label="${escapeHtml3(ctaText)}" data-public-landing-loading-label="Abriendo..." data-public-landing-disabled-label="Sin numero disponible" aria-label="${escapeHtml3(ctaText)}">${renderWhatsAppIcon2("template4__cta-icon")}<span data-public-landing-cta-label>${escapeHtml3(ctaText)}</span></button></footer></section></main>`;
}
function renderTemplate5Configured({ config }) {
  const name = escapeHtml3(config.name || "asesor");
  const currentTime = formatTemplate4Time();
  const live = config.content?.template5;
  const titleLines = template5Lines2(
    live?.titleText,
    "ESTA PASANDO\nAHORA MISMO.",
    3
  );
  const subtitle = template5Lines2(
    live?.subtitleText,
    "Un asesor te abre la cuenta en 2 minutos por WhatsApp y te acompa\xF1a en todo el proceso...",
    2
  ).map(escapeHtml3).join("<br>");
  const profileImageUrl = live?.profileImageUrl?.trim() || "";
  const backgroundImageUrl = live?.backgroundImageUrl?.trim() || "";
  const backgroundStyle = backgroundImageUrl ? ` style="--template5-background-image:url(&quot;${escapeHtml3(backgroundImageUrl)}&quot;);--template5-background-opacity:0.72"` : "";
  return `<main class="public-landing template5"><section class="template5__phone" aria-label="Atencion en vivo"${backgroundStyle}>${cssBackgroundFallback(backgroundImageUrl, "--template5-background-image")}<div class="template5__ambient" aria-hidden="true"></div><div class="template5__curtain"><span>EN VIVO</span><strong>Entrando...</strong></div><div class="template5__scroll"><div class="template5__topline"><div class="template5__live-badge"><span class="template5__live-dot"></span><strong>EN VIVO</strong><time data-template5-current-time>${currentTime}</time></div><span class="template5__viewers"><b data-template5-viewer-count>1.278</b> viendo</span></div><section class="template5__hero" data-public-landing-trigger><h1>${renderTemplate5Title(titleLines)}</h1><p>${subtitle}</p></section><section class="template5__advisor"><div class="template5__avatar-wrap">${renderTemplate5Avatar(profileImageUrl)}<i class="template5__advisor-dot"></i></div><div><strong>${name} \xB7 tu asesora designada</strong><span>En linea \xB7 responde en ~40 seg</span></div></section><div class="template5__progress" aria-hidden="true"><span></span></div><section class="template5__feed" aria-label="Actividad en vivo"><div><strong><span class="template5__feed-dot"></span> EN VIVO</strong></div><p data-template5-feed-row><span><b>Camilo A.</b><small data-template5-feed-time>hace 5 s</small></span><strong>$ 1.150.000</strong></p><p data-template5-feed-row><span><b>Sebastian G.</b><small data-template5-feed-time>hace 17 s</small></span><strong>$ 260.000</strong></p><p data-template5-feed-row><span><b>Laura P.</b><small data-template5-feed-time>hace 29 s</small></span><strong>$ 780.000</strong></p></section><section class="template5__activity" aria-label="Actividad de asesores"><article><span>Cuentas creadas</span><strong><b data-template5-created-count>1323</b></strong></article><article><span>Asesores disponibles</span><strong><b data-template5-advisor-count>6</b> en vivo</strong></article></section></div><footer class="template5__footer"><button type="button" class="template5__cta" data-public-landing-cta data-public-landing-rest-label="ENTRAR POR WHATSAPP" data-public-landing-loading-label="Abriendo..." data-public-landing-disabled-label="Sin numero disponible" aria-label="ENTRAR POR WHATSAPP">${renderWhatsAppIcon2("template5__cta-icon")}<span data-public-landing-cta-label>ENTRAR POR WHATSAPP</span></button></footer></section></main>`;
}
function resourceWarmup(config) {
  if (config.layout?.template !== 8) return buildTemplate7ResourceWarmup(template7GatewayOrigin2(config));
  return buildTemplate7ResourceWarmup("", void 0, true);
}
function renderTemplate(params) {
  if (params.config.layout?.template === 10 || params.config.layout?.template === 11) {
    return renderTemplate9View(params.config, false, params.legalBasePath || `/l/${encodeURIComponent(params.slug)}`, params.publicAssetBase ?? params.assetBase) + TEMPLATE9_UI_SCRIPT;
  }
  if (params.config.layout?.template === 9) {
    const code = params.config.tracking?.skin_code;
    const brand = landingEntryBrand(params.config.tracking?.target_provider, code, 9);
    return renderTemplate9View(params.config, false, params.legalBasePath || `/l/${encodeURIComponent(params.slug)}`, params.publicAssetBase ?? params.assetBase) + renderGatewayEntryTransition(params.config.tracking?.target_provider || "rey_de_ases", { stage: "creating", gatewayOrigin: template7GatewayOrigin2(params.config), brand }) + TEMPLATE9_UI_SCRIPT;
  }
  if (params.config.layout?.template === 8) return renderTemplate8View(params);
  if (params.config.layout?.template === 7) return renderTemplate7(params);
  if (params.config.layout?.template === 6) return renderTemplate6(params);
  if (params.config.layout?.template === 5) return renderTemplate5Configured(params);
  if (params.config.layout?.template === 4) return renderTemplate4(params);
  if (params.config.layout?.template === 3) return renderTemplate3(params);
  if (params.config.layout?.template === 2) return renderTemplate2(params);
  return renderTemplate1(params);
}
function renderPublicLandingHtml(params, inline = false) {
  params = { ...params, config: optimizeTemplate7Images(params.config) };
  const { slug, config, cachedPhone, canonicalUrl, engine = "constructor" } = params;
  const isTemplate8 = config.layout?.template === 8;
  const isTemplate7 = usesAtrioTemplate(config.layout?.template ?? 0);
  const pixelId = String(config.tracking?.pixelId || "").trim().replace(/\D+/g, "");
  const metadata = publicMetadata(config, slug);
  const t9Brand = usesTemplate9Design(config.layout?.template) ? getTemplate9Brand(config.tracking?.target_provider || "rey_de_ases", config.tracking?.skin_code) : null;
  const canvasAttribute = t9Brand ? template9CanvasAttribute(t9Brand) : config.layout?.template === 4 ? ' style="background-color:#102326"' : "";
  const themeColor = config.layout?.template === 4 ? "#102326" : t9Brand?.deep ?? "#000000";
  const supabaseOrigin = (() => {
    const raw = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    try {
      return raw ? new URL(raw).origin : "";
    } catch {
      return "";
    }
  })();
  const gatewayOrigin = template7GatewayOrigin2(config);
  const phonePrewarmScript = isTemplate7 || config.layout?.template === 11 ? "" : renderScriptElement(
    PhonePrewarmScript({ slug, initialPhone: cachedPhone })
  );
  const transport = { apiBase: params.apiBase, assetBase: params.assetBase, publicAssetBase: params.publicAssetBase, ...engine === "gateway" ? { engine } : {} };
  const runtimeAsset = isTemplate7 ? renderTemplate7RuntimeAsset(slug, config, "", transport) : null;
  const identityBootstrap = isTemplate7 ? buildClientIdentityBootstrapScript(isTemplate8 ? void 0 : { slug, landingId: config.id || "" }, {
    apiBase: params.apiBase,
    recoveryNamespace: params.recoveryNamespace
  }) : "";
  const runtimeScript = runtimeAsset ? runtimeAsset.script : `${renderScriptElement(PublicLandingRuntimeScript({ slug, config, engine }))}<script data-public-landing-runtime src="/public-assets/template-entry/${publicLandingRuntimeAsset_generated_default.name}" defer></script>`;
  const template7PlaceholderScript = isTemplate7 && config.layout?.template !== 9 ? `<script>(()=>{const input=document.querySelector('[data-template7-name]');if(!input)return;const names=${JSON.stringify(TEMPLATE7_EXAMPLE_NAMES)};input.placeholder='Ej.: '+names[Math.floor(Math.random()*names.length)];})();</script>` : "";
  const whatsappBrandStyle = [10, 11].includes(Number(config.layout?.template)) ? `<style>${TEMPLATE9_CSS}</style>` : "";
  const bootstrap = `${experimentHead(config)}<script>${buildLandingEntryFunnelScript({ landingId: config.id || "", template: config.layout?.template || 1, engine, apiBase: params.apiBase, captureWhatsapp: config.template7Capture?.whatsapp })}</script>`;
  const resources = `${params.publicAssetBase ? `<link rel="preconnect" href="${escapeHtml3(params.publicAssetBase)}">` : ""}${params.assetBase ? PUBLIC_LANDING_FAVICON_LINK.replace('href="/', `href="${escapeHtml3(params.assetBase)}/`) : PUBLIC_LANDING_FAVICON_LINK}<meta name="theme-color" content="${themeColor}">${supabaseOrigin ? `<link rel="preconnect" href="${escapeHtml3(supabaseOrigin)}" crossorigin><link rel="dns-prefetch" href="${escapeHtml3(supabaseOrigin)}">` : ""}${gatewayOrigin ? `<link rel="preconnect" href="${escapeHtml3(gatewayOrigin)}"><link rel="dns-prefetch" href="${escapeHtml3(gatewayOrigin)}">` : ""}${pixelId ? '<link rel="preconnect" href="https://www.facebook.com"><link rel="preconnect" href="https://connect.facebook.net">' : ""}${runtimeAsset?.preload || ""}${identityBootstrap}${runtimeAsset?.config || ""}${phonePrewarmScript}${buildPreloadLinks(config, params.publicAssetBase ?? params.assetBase)}${isTemplate7 ? `<style data-template7-critical>${isTemplate8 ? TEMPLATE8_CRITICAL_CSS : TEMPLATE7_CRITICAL_CSS + (config.layout?.template === 9 ? TEMPLATE9_CSS : "")}</style>` : `<link rel="stylesheet" href="/public-assets/template-entry/${publicLandingStyleAsset_generated_default.name}">${whatsappBrandStyle}`}${pixelScriptForTemplate(
    pixelId,
    slug,
    config.tracking?.phoneCountryCode || "54",
    config.layout?.template || 0,
    engine === "classic" && !isTemplate7
  )}`;
  const content = `${buildPixelNoscript(pixelId)}${renderTemplate(params)}${template7PlaceholderScript}${renderPrivacyFooter(
    config
  )}${runtimeScript}${isTemplate7 ? resourceWarmup(config) : ""}`;
  if (inline) return bootstrap + resources + content;
  const html = `<!doctype html><html lang="es"${canvasAttribute}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">${bootstrap}<title>${escapeHtml3(metadata.title)}</title>${buildPublicMetadataTags(config, slug, canonicalUrl)}${resources}</head><body${canvasAttribute}>${content}</body></html>`;
  if (!isTemplate7 || isTemplate8 || engine === "gateway") return html;
  const reentry = buildTemplate7ReentryScript(gatewayOrigin, `/l/${encodeURIComponent(slug)}`, config.tracking?.target_provider !== "multi_skin");
  return reentry ? guardTemplate7ReentryScripts(html).replace("<head>", "<head>" + reentry) : html;
}
function renderClassicTemplate7InlineHtml(params, deviceIdScript, includeTelemetryBootstrap = true) {
  const config = optimizeTemplate7Images(params.config);
  const pixelId = String(config.tracking?.pixelId || "").trim().replace(/\D+/g, "");
  const isTemplate8 = config.layout?.template === 8;
  const originalAsset = renderTemplate7RuntimeAsset(params.slug, config, deviceIdScript);
  const runtimeAsset = { ...originalAsset, preload: (includeTelemetryBootstrap ? `${experimentHead(config)}<script>${buildLandingEntryFunnelScript({ landingId: config.id || "", template: config.layout?.template || 7, engine: "classic", captureWhatsapp: config.template7Capture?.whatsapp })}</script>` : "") + originalAsset.preload };
  const html = `${runtimeAsset.preload}${runtimeAsset.config}${isTemplate8 ? "" : renderScriptElement(AtrioPrewarmScript({ slug: params.slug, landingId: config.id || "", deviceIdScript }))}${buildPreloadLinks(config)}<style data-template7-critical>${isTemplate8 ? TEMPLATE8_CRITICAL_CSS : TEMPLATE7_CRITICAL_CSS + (config.layout?.template === 9 ? TEMPLATE9_CSS : "")}</style>${pixelScriptForTemplate(pixelId, params.slug, config.tracking?.phoneCountryCode || "54", 7)}${buildPixelNoscript(pixelId)}${renderTemplate({ ...params, config, legalBasePath: `/${encodeURIComponent(params.slug)}` })}${renderPrivacyFooter(config.layout?.template === 9 ? config : { ...config, layout: { ...config.layout, template: 0 } })}${runtimeAsset.script}${resourceWarmup(config)}`;
  if (isTemplate8) return html;
  const reentry = buildTemplate7ReentryScript(template7GatewayOrigin2(config), `/${encodeURIComponent(params.slug)}`, config.tracking?.target_provider !== "multi_skin");
  return reentry ? reentry + guardTemplate7ReentryScripts(html) : html;
}
function renderClassicTemplate7Html(params, deviceIdScript) {
  const metadata = publicMetadata(params.config, params.slug);
  const brand = params.config.layout?.template === 9 ? getTemplate9Brand(params.config.tracking?.target_provider || "rey_de_ases", params.config.tracking?.skin_code) : null;
  const gatewayOrigin = template7GatewayOrigin2(params.config);
  const origins = [process.env.NEXT_PUBLIC_SUPABASE_URL, gatewayOrigin, ...params.config.tracking?.pixelId ? ["https://www.facebook.com", "https://connect.facebook.net"] : []];
  const connections = [...new Set(origins.flatMap((origin) => {
    try {
      return origin ? [new URL(origin).origin] : [];
    } catch {
      return [];
    }
  }))].map((origin) => `<link rel="preconnect" href="${escapeHtml3(origin)}"${origin === gatewayOrigin ? "" : " crossorigin"}>`).join("");
  return `<!doctype html><html lang="es"${brand ? template9CanvasAttribute(brand) : ""}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">${PUBLIC_LANDING_FAVICON_LINK}<meta name="theme-color" content="${brand?.deep ?? "#000000"}"><title>${escapeHtml3(metadata.title)}</title>${buildPublicMetadataTags(params.config, params.slug, params.canonicalUrl)}${connections}${experimentHead(params.config)}<script>${buildLandingEntryFunnelScript({ landingId: params.config.id || "", template: params.config.layout?.template || 7, engine: "classic", captureWhatsapp: params.config.template7Capture?.whatsapp })}</script></head><body>${renderClassicTemplate7InlineHtml(params, deviceIdScript, false)}</body></html>`;
}
function renderClassicPublicLandingHtml(params, deviceIdScript) {
  if (usesAtrioTemplate(Number(params.config.layout?.template))) return renderClassicTemplate7Html(params, deviceIdScript);
  return renderPublicLandingHtml({ ...params, engine: "classic", legalBasePath: `/${encodeURIComponent(params.slug)}` });
}
function renderClassicTemplate10InlineHtml(params) {
  return renderPublicLandingHtml({ ...params, engine: "classic", legalBasePath: `/${encodeURIComponent(params.slug)}` }, true);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  PUBLIC_LANDING_FAVICON_LINK,
  TEMPLATE9_LEGAL_PAGES,
  renderClassicPublicLandingHtml,
  renderClassicTemplate10InlineHtml,
  renderClassicTemplate7Html,
  renderClassicTemplate7InlineHtml,
  renderTemplate9LegalHtml
});
