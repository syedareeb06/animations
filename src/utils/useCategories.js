export const USE_CATEGORIES = [
  { key: 'Text Animations', label: 'Text Animations', desc: 'Kinetic typography, typewriters, sparkles, scrambles, and gradient headlines from every source.' },
  { key: 'Animations', label: 'Animations & Motion', desc: 'Reveal effects, trails, beams, 3D tilts, magnetic pulls, and cursor interactions.' },
  { key: 'Micro Interactions', label: 'Micro Interactions', desc: 'Tactile buttons, toggles, dials, badges, gauges, tooltips, and status pills.' },
  { key: 'UI Components', label: 'UI Components', desc: 'Cards, dialogs, drawers, accordions, tabs, avatars, alerts, toasts, and carousels.' },
  { key: 'Templates & Sections', label: 'Templates & Sections', desc: 'Full landing sections, heroes, pricing, bento grids, testimonials, auth, footers, and split panes.' },
  { key: 'Backgrounds', label: 'Backgrounds & Shaders', desc: 'Live animated WebGL shaders, aurora, beams, grids, dots, meteors, and particles.' },
  { key: 'Data & Charts', label: 'Data & Charts', desc: 'Bar charts, sparklines, KPI grids, progress rings, heatmaps, tickers, and sortable tables.' },
  { key: 'Navigation', label: 'Navigation', desc: 'Command palettes, docks, sidebars, breadcrumbs, mega-dropdowns, menus, and filter bars.' },
  { key: 'Forms & Inputs', label: 'Forms & Inputs', desc: 'Inputs, OTP codes, selects, dropzones, calendars, passwords, range sliders, and editors.' },
  { key: 'AI & Agents', label: 'AI & Agents', desc: 'Chat windows, model switchers, thinking traces, prompt composers, and citations.' },
  { key: 'E-Commerce', label: 'E-Commerce', desc: 'Product grids, shopping bags, lightboxes, reviews, shipping trackers, and store UI.' },
  { key: 'Sounds', label: 'UI Sounds', desc: 'All 200 synthesized Web Audio UI sound effects — click Play to hear.' },
  { key: 'Get Started', label: 'Get Started & Tools', desc: 'CLI installation (shadcn / jsrepo), MCP server, AI skill, and browser tools.' }
];

const TEMPLATE_GROUP_TO_USE = {
  'Live FX': 'Animations',
  'Mouse & Motion': 'Animations',
  'Data & Charts': 'Data & Charts',
  'Navigation': 'Navigation',
  'App & Forms': 'Forms & Inputs',
  'AI & Agents': 'AI & Agents',
  'E-Commerce': 'E-Commerce',
  'Marketing': 'Templates & Sections',
  'Sections': 'Templates & Sections',
  'Modern UI': 'UI Components'
};

const TEMPLATE_OVERRIDES = {
  TypewriterLoop: 'Text Animations',
  ScrambleHoverText: 'Text Animations',
  WordRotateHero: 'Text Animations',
  AuroraTextEffect: 'Text Animations',
  RetroGridBg: 'Backgrounds',
  GlobeDotCanvas: 'Backgrounds',
  ShimmerCtaButton: 'Micro Interactions',
  PulseStatusPills: 'Micro Interactions',
  MagneticButton: 'Micro Interactions',
  AnimatedBeamFlow: 'Animations'
};

export function categorizeTemplate(tpl) {
  return TEMPLATE_OVERRIDES[tpl.name] || TEMPLATE_GROUP_TO_USE[tpl.group] || 'Templates & Sections';
}

