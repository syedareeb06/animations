import sample1 from '../assets/sample-1.jpg';
import sample2 from '../assets/sample-2.webp';
import sample3 from '../assets/sample-3.jpeg';
import sample4 from '../assets/sample-4.jpeg';
import sample5 from '../assets/sample-5.jpeg';
import sample6 from '../assets/sample-6.jpeg';
import torusKnotUrl from '../assets/torus-knot.obj?url';
import { ScrollStackItem } from '../components/reactbits/ScrollStack.jsx';

export const SAMPLE_IMAGES = [sample1, sample2, sample3, sample4, sample5, sample6];

// Crisp local SVG logo data URI for NeonLogo, ElectricLogo, MetallicPaint, etc.
const SVG_LOGO_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
      <rect width="240" height="240" rx="48" fill="#050912"/>
      <path d="M120 34L194 77v86l-74 43-74-43V77z" fill="none" stroke="#38bdf8" stroke-width="14" stroke-linejoin="round"/>
      <circle cx="120" cy="120" r="28" fill="#38bdf8"/>
    </svg>`
  );

const GALLERY_ITEMS = [
  { image: sample1, src: sample1, img: sample1, alt: 'Planted Aquarium', title: 'Aqua Reef', subtitle: 'Ecosystem', label: 'Aqua Reef', link: '#reef', text: 'Aqua Reef', description: 'Lush freshwater scape' },
  { image: sample2, src: sample2, img: sample2, alt: 'Cobra Guppies', title: 'Cobra Guppy', subtitle: 'Tropical', label: 'Guppies', link: '#guppy', text: 'Cobra Guppy', description: 'Vibrant live-bearers' },
  { image: sample3, src: sample3, img: sample3, alt: 'Betta Splendens', title: 'Betta Fish', subtitle: 'Showpiece', label: 'Betta', link: '#betta', text: 'Betta Fish', description: 'Flowing jewel fins' },
  { image: sample4, src: sample4, img: sample4, alt: 'Discus', title: 'Royal Discus', subtitle: 'Freshwater', label: 'Discus', link: '#discus', text: 'Royal Discus', description: 'Iconic patterned king' },
  { image: sample5, src: sample5, img: sample5, alt: 'Clownfish', title: 'Clownfish', subtitle: 'Marine', label: 'Clownfish', link: '#clown', text: 'Clownfish', description: 'Classic reef favorite' },
  { image: sample6, src: sample6, img: sample6, alt: 'Angelfish', title: 'Angelfish', subtitle: 'Graceful', label: 'Angelfish', link: '#angel', text: 'Angelfish', description: 'Tall silver fins' }
];

const LOGO_ITEMS = [
  { node: <span className="demo-logo-chip">⚡ VITE</span>, title: 'Vite', href: '#' },
  { node: <span className="demo-logo-chip">⚛ REACT</span>, title: 'React', href: '#' },
  { node: <span className="demo-logo-chip">◈ OGL</span>, title: 'OGL', href: '#' },
  { node: <span className="demo-logo-chip">✦ GSAP</span>, title: 'GSAP', href: '#' },
  { node: <span className="demo-logo-chip">▲ MOTION</span>, title: 'Motion', href: '#' }
];

const NAV_ITEMS = [
  { label: 'Home', href: '#', ariaLabel: 'Home' },
  { label: 'Work', href: '#', ariaLabel: 'Work' },
  { label: 'Gallery', href: '#', ariaLabel: 'Gallery' },
  { label: 'About', href: '#', ariaLabel: 'About' }
];

const MENU_ITEMS = [
  { label: 'Showcase', link: '#', text: 'Showcase', image: sample1 },
  { label: 'Components', link: '#', text: 'Components', image: sample2 },
  { label: 'Animations', link: '#', text: 'Animations', image: sample3 },
  { label: 'Backgrounds', link: '#', text: 'Backgrounds', image: sample4 }
];

const SAMPLE_LIST = [
  'Crystal Aquarium Setup',
  'Neon Tetra School',
  'Planted Driftwood Tank',
  'LED Reef Spectrum',
  'Biological Filter Cycle',
  'Live Arrival Packing'
];

const DOCK_ITEMS = [
  { icon: <span>⌂</span>, label: 'Home', onClick: () => {} },
  { icon: <span>★</span>, label: 'Saved', onClick: () => {} },
  { icon: <span>◈</span>, label: 'Explore', onClick: () => {} },
  { icon: <span>⚙</span>, label: 'Settings', onClick: () => {} }
];

const BRANCHED_ITEMS = [
  {
    label: 'Explore',
    children: [
      { value: 'text', label: 'Text FX' },
      { value: 'bg', label: 'Backgrounds' },
      { value: 'micro', label: 'Micro UI' }
    ]
  },
  {
    label: 'Library',
    children: [
      { value: 'saved', label: 'Saved Picks' },
      { value: 'sounds', label: 'UI Sounds' }
    ]
  }
];

const SAMPLE_RIBBON = [14, 22, 18, 32, 29, 44, 38, 52, 48, 63, 58, 72].map((value, i) => ({
  label: `${String(i + 8).padStart(2, '0')}:00`,
  value
}));

const SAMPLE_AGENTS = [
  { id: 'design', name: 'Design', task: 'Layout', color: '#38bdf8' },
  { id: 'motion', name: 'Motion', task: 'Physics', color: '#818cf8' },
  { id: 'build', name: 'Build', task: 'Deploy', color: '#34d399' }
];

const SAMPLE_MENTIONS = [
  { id: 'alex', name: 'Alex Rivera', type: 'person', color: '#38bdf8' },
  { id: 'agent', name: 'UI Assistant', type: 'agent' },
  { id: 'spec', name: 'Design System', type: 'document', color: '#34d399' }
];

function wrapBox(label, sub = 'Move cursor or interact') {
  return (
    <div className="demo-wrap-box">
      <strong>{label}</strong>
      <span>{sub}</span>
    </div>
  );
}

export function getPreviewProps(name, full = false) {
  const n = name.toLowerCase();

  switch (name) {
    // Fixed specifically reported broken ones!
    case 'PaperCrumple':
      return {
        src: sample3,
        alt: 'Betta fish poster',
        width: full ? 280 : 155,
        height: full ? 340 : 185,
        sceneHeight: full ? 420 : 225,
        crumpleAmount: 0.85,
        releaseBehavior: 'restore'
      };
    case 'GridDistortion':
      return {
        imageSrc: sample1,
        grid: 14,
        radius: 0.18,
        strength: 0.16,
        relaxation: 0.94,
        mode: 'hover',
        idle: 0.35
      };
    case 'PatternWaves':
      return {
        preset: 'ocean',
        color: '#38bdf8',
        backgroundColor: '#050912',
        speed: 0.6,
        opacity: 1
      };
    case 'ShapeWaves':
      return {
        text: 'WAVE',
        color: '#38bdf8',
        hoverColor: '#a5f3fc',
        backgroundColor: '#050912'
      };
    case 'AeroShards':
      return {
        shardColor: '#38bdf8',
        accentColor: '#818cf8',
        backgroundColor: '#050912'
      };

    // Text Animations
    case 'BlurText':
      return { text: 'Smooth Blur Motion', animateBy: 'words', delay: 80, className: 'demo-heading' };
    case 'SplitText':
      return { text: 'Kinetic Headline', className: 'demo-heading', splitType: 'chars', delay: 40 };
    case 'ShinyText':
      return { text: 'Shimmering Accent Text', speed: 2.6, color: '#94a3b8', shineColor: '#ffffff', className: 'demo-heading-sm' };
    case 'GradientText':
      return { children: 'Ocean Gradient', colors: ['#38bdf8', '#818cf8', '#34d399', '#38bdf8'], animationSpeed: 5, className: 'demo-heading' };
    case 'FoldText':
      return { text: 'Folds Open', trigger: 'mount', className: 'demo-heading' };
    case 'MaskedHeading':
      return { text: 'MASKED', src: sample1, tag: 'h2' };
    case 'GlitchText':
      return { children: 'GLITCH FX', speed: 1, enableShadows: true, className: 'demo-heading' };
    case 'FuzzyText':
      return { children: 'FUZZY', fontSize: '2.4rem', color: '#e2e8f0', baseIntensity: 0.14 };
    case 'DecryptedText':
      return { text: 'DECRYPTED', animateOn: 'view', sequential: true, speed: 60, className: 'demo-heading' };
    case 'ScrambledText':
      return { children: 'Hover to scramble these letters smoothly', className: 'demo-body' };
    case 'Shuffle':
      return { text: 'SHUFFLE UI', className: 'demo-heading' };
    case 'TextType':
      return { text: ['Design fast.', 'Animate smoothly.', 'Ship boldly.'], typingSpeed: 70, className: 'demo-heading-sm' };
    case 'TrueFocus':
      return { sentence: 'Focus On Craft', blurAmount: 4, borderColor: '#38bdf8', animationDuration: 0.6 };
    case 'RotatingText':
      return { texts: ['Creative', 'Smooth', 'Interactive', 'Modern'], mainClassName: 'demo-pill-rotate', rotationInterval: 1800 };
    case 'CircularText':
      return { text: 'REACT*BITS*LIVE*DEMO*', spinDuration: 16, onHover: 'speedUp' };
    case 'ScrollVelocity':
      return { texts: ['REACT BITS', 'LIVE PREVIEW'], velocity: 45, className: 'demo-heading-sm' };
    case 'ScrollFloat':
      return { children: 'Float Reveal', textClassName: 'demo-heading' };
    case 'ScrollReveal':
      return { children: 'Scroll reveal headline moves smoothly into sharp focus.' };
    case 'CurvedLoop':
      return { marqueeText: 'REACT BITS ✦ INTERACTIVE ✦ ', speed: 2, curveAmount: 140 };
    case 'FallingText':
      return { text: 'Hover or click these words to fall with physics', trigger: 'auto', fontSize: '1.1rem' };
    case 'VariableProximity':
      return { label: 'Move cursor close to me', className: 'demo-heading-sm' };
    case 'CountUp':
      return { to: 442, from: 0, duration: 2, className: 'demo-big-num' };
    case 'Counter':
      return { value: 442, fontSize: 42, places: [100, 10, 1] };
    case 'SplitFlapText':
      return { text: 'LIVE DEMO' };
    case 'TextLoop':
      return { items: ['Design', 'Animate', 'Ship'] };
    case 'TextCursor':
      return { text: '✦', spacing: 60 };
    case 'ASCIIText':
      return { text: 'BITS', enableWaves: true, asciiFontSize: 6 };
    case 'TextPressure':
      return { text: 'PRESSURE', textColor: '#f8fafc', flex: true };
    case 'ParticleText':
    case 'WarpText':
    case 'TechText':
    case 'StrokeText':
    case 'DepthText':
    case 'EchoText':
      return { text: 'REACT BITS', children: 'REACT BITS', color: '#38bdf8' };

    // Media / Galleries / Carousels / Images
    case 'CircularCarousel':
      return { items: GALLERY_ITEMS, cardWidth: full ? 190 : 120, aspectRatio: 1, autoplay: 'drift', fadeColor: '#050912', captions: full };
    case 'FlexCarousel':
      return { items: GALLERY_ITEMS, cardHeight: full ? 0.62 : 0.72, gap: 12, intro: 'none', captions: full };
    case 'AccordionGallery':
      return { items: GALLERY_ITEMS.slice(0, 5), height: full ? 340 : 210, gap: 6, radius: 10 };
    case 'DepthCarousel':
      return { items: GALLERY_ITEMS.slice(0, 5), cardWidth: full ? 200 : 120, cardHeight: full ? 260 : 160, spread: 50, depth: 120, tint: '#050912' };
    case 'DriftWall':
      return { items: GALLERY_ITEMS.concat(GALLERY_ITEMS), columns: 3, tileWidth: full ? 150 : 110, tileHeight: full ? 100 : 74, gap: 10 };
    case 'DomeGallery':
      return { images: GALLERY_ITEMS.map(g => ({ src: g.image, alt: g.title })) };
    case 'CircularGallery':
      return { items: GALLERY_ITEMS.map(g => ({ image: g.image, text: g.title })), bend: 2, textColor: '#e2e8f0' };
    case 'InfiniteMenu':
      return { items: GALLERY_ITEMS.map(g => ({ image: g.image, link: '#', title: g.title, description: g.subtitle })) };
    case 'InfiniteSpiral':
      return {
        items: GALLERY_ITEMS.map((g, i) => ({
          id: i + 1,
          src: g.image,
          image: g.image,
          alt: g.title,
          label: g.title
        })),
        cardWidth: full ? 115 : 78,
        cardHeight: full ? 115 : 78,
        radius: full ? 155 : 105,
        verticalSpacing: full ? 56 : 42
      };
    case 'ScrollStack':
      return {
        useWindowScroll: false,
        itemDistance: 40,
        itemStackDistance: 18,
        stackPosition: '15%',
        children: GALLERY_ITEMS.slice(0, 3).map((g, i) => (
          <ScrollStackItem
            key={g.title}
            style={{
              background: i === 0 ? '#0c2d48' : i === 1 ? '#143d59' : '#1b3a4b',
              border: '1px solid rgba(56,189,248,0.35)',
              borderRadius: 16,
              padding: 16,
              color: '#f8fafc',
              display: 'flex',
              alignItems: 'center',
              gap: 14
            }}
          >
            <img src={g.image} alt={g.title} style={{ width: 64, height: 64, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
            <div>
              <strong style={{ display: 'block', fontSize: '1rem' }}>{g.title}</strong>
              <span style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>{g.description}</span>
            </div>
          </ScrollStackItem>
        ))
      };
    case 'MorphSlider':
      return { items: GALLERY_ITEMS.slice(0, 4).map(g => ({ image: g.image, title: g.title, subtitle: g.subtitle })) };
    case 'FlyingPosters':
      return { items: SAMPLE_IMAGES, planeWidth: full ? 220 : 150, planeHeight: full ? 240 : 170 };
    case 'BounceCards':
      return { images: SAMPLE_IMAGES.slice(0, 5), containerWidth: full ? 420 : 300, containerHeight: full ? 240 : 190 };
    case 'Stack':
      return { cardsData: GALLERY_ITEMS.slice(0, 4).map((g, i) => ({ id: i + 1, img: g.image })), cardDimensions: { width: full ? 240 : 165, height: full ? 240 : 175 } };
    case 'OrbitImages':
      return { images: SAMPLE_IMAGES, baseWidth: full ? 520 : 340, radiusX: full ? 200 : 125, radiusY: full ? 100 : 60, itemSize: full ? 56 : 42, duration: 20 };
    case 'ImageTrail':
      return { items: SAMPLE_IMAGES, variant: 1 };
    case 'Carousel':
      return { baseWidth: full ? 340 : 250, autoplay: true, loop: true };
    case 'ChromaGrid':
      return {
        items: GALLERY_ITEMS.slice(0, 3).map(g => ({
          image: g.image,
          title: g.title,
          subtitle: g.subtitle,
          handle: '@reactbits',
          borderColor: '#38bdf8',
          gradient: 'linear-gradient(145deg, #0ea5e9, #050912)'
        }))
      };
    case 'Masonry':
      return { items: GALLERY_ITEMS.map((g, i) => ({ id: String(i + 1), img: g.image, url: '#', height: 110 + (i % 3) * 30 })) };
    case 'CardSwap':
      return {
        width: full ? 280 : 200,
        height: full ? 190 : 140,
        children: GALLERY_ITEMS.slice(0, 3).map(g => (
          <div key={g.title} className="demo-swap-card">
            <img src={g.image} alt={g.title} />
            <span>{g.title}</span>
          </div>
        ))
      };
    case 'DecayCard':
      return { image: sample1, width: full ? 280 : 210, height: full ? 310 : 240, children: <span style={{ color: '#fff', fontWeight: 700 }}>DECAY</span> };
    case 'RippleDistortion':
    case 'HalftoneReveal':
    case 'DitherVeil':
    case 'ScrollExpand':
    case 'FocusLens':
      return { src: sample1, image: sample1, imageSrc: sample1, alt: 'Aquatic scene', title: 'LIVE FOCUS', children: 'AQUA' };
    case 'ElasticMesh':
      return { text: 'Squish', src: '', color: '#38bdf8' };
    case 'ShapeBlur':
      return { shape: 'rect', src: sample1, color: '#38bdf8', blur: 16, size: 0.78 };
    case 'PixelSwap':
    case 'PixelTransition':
      return {
        firstContent: <img src={sample1} alt="Before" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
        secondContent: <img src={sample3} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
        gridSize: 8,
        pixelSize: 36,
        pixelColor: '#38bdf8'
      };
    case 'TiltedCard':
      return {
        imageSrc: sample3,
        altText: 'Betta Fish',
        captionText: 'Betta Fish',
        containerHeight: full ? '280px' : '185px',
        containerWidth: full ? '300px' : '215px',
        imageHeight: full ? '280px' : '185px',
        imageWidth: full ? '300px' : '215px'
      };
    case 'HoloCard':
      return { image: sample4, backImage: sample3, alt: 'Royal Discus Holo Card', width: full ? 260 : 170, radius: 14 };
    case 'Antigravity':
      return {
        count: 650,
        colors: ['#38bdf8', '#818cf8', '#34d399'],
        autoAnimate: true,
        intro: false,
        particleSize: 1.8,
        ambient: 0.3,
        waveSpeed: 0.7,
        fieldStrength: 10,
        opacity: 1
      };
    case 'ModelViewer':
      return {
        url: torusKnotUrl,
        width: full ? 460 : 320,
        height: full ? 360 : 225,
        autoRotate: true,
        autoRotateSpeed: 0.9,
        environment: 'studio',
        exposure: 1.25,
        shadow: true,
        fit: 0.82
      };
    case 'ReflectiveCard':
      return {
        name: 'Alex Rivera',
        role: 'Creative Dev',
        badge: 'Verified',
        status: 'Online',
        idLabel: 'ID',
        idValue: 'RB-2026',
        theme: 'light',
        tint: '#7dd3fc',
        shine: 2.2,
        glare: 0.9,
        metalness: 0.9,
        roughness: 0.24,
        intro: false,
        width: full ? 260 : 210,
        height: full ? 350 : 285,
        radius: 18
      };
    case 'ProfileCard':
      return { name: 'Alex Rivera', title: 'UI Engineer', handle: 'reactbits', status: 'Online', avatarUrl: sample3, showUserInfo: true };
    case 'FlipCard':
      return {
        front: <div className="demo-wrap-box"><strong>Front Side</strong><span>Hover or click to flip</span></div>,
        back: <div className="demo-wrap-box accent"><strong>Back Side</strong><span>Smooth 3D reveal</span></div>
      };
    case 'NeonLogo':
    case 'ElectricLogo':
      return { src: SVG_LOGO_URI, text: 'RB', color: '#38bdf8', glowColor: '#38bdf8' };
    case 'NeonText':
      return {
        text: 'Neon',
        colors: '#b14dff',
        scale: full ? 0.78 : 0.7,
        thickness: 0.055,
        brightness: 1.15,
        glow: 1.1,
        plasma: 0.35,
        flicker: 0.25,
        intro: false,
        on: true,
        interactive: true,
        clickable: true
      };
    case 'MetallicPaint':
      return { imageSrc: SVG_LOGO_URI };
    case 'StickerPeel':
      return { imageSrc: sample3, width: full ? 180 : 120, rotate: -10 };
    case 'PixelTrail':
      return { imageSrc: sample1, gridSize: 28, trailSize: 0.14, color: '#38bdf8' };

    // Navigation / Lists / Micro
    case 'LogoLoop':
      return { logos: LOGO_ITEMS, speed: 60, gap: 28, logoHeight: 28 };
    case 'PillNav':
      return { logo: sample3, items: NAV_ITEMS };
    case 'GooeyNav':
    case 'StaggeredMenu':
      return { items: NAV_ITEMS };
    case 'BubbleMenu':
      return {
        logo: <strong style={{ color: '#050912', fontSize: 14 }}>RB</strong>,
        useFixedPosition: false,
        items: [
          { label: 'home', href: '#home', ariaLabel: 'Home', rotation: -6, hoverStyles: { bgColor: '#0ea5e9', textColor: '#ffffff' } },
          { label: 'work', href: '#work', ariaLabel: 'Work', rotation: 6, hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' } },
          { label: 'gallery', href: '#gallery', ariaLabel: 'Gallery', rotation: -5, hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' } },
          { label: 'contact', href: '#contact', ariaLabel: 'Contact', rotation: 5, hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' } }
        ]
      };
    case 'WarmTooltip':
      return {
        content: 'Smooth spring-physics tooltip!',
        shortcut: '⌘K',
        side: 'top',
        children: <button type="button" className="btn-primary">Hover for Tooltip</button>
      };
    case 'FlowingMenu':
      return { items: MENU_ITEMS };
    case 'CardNav':
      return { logo: sample3, items: [{ label: 'Design', bgColor: '#0f172a', textColor: '#fff', links: [{ label: 'Text' }, { label: 'Cards' }] }] };
    case 'LineSidebar':
      return { items: ['Overview', 'Text FX', 'Backgrounds', 'Micro UI', 'Sounds'], accentColor: '#38bdf8', fontSize: 0.95, itemGap: 10 };
    case 'OptionWheel':
      return { items: ['Goldfish', 'Betta', 'Guppy', 'Discus', 'Angelfish', 'Tetra'], fontSize: 1.35, activeColor: '#38bdf8' };
    case 'Dock':
      return { items: DOCK_ITEMS, panelHeight: 54, baseItemSize: 40, magnification: 56 };
    case 'AnimatedList':
      return { items: SAMPLE_LIST, displayScrollbar: false };
    case 'LiquidDrag':
      return {
        items: [
          { title: 'Betta', image: sample3, background: '#0c3550', color: '#e0f2fe', imageScale: 1.08 },
          { title: 'Discus', image: sample4, background: '#1b3b36', color: '#dcfce7', imageScale: 1.08 },
          { title: 'Clownfish', image: sample5, background: '#3b2416', color: '#ffedd5', imageScale: 1.08 },
          { title: 'Angelfish', image: sample6, background: '#1f2937', color: '#f1f5f9', imageScale: 1.08 }
        ]
      };
    case 'JellyRadio':
      return { items: ['Fresh', 'Tropical', 'Marine'], defaultValue: 'Fresh' };
    case 'ContextMeter':
      return { items: [{ label: 'HTML', value: 25, color: '#38bdf8' }, { label: 'CSS', value: 35, color: '#818cf8' }, { label: 'JS', value: 40, color: '#34d399' }] };
    case 'Shredder':
      return { items: ['Draft Invoice #102', 'Old Quote #089'] };
    case 'Folder':
      return { color: '#38bdf8', size: 0.85 };
    case 'FolderFloat':
      return { items: ['Fast setup', 'Clean code', 'Zero bloat'], label: 'Tips', trigger: 'click', folderColor: '#0284c7', frontColor: '#38bdf8' };
    case 'BranchedMenu':
      return { items: BRANCHED_ITEMS, defaultOpen: 0, width: 200, rowHeight: 30, fontSize: 12 };
    case 'GlideSelect':
      return { options: ['Freshwater', 'Tropical', 'Saltwater'], defaultValue: 'Freshwater', accentColor: '#38bdf8', surfaceColor: '#0f172a' };
    case 'ActivityRibbon':
      return { data: SAMPLE_RIBBON, label: 'Visits', unit: 'views', color: '#38bdf8', width: full ? 380 : 270, height: full ? 110 : 85 };
    case 'AgentRelay':
      return { agents: SAMPLE_AGENTS, width: full ? 360 : 270 };
    case 'MentionDeck':
      return { items: SAMPLE_MENTIONS, placeholder: 'Type @ to mention...', background: '#0f172a', color: '#f1f5f9', accent: '#38bdf8', width: full ? 340 : 260 };
    case 'TearTicket':
      return {
        width: full ? 400 : 280,
        height: full ? 190 : 130,
        stubSize: full ? 120 : 88,
        image: sample1,
        children: <div style={{ color: '#fff', fontSize: full ? 15 : 12 }}><strong>VIP PASS</strong><p style={{ margin: '4px 0 0' }}>Pull to tear</p></div>,
        stub: <div style={{ color: '#111', fontWeight: 700, fontSize: 12, textAlign: 'center' }}>TEAR</div>
      };
    case 'CodeSlots':
      return { length: 4, defaultValue: '42', slotColor: '#0f172a', inkColor: '#f1f5f9', accentColor: '#38bdf8' };
    case 'CometDial':
      return { defaultValue: 68, unit: '%', label: 'Power', size: full ? 220 : 155, accent: '#38bdf8' };
    case 'SloshGauge':
      return { defaultValue: 65, interactive: true, width: full ? 110 : 84, height: full ? 210 : 155, liquidColor: '#0ea5e9' };
    case 'WakeSlider':
      return { defaultValue: 55, bars: 20, height: 42, fillColor: '#38bdf8', trackColor: '#1e293b' };
    case 'RubberSegment':
      return { items: ['All', 'Text', 'Motion'], defaultValue: 'All', trackColor: '#0f172a', thumbColor: '#0ea5e9', textColor: '#94a3b8', activeTextColor: '#fff', size: 'sm' };
    case 'PulseHeart':
      return { defaultLiked: true, count: 42, pillColor: '#0f172a', textColor: '#f1f5f9' };
    case 'PeekRating':
      return { defaultValue: 4, count: 5, size: 24, activeColor: '#fbbf24' };
    case 'PinCluster':
      return { defaultOpen: full, radius: full ? 72 : 58, pinSize: 32, surfaceColor: '#0f172a', inkColor: '#f1f5f9' };
    case 'SlideCommit':
      return { label: 'Slide to confirm', doneLabel: 'Done!', width: full ? 280 : 240, height: 44, trackColor: '#0f172a', handleColor: '#38bdf8' };
    case 'SwipeToast':
      return { title: 'Saved!', description: 'Swipe right or down to dismiss', open: true, duration: 0, width: 260, background: '#0f172a', color: '#f1f5f9' };
    case 'ThoughtLine':
      return { label: 'Processing...', doneLabel: 'Ready', steps: ['Analyze', 'Compose', 'Render'], fontSize: 13 };
    case 'SignalOrb':
      return { size: full ? 180 : 120, state: 'thinking', color: '#0ea5e9', highlight: '#7dd3fc' };
    case 'CrystalizedBall':
      return { size: 0.78, color: '#38bdf8', theme: 'dark' };
    case 'CallChip':
      return { name: 'build', argument: 'vite --prod', status: 'running', surfaceColor: '#0f172a' };
    case 'LatticeLoader':
      return { label: 'Loading', status: 'working', color: '#38bdf8', cellSize: 7 };
    case 'FuseButton':
      return { label: 'Save Item', undoLabel: 'Undo', doneLabel: 'Saved', background: '#0284c7', color: '#fff', fuseColor: '#34d399' };
    case 'HoldButton':
      return { children: 'Hold to Confirm', doneLabel: 'Confirmed!', backgroundColor: '#0f172a', fillColor: '#10b981', size: 'sm' };
    case 'SpecularButton':
      return { children: 'Specular Action', size: 'md', tint: '#38bdf8' };
    case 'FlyingButton':
      return { children: 'Launch!' };
    case 'CurvedInput':
      return { placeholder: 'you@example.com', buttonText: 'Join', width: full ? 380 : 265, height: 48 };
    case 'PromptBar':
      return { placeholder: 'Ask anything…' };
    case 'ElectricBorder':
      return { color: '#38bdf8', borderRadius: 14, children: wrapBox('Electric Border', 'Animated glowing edge') };
    case 'BorderGlow':
      return { backgroundColor: '#0f172a', borderRadius: 14, animated: true, colors: ['#38bdf8', '#818cf8', '#34d399'], children: wrapBox('Border Glow', 'Cursor-reactive edge') };
    case 'SpotlightCard':
      return { spotlightColor: 'rgba(56, 189, 248, 0.3)', children: wrapBox('Spotlight Card', 'Hover across this surface') };
    case 'GlareHover':
      return { width: '220px', height: '130px', borderRadius: '14px', background: '#0f172a', glareColor: '#7dd3fc', children: wrapBox('Glare Hover', 'Light sweep on hover') };
    case 'PixelCard':
      return { variant: 'blue', children: wrapBox('Pixel Card', 'Hover to ripple pixels') };
    case 'StarBorder':
      return { color: '#38bdf8', speed: '4s', children: 'Star Border CTA' };
    case 'GlassSurface':
      return { width: 220, height: 110, borderRadius: 16, children: <span style={{ color: '#fff', fontWeight: 600 }}>Glass Surface</span> };
    case 'Magnet':
      return { padding: 30, magnetStrength: 3, children: <button type="button" className="btn-primary">Magnetic Button</button> };
    case 'ClickSpark':
      return { sparkColor: '#38bdf8', sparkSize: 10, children: wrapBox('Click Spark', 'Click anywhere inside') };
    case 'AnimatedContent':
      return { distance: 24, children: wrapBox('Animated Content', 'Smooth entrance reveal') };
    case 'FadeContent':
      return { blur: true, duration: 700, children: wrapBox('Fade Content', 'Soft fade + blur reveal') };
    case 'GradualBlur':
      return { position: 'bottom', strength: 2.5, height: full ? '7rem' : '4.5rem', target: 'parent' };
    case 'Ribbons':
      return { colors: ['#38bdf8', '#818cf8'] };
    case 'GlassIcons':
      return {
        items: [
          { icon: <span>⚡</span>, color: 'blue', label: 'Fast' },
          { icon: <span>★</span>, color: 'purple', label: 'Star' },
          { icon: <span>◈</span>, color: 'indigo', label: 'UI' }
        ]
      };
    case 'GridMotion':
      return { items: GALLERY_ITEMS.map(g => g.image).concat(GALLERY_ITEMS.map(g => g.title)) };
    case 'Stepper':
      return {
        initialStep: 1,
        children: [
          <div key="1" style={{ padding: 8, fontSize: 13 }}>Step 1: Browse</div>,
          <div key="2" style={{ padding: 8, fontSize: 13 }}>Step 2: Preview</div>,
          <div key="3" style={{ padding: 8, fontSize: 13 }}>Step 3: Copy</div>
        ]
      };
    case 'MagicBento':
      return {
        columns: full ? 3 : 2,
        rowHeight: full ? 150 : 94,
        gap: full ? 10 : 7,
        radius: full ? 16 : 12,
        intro: false,
        textAutoHide: false,
        enableStars: true,
        enableSpotlight: true,
        enableBorderGlow: true,
        glowColor: '56, 189, 248'
      };
    case 'GradientWaves':
      return { horizonColor: '#0c4a6e', waveColor: '#38bdf8', crestColor: '#a5f3fc', backgroundColor: '#050912' };
    case 'MoltenMetal':
      return { colors: ['#0ea5e9', '#818cf8'], coreColor: '#e0f2fe', backgroundColor: '#050912' };
    case 'WebThreads':
      return { colors: ['#38bdf8', '#818cf8'], coreColor: '#fff', backgroundColor: '#050912' };
    case 'GhostFibers':
      return { glowColor: '#38bdf8', secondaryColor: '#818cf8' };
    case 'Radar':
      return { color: '#34d399', backgroundColor: '#050912' };
    case 'Topography':
      return { color: '#38bdf8' };
    case 'Strands':
      return { colors: ['#38bdf8', '#818cf8', '#34d399'] };
    case 'MagicRings':
      return { color: '#38bdf8', colorTwo: '#818cf8' };
    case 'Lightfall':
      return { colors: ['#7dd3fc', '#c4b5fd', '#fff'], backgroundColor: '#050912' };
    case 'PixelSnow':
      return { color: '#bae6fd' };
    case 'GridScan':
      return { linesColor: '#0ea5e9', scanColor: '#7dd3fc' };
    case 'LaserFlow':
      return { color: '#38bdf8' };
    case 'DotGrid':
      return { baseColor: '#1e293b', activeColor: '#38bdf8', dotSize: 6, gap: 18 };
    case 'Aurora':
      return { colorStops: ['#0ea5e9', '#818cf8', '#34d399'], blend: 0.6 };
    case 'Particles':
      return { particleColors: ['#38bdf8', '#818cf8'], particleCount: 90 };
    case 'Waves':
      return { lineColor: 'rgba(56, 189, 248, 0.5)', backgroundColor: '#050912' };
    case 'Threads':
      return { color: [0.22, 0.74, 0.97], enableMouseInteraction: true };
    case 'Silk':
      return { color: '#0ea5e9', speed: 4 };
    case 'Beams':
      return { lightColor: '#7dd3fc' };
    case 'Orb':
      return { hue: 205, hoverIntensity: 0.4 };
    case 'DarkVeil':
      return { color: '#38bdf8', speed: 0.8 };
    case 'CRTWarp':
      return { color: '#38bdf8', backgroundColor: '#050912' };
    case 'AcidSquares':
      return { color: '#050912', accentColor: '#38bdf8', secondaryColor: '#818cf8' };
    case 'SlicedWaves':
      return { color1: '#7dd3fc', color2: '#818cf8', color3: '#34d399' };
    case 'Scanner':
      return { color1: '#0ea5e9', color2: '#38bdf8', color3: '#ffffff' };
    case 'SoftAurora':
      return { color1: '#38bdf8', color2: '#818cf8' };
    case 'PixelBlast':
      return { color: '#38bdf8', accentColor: '#818cf8' };
    case 'PlasmaWave':
      return { colors: ['#38bdf8', '#34d399'] };
    case 'LightPillar':
      return { topColor: '#38bdf8', bottomColor: '#818cf8' };
    case 'FloatingLines':
      return { linesGradient: ['#38bdf8', '#e0f2fe'] };
    case 'ShapeGrid':
      return { lineColor: '#1e293b', hoverColor: '#38bdf8' };
    case 'SideRays':
      return { rayColor1: '#38bdf8', rayColor2: '#818cf8' };
    case 'MagnetLines':
      return { lineColor: '#38bdf8', accentColor: '#e0f2fe' };
    case 'RippleGrid':
      return { color: '#38bdf8' };
    case 'LiquidChrome':
      return { color: '#7dd3fc' };
    case 'MicroSlats':
      return { color: '#38bdf8', glintColor: '#ffffff', backgroundColor: '#050912' };
    case 'CursorGrid':
      return { color: '#38bdf8', gridColor: '#1e293b' };
    case 'EvilEye':
      return { eyeColor: '#38bdf8', backgroundColor: '#050912' };
    case 'MetaBalls':
      return { color: '#38bdf8', cursorBallColor: '#818cf8', enableTransparency: true };
    case 'Noise':
      return { opacity: 0.35 };
    default:
      break;
  }

  if (n.includes('text') || n.includes('heading')) return { text: 'Live Preview', children: 'Live Preview' };
  if (n.includes('carousel') || n.includes('gallery') || n.includes('wall')) return { items: GALLERY_ITEMS, images: SAMPLE_IMAGES };
  if (n.includes('card')) return { children: wrapBox(name, 'Interactive preview'), image: sample1, imageSrc: sample1 };
  if (n.includes('button')) return { children: name };
  if (n.includes('menu') || n.includes('nav')) return { items: NAV_ITEMS };
  if (n.includes('cursor')) return { color: '#38bdf8' };
  if (n.includes('image') || n.includes('photo')) return { src: sample1, image: sample1, imageSrc: sample1, images: SAMPLE_IMAGES };
  return { src: sample1, imageSrc: sample1 };
}