const OS_EXACT_OVERRIDES = {
  'magicui:aurora-text': 'Text Animations',
  'magicui:animated-shiny-text': 'Text Animations',
  'magicui:animated-gradient-text': 'Text Animations',
  'magicui:typing-animation': 'Text Animations',
  'magicui:word-rotate': 'Text Animations',
  'magicui:sparkles-text': 'Text Animations',
  'magicui:number-ticker': 'Data & Charts',
  'magicui:animated-circular-progress-bar': 'Data & Charts',
  'magicui:shiny-button': 'Micro Interactions',
  'magicui:shimmer-button': 'Micro Interactions',
  'magicui:pulsating-button': 'Micro Interactions',
  'magicui:border-beam': 'Animations',
  'magicui:marquee': 'Animations',
  'magicui:retro-grid': 'Backgrounds',
  'magicui:dot-pattern': 'Backgrounds',
  'magicui:grid-pattern': 'Backgrounds',
  'magicui:meteors': 'Backgrounds',
  'aceternity:3d-card': 'UI Components',
  'aceternity:spotlight': 'Backgrounds',
  'aceternity:flip-words': 'Text Animations',
  'aceternity:text-generate-effect': 'Text Animations',
  'aceternity:background-beams': 'Backgrounds',
  'aceternity:hover-border-gradient': 'Micro Interactions',
  'motion-primitives:text-effect': 'Text Animations',
  'motion-primitives:text-scramble': 'Text Animations',
  'motion-primitives:border-trail': 'Animations',
  'motion-primitives:spotlight': 'Animations',
  'motion-primitives:magnetic': 'Micro Interactions',
  'motion-primitives:glow-effect': 'Animations',
  'eldoraui:animated-badge': 'Micro Interactions',
  'eldoraui:fade-text': 'Text Animations',
  'eldoraui:wavy-text': 'Text Animations',
  'magicui:animated-grid-pattern': 'Backgrounds',
  'magicui:blur-fade': 'Animations',
  'magicui:comic-text': 'Text Animations',
  'magicui:flickering-grid': 'Backgrounds',
  'magicui:hexagon-pattern': 'Backgrounds',
  'magicui:hyper-text': 'Text Animations',
  'magicui:interactive-grid-pattern': 'Backgrounds',
  'magicui:interactive-hover-button': 'Micro Interactions',
  'magicui:light-rays': 'Backgrounds',
  'magicui:line-shadow-text': 'Text Animations',
  'magicui:magic-card': 'UI Components',
  'magicui:cool-mode': 'Micro Interactions',
  'aceternity:aurora-background': 'Backgrounds',
  'aceternity:background-beams-with-collision': 'Backgrounds',
  'aceternity:background-gradient': 'UI Components',
  'aceternity:background-lines': 'Backgrounds',
  'aceternity:background-ripple-effect': 'Backgrounds',
  'aceternity:colourful-text': 'Text Animations',
  'aceternity:comet-card': 'UI Components',
  'aceternity:card-stack': 'UI Components',
  'motion-primitives:spinning-text': 'Text Animations',
  'motion-primitives:text-loop': 'Text Animations',
  'motion-primitives:text-roll': 'Text Animations',
  'motion-primitives:text-shimmer': 'Text Animations',
  'motion-primitives:text-shimmer-wave': 'Text Animations',
  'motion-primitives:tilt': 'Animations',
  'motion-primitives:animated-number': 'Data & Charts',
  'motion-primitives:disclosure': 'UI Components',
  'eldoraui:animated-shiny-button': 'Micro Interactions',
  'eldoraui:blur-in-text': 'Text Animations',
  'eldoraui:card-flip-hover': 'UI Components',
  'eldoraui:hacker-background': 'Backgrounds',
  'eldoraui:holographic-card': 'UI Components',
  'eldoraui:letter-pull-up-text': 'Text Animations',
  'eldoraui:orbiting-circle': 'Animations',
  'magicui:animated-list': 'UI Components',
  'magicui:avatar-circles': 'UI Components',
  'magicui:dia-text-reveal': 'Text Animations',
  'magicui:glyph-matrix': 'Backgrounds',
  'magicui:kinetic-text': 'Text Animations',
  'magicui:morphing-text': 'Text Animations',
  'magicui:neon-gradient-card': 'UI Components',
  'magicui:noise-texture': 'Backgrounds',
  'magicui:orbiting-circles': 'Animations',
  'magicui:particles': 'Backgrounds',
  'magicui:pixel-image': 'Animations',
  'magicui:android': 'UI Components',
  'aceternity:3d-pin': 'Animations',
  'aceternity:animated-tooltip': 'Micro Interactions',
  'aceternity:background-boxes': 'Backgrounds',
  'aceternity:background-gradient-animation': 'Backgrounds',
  'aceternity:card-hover-effect': 'UI Components',
  'aceternity:dotted-glow-background': 'Backgrounds',
  'aceternity:encrypted-text': 'Text Animations',
  'motion-primitives:animated-background': 'Navigation',
  'motion-primitives:progressive-blur': 'Animations',
  'motion-primitives:text-morph': 'Text Animations',
  'motion-primitives:transition-panel': 'UI Components',
  'motion-primitives:scroll-progress': 'Data & Charts',
  'eldoraui:dock-text': 'Text Animations',
  'eldoraui:font-weight-text': 'Text Animations',
  'eldoraui:gradual-spacing-text': 'Text Animations',
  'eldoraui:live-button': 'Micro Interactions',
  'eldoraui:multi-direction-slide-text': 'Text Animations',
  'eldoraui:ripple-bg': 'Backgrounds',
  'eldoraui:scale-letter-text': 'Text Animations',
  'cult-ui:cosmic-button': 'Micro Interactions',
  'cult-ui:bg-animated-fractal-dot-grid': 'Backgrounds',
  'cult-ui:canvas-fractal-grid': 'Backgrounds',
  'cult-ui:distorted-glass': 'UI Components',
  'magicui:ripple-button': 'Micro Interactions',
  'magicui:ripple': 'Backgrounds',
  'magicui:shine-border': 'Animations',
  'magicui:spinning-text': 'Text Animations',
  'magicui:striped-pattern': 'Backgrounds',
  'magicui:terminal': 'UI Components',
  'magicui:text-3d-flip': 'Text Animations',
  'magicui:text-animate': 'Text Animations',
  'magicui:warp-background': 'Backgrounds',
  'magicui:floating-3d-particles': 'Backgrounds',
  'magicui:lens': 'Animations',
  'magicui:safari': 'UI Components',
  'magicui:iphone': 'UI Components',
  'magicui:dither': 'Backgrounds',
  'aceternity:evervault-card': 'UI Components',
  'aceternity:glare-card': 'UI Components',
  'aceternity:glowing-stars': 'UI Components',
  'aceternity:hero-highlight': 'Templates & Sections',
  'aceternity:image-generation-loader': 'AI & Agents',
  'aceternity:infinite-moving-cards': 'Templates & Sections',
  'aceternity:lamp': 'Backgrounds',
  'aceternity:bento-grid': 'Templates & Sections',
  'aceternity:focus-cards': 'UI Components',
  'eldoraui:word-pull-up-text': 'Text Animations',
  'eldoraui:seperate-away-text': 'Text Animations',
  'eldoraui:clerk-otp': 'Forms & Inputs',
  'eldoraui:pricing': 'Templates & Sections',
  'kokonutui:ai-loading': 'AI & Agents',
  'kokonutui:ai-context-meter': 'AI & Agents',
  'kokonutui:ai-chat': 'AI & Agents',
  'kokonutui:action-search-bar': 'Navigation',
  'cult-ui:bg-animated-gradient': 'Backgrounds',
  'cult-ui:circuit-board': 'Backgrounds',
  'cult-ui:code-block': 'UI Components',
  'cult-ui:edge-blur': 'Animations',
  'magicui:backlight': 'Animations',
  'magicui:progressive-blur': 'Animations',
  'magicui:scroll-progress': 'Data & Charts',
  'magicui:scroll-based-velocity': 'Text Animations',
  'magicui:animated-beam': 'Animations',
  'aceternity:3d-marquee': 'Animations',
  'aceternity:canvas-text': 'Text Animations',
  'aceternity:cloud-shader': 'Backgrounds',
  'aceternity:direction-aware-hover': 'Animations',
  'aceternity:gooey-input': 'Forms & Inputs',
  'aceternity:layout-text-flip': 'Text Animations',
  'aceternity:liquid-glass': 'UI Components',
  'aceternity:loader': 'Micro Interactions',
  'aceternity:magnetic-button': 'Micro Interactions',
  'aceternity:moving-border': 'Micro Interactions',
  'eldoraui:cta': 'Templates & Sections',
  'eldoraui:ipad': 'UI Components',
  'eldoraui:iphone-17-pro': 'UI Components',
  'eldoraui:macbook-pro': 'UI Components',
  'eldoraui:safari-browser': 'UI Components',
  'eldoraui:svg-ripple-effect': 'Backgrounds',
  'kokonutui:ai-model-selector': 'AI & Agents',
  'kokonutui:ai-reasoning': 'AI & Agents',
  'kokonutui:ai-sources': 'AI & Agents',
  'kokonutui:ai-suggestions': 'AI & Agents',
  'kokonutui:ai-terminal': 'AI & Agents',
  'kokonutui:ai-citations': 'AI & Agents',
  'kokonutui:ai-memory': 'AI & Agents',
  'kokonutui:account-card': 'UI Components',
  'cult-ui:apple-watch-ultra': 'UI Components',
  'cult-ui:bg-image-texture': 'Backgrounds',
  'cult-ui:dock': 'Navigation',
  'cult-ui:grid-beam': 'Backgrounds',
  'cult-ui:minimal-card': 'UI Components',
  'cult-ui:neumorph-button': 'Micro Interactions',
  'aceternity:chromatic-image': 'Animations',
  'aceternity:noise-background': 'Backgrounds',
  'aceternity:raindrop-shader': 'Backgrounds',
  'aceternity:pointer-highlight': 'Text Animations',
  'aceternity:placeholders-and-vanish-input': 'Forms & Inputs',
  'aceternity:multi-step-loader': 'Micro Interactions',
  'aceternity:dither-shader': 'Backgrounds',
  'aceternity:meteors': 'Backgrounds',
  'aceternity:notch': 'UI Components',
  'eldoraui:animated-list': 'UI Components',
  'eldoraui:logo-cloud-02': 'Templates & Sections',
  'eldoraui:testimonal-03': 'Templates & Sections',
  'kokonutui:activity-terrain': 'Data & Charts',
  'kokonutui:ai-agent-lanes': 'AI & Agents',
  'kokonutui:ai-attachment': 'AI & Agents',
  'kokonutui:ai-autocomplete': 'AI & Agents',
  'kokonutui:ai-branches': 'AI & Agents',
  'kokonutui:ai-checkout': 'E-Commerce',
  'kokonutui:ai-checkpoint': 'AI & Agents',
  'kokonutui:ai-code-run': 'AI & Agents',
  'kokonutui:ai-diff-review': 'AI & Agents',
  'kokonutui:ai-file-tree': 'AI & Agents',
  'kokonutui:ai-handoff': 'AI & Agents',
  'kokonutui:ai-plan': 'AI & Agents',
  'kokonutui:ai-text-loading': 'AI & Agents',
  'kokonutui:ai-tool-calls': 'AI & Agents',
  'kokonutui:ai-voice': 'AI & Agents',
  'cult-ui:analytics-chart': 'Data & Charts',
  'cult-ui:apple-iphone-17-pro': 'UI Components',
  'cult-ui:collab-avatar': 'UI Components',
  'cult-ui:dynamic-island': 'UI Components',
  'cult-ui:neumorph-eyebrow': 'Micro Interactions',
  'cult-ui:rolling-number': 'Data & Charts',
  'cult-ui:shift-card': 'UI Components',
  'cult-ui:squiggle-arrow': 'Animations'
};

export function categorizeOpenSource(item) {
  const exact = OS_EXACT_OVERRIDES[`${item.sourceId}:${item.name}`];
  if (exact) return exact;

  const s = `${item.name} ${item.title || ''} ${item.description || ''}`.toLowerCase();

  if (/\b(ai|llm|agent|chat|chatbot|prompt|gpt|reasoning|thinking|model-switch|transcript|citation|assistant|voice-input|message)\b/.test(s)) {
    return 'AI & Agents';
  }
  if (/\b(cart|checkout|product|shop|store|order|shipping|wishlist|ecommerce|invoice|receipt|payment|billing|price|pricing-)\b/.test(s)) {
    return 'E-Commerce';
  }
  if (/\b(hero|footer|bento|pricing|testimonial|faq|landing|feature|cta|team|blog|portfolio|auth|login|signup|sign-in|sign-up|register|contact|waitlist|logo-cloud|section|page|layout|dashboard|shell|block|template|stats-section|newsletter|changelog|comparison|roadmap)\b/.test(s)) {
    return 'Templates & Sections';
  }
  if (/\b(background|bg-|aurora|shader|beam|beams|particles|stars|meteor|meteors|noise|warp|dots|dot-pattern|grid-pattern|retro-grid|ripple|wave|waves|snow|rain|firework|spotlight|prism|plasma|vortex|nebula|cloud|matrix|mesh|gradient-bg|glitter|lamp|globe)\b/.test(s)) {
    return 'Backgrounds';
  }
  if (/\b(text|typewriter|typing|scramble|shimmer-text|morph|blur-in|flip-word|word-rotate|headline|letter|character|font|caption|marquee-text|glitch|fuzzy|gradient-text|aurora-text|sparkle|wavy|kinetic|fade-text|highlight)\b/.test(s)) {
    return 'Text Animations';
  }
  if (/\b(chart|graph|spark|sparkline|metric|metrics|kpi|gauge|ring|progress|stat|stats|uptime|analytics|bar-chart|area-chart|line-chart|pie|radar|donut|heatmap|table|data-table|datatable|ticker|counter|number|kanban|calendar-heatmap|timeline)\b/.test(s)) {
    return 'Data & Charts';
  }
  if (/\b(nav|navbar|dock|menu|sidebar|breadcrumb|toolbar|header|command|palette|dropdown|tabs|tab|pagination|stepper|step|link|topbar|megamenu|mega-menu|filter-bar|switcher)\b/.test(s)) {
    return 'Navigation';
  }
  if (/\b(input|form|select|multiselect|picker|calendar|date|time|otp|pin|upload|dropzone|file|textarea|search|chip|tag|signature|combobox|autocomplete|checkbox|radio|password|email|phone|credit-card|field|editor|rich-text)\b/.test(s)) {
    return 'Forms & Inputs';
  }
  if (/\b(button|btn|toggle|switch|slider|dial|knob|pill|badge|tooltip|hold|fuse|fling|magnetic|rating|like|heart|copy-button|share-button|floating-action)\b/.test(s)) {
    return 'Micro Interactions';
  }
  if (/\b(motion|cursor|pointer|mouse|trail|lens|magnif|hover|tilt|parallax|reveal|scroll|marquee|carousel|orbit|beam|border-beam|border-trail|glow|glare|blur|fade|bounce|flip|morph|transition|animate|animated|ripple|confetti|explosion|physics)\b/.test(s)) {
    return 'Animations';
  }
  return 'UI Components';
}
