import sample1 from '../assets/sample-1.jpg';
import sample2 from '../assets/sample-2.webp';
import sample3 from '../assets/sample-3.jpeg';
import sample4 from '../assets/sample-4.jpeg';
import sample5 from '../assets/sample-5.jpeg';
import sample6 from '../assets/sample-6.jpeg';

export const SAMPLE_IMAGES = [sample1, sample2, sample3, sample4, sample5, sample6];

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
  { label: 'About', href: '#', ariaLabel: 'About' },
  { label: 'Contact', href: '#', ariaLabel: 'Contact' }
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

const STACK_CARDS = GALLERY_ITEMS.slice(0, 4).map((g, i) => ({
  id: i + 1,
  img: g.image
}));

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

export function getPreviewProps(name) {
  const n = name.toLowerCase();

  // Exact specialized overrides first
  switch (name) {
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

    // Carousels, Galleries, Image components
    case 'CircularCarousel':
      return { items: GALLERY_ITEMS, cardWidth: 120, aspectRatio: 1, autoplay: 'drift', fadeColor: '#050912', captions: false };
    case 'FlexCarousel':
      return { items: GALLERY_ITEMS, cardHeight: 0.65, gap: 10, captions: false };
    case 'AccordionGallery':
      return { items: GALLERY_ITEMS.slice(0, 5), height: 210, gap: 6, radius: 10 };
    case 'DepthCarousel':
      return { items: GALLERY_ITEMS.slice(0, 5), cardWidth: 120, cardHeight: 160, spread: 50, depth: 120, tint: '#050912' };
    case 'DriftWall':
      return { items: GALLERY_ITEMS.concat(GALLERY_ITEMS), columns: 3, tileWidth: 110, tileHeight: 74, gap: 10 };
    case 'DomeGallery':
      return { images: GALLERY_IMAGES_ONLY() };
    case 'CircularGallery':
      return { items: GALLERY_ITEMS.map(g => ({ image: g.image, text: g.title })), bend: 2, textColor: '#e2e8f0' };
    case 'InfiniteMenu':
      return { items: GALLERY_ITEMS.map(g => ({ image: g.image, link: '#', title: g.title, description: g.subtitle })) };
    case 'FlyingPosters':
      return { items: SAMPLE_IMAGES, planeWidth: 160, planeHeight: 180 };
    case 'BounceCards':
      return { images: SAMPLE_IMAGES.slice(0, 5), containerWidth: 300, containerHeight: 190 };
    case 'Stack':
      return { cardsData: STACK_CARDS, cardDimensions: { width: 170, height: 180 } };
    case 'OrbitImages':
      return { images: SAMPLE_IMAGES, baseWidth: 340, radiusX: 125, radiusY: 60, itemSize: 42, duration: 20 };
    case 'ImageTrail':
      return { items: SAMPLE_IMAGES, variant: 1 };
    case 'Carousel':
      return { baseWidth: 260, autoplay: true, loop: true };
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
      return {
        items: GALLERY_ITEMS.map((g, i) => ({
          id: String(i + 1),
          img: g.image,
          url: '#',
          height: 110 + (i % 3) * 35
        }))
      };
    case 'CardSwap':
      return { width: 220, height: 150, children: GALLERY_ITEMS.slice(0, 3).map(g => (
        <div key={g.title} className="demo-swap-card">
          <img src={g.image} alt={g.title} />
          <span>{g.title}</span>
        </div>
      )) };
    case 'RippleDistortion':
    case 'HalftoneReveal':
    case 'DecayCard':
    case 'DitherVeil':
    case 'PixelSwap':
    case 'ScrollExpand':
      return { src: sample1, image: sample1, imageSrc: sample1, children: 'AQUA' };
    case 'PixelTransition':
      return {
        firstContent: <img src={sample1} alt="Before" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
        secondContent: <img src={sample3} alt="After" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />,
        gridSize: 8,
        pixelColor: '#38bdf8'
      };
    case 'TiltedCard':
      return {
        imageSrc: sample3,
        altText: 'Betta Fish',
        captionText: 'Betta Fish',
        containerHeight: '190px',
        containerWidth: '220px',
        imageHeight: '190px',
        imageWidth: '220px'
      };
    case 'ReflectiveCard':
      return { name: 'Alex Rivera', role: 'Creative Dev', badge: 'Verified', status: 'Online', idLabel: 'ID', idValue: 'RB-2026', theme: 'dark' };
    case 'ProfileCard':
      return { name: 'Alex Rivera', title: 'UI Engineer', handle: 'reactbits', status: 'Online', avatarUrl: sample3, showUserInfo: true };
    case 'HoloCard':
      return { image: sample4, title: 'Holo Card', subtitle: 'Tilt to shimmer' };
    case 'FlipCard':
      return {
        front: <div className="demo-wrap-box"><strong>Front Side</strong><span>Hover or click to flip</span></div>,
        back: <div className="demo-wrap-box accent"><strong>Back Side</strong><span>Smooth 3D reveal</span></div>
      };
    case 'LogoLoop':
      return { logos: LOGO_ITEMS, speed: 60, gap: 28, logoHeight: 28 };
    case 'PillNav':
      return { logo: sample3, items: NAV_ITEMS.slice(0, 4) };
    case 'GooeyNav':
      return { items: NAV_ITEMS.slice(0, 4) };
    case 'BubbleMenu':
      return { items: NAV_ITEMS.slice(0, 4) };
    case 'FlowingMenu':
      return { items: MENU_ITEMS };
    case 'CardNav':
      return { logo: sample3, items: [{ label: 'Design', bgColor: '#0f172a', textColor: '#fff', links: [{ label: 'Text' }, { label: 'Cards' }] }] };
    case 'StaggeredMenu':
      return { items: NAV_ITEMS.slice(0, 4) };
    case 'LineSidebar':
      return { items: ['Overview', 'Text FX', 'Backgrounds', 'Micro UI', 'Sounds'], accentColor: '#38bdf8', fontSize: 0.95, itemGap: 10 };
    case 'OptionWheel':
      return { items: ['Goldfish', 'Betta', 'Guppy', 'Discus', 'Angelfish', 'Tetra'], fontSize: 1.35, activeColor: '#38bdf8' };
    case 'Dock':
      return { items: DOCK_ITEMS, panelHeight: 54, baseItemSize: 40, magnification: 56 };
    case 'AnimatedList':
      return { items: SAMPLE_LIST, displayScrollbar: false };
    case 'Folder':
      return { color: '#38bdf8', size: 0.85 };
    case 'FolderFloat':
      return { items: ['Fast setup', 'Clean code', 'Zero bloat'], label: 'Tips', trigger: 'click', folderColor: '#0284c7', frontColor: '#38bdf8' };
    case 'BranchedMenu':
      return { items: BRANCHED_ITEMS, defaultOpen: 0, width: 200, rowHeight: 30, fontSize: 12 };
    case 'GlideSelect':
      return { options: ['Freshwater', 'Tropical', 'Saltwater'], defaultValue: 'Freshwater', accentColor: '#38bdf8', surfaceColor: '#0f172a' };
    case 'ActivityRibbon':
      return { data: SAMPLE_RIBBON, label: 'Visits', unit: 'views', color: '#38bdf8', width: 270, height: 85 };
    case 'AgentRelay':
      return { agents: SAMPLE_AGENTS, width: 270 };
    case 'MentionDeck':
      return { items: SAMPLE_MENTIONS, placeholder: 'Type @ to mention...', background: '#0f172a', color: '#f1f5f9', accent: '#38bdf8', width: 260 };
    case 'TearTicket':
      return {
        width: 280,
        height: 130,
        stubSize: 88,
        image: sample1,
        children: <div style={{ color: '#fff', fontSize: 12 }}><strong>VIP PASS</strong><p style={{ margin: '4px 0 0' }}>Pull to tear</p></div>,
        stub: <div style={{ color: '#111', fontWeight: 700, fontSize: 12, textAlign: 'center' }}>TEAR</div>
      };
    case 'CodeSlots':
      return { length: 4, defaultValue: '42', slotColor: '#0f172a', inkColor: '#f1f5f9', accentColor: '#38bdf8' };
    case 'CometDial':
      return { defaultValue: 68, unit: '%', label: 'Power', size: 155, accent: '#38bdf8' };
    case 'SloshGauge':
      return { defaultValue: 65, interactive: true, width: 84, height: 155, liquidColor: '#0ea5e9' };
    case 'WakeSlider':
      return { defaultValue: 55, bars: 20, height: 42, fillColor: '#38bdf8', trackColor: '#1e293b' };
    case 'RubberSegment':
      return { items: ['All', 'Text', 'Motion'], defaultValue: 'All', trackColor: '#0f172a', thumbColor: '#0ea5e9', textColor: '#94a3b8', activeTextColor: '#fff', size: 'sm' };
    case 'PulseHeart':
      return { defaultLiked: true, count: 42, pillColor: '#0f172a', textColor: '#f1f5f9' };
    case 'PeekRating':
      return { defaultValue: 4, count: 5, size: 24, activeColor: '#fbbf24' };
    case 'PinCluster':
      return { defaultOpen: false, radius: 58, pinSize: 32, surfaceColor: '#0f172a', inkColor: '#f1f5f9' };
    case 'SlideCommit':
      return { label: 'Slide to confirm', doneLabel: 'Done!', width: 240, height: 44, trackColor: '#0f172a', handleColor: '#38bdf8' };
    case 'SwipeToast':
      return { title: 'Saved!', description: 'Added to your list', open: true, width: 260, background: '#0f172a', color: '#f1f5f9' };
    case 'ThoughtLine':
      return { label: 'Processing...', doneLabel: 'Ready', steps: ['Analyze', 'Compose', 'Render'], fontSize: 13 };
    case 'SignalOrb':
      return { size: 120, state: 'thinking', color: '#0ea5e9', highlight: '#7dd3fc' };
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
      return { placeholder: 'you@example.com', buttonText: 'Join', width: 265, height: 48 };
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
      return { position: 'bottom', strength: 2, height: '4rem' };
    case 'NeonLogo':
    case 'ElectricLogo':
      return { text: 'RB', color: '#38bdf8' };
    case 'StickerPeel':
      return { imageSrc: sample3, width: 120, rotate: -10 };
    case 'Ribbon':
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
      return { enableStars: true, enableSpotlight: true, glowColor: '56, 189, 248' };
    case 'MetallicPaint':
      return { imageSrc: sample3 };
    case 'PatternWaves':
    case 'ShapeWaves':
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
    default:
      break;
  }

  // Fallback heuristics for remaining components
  if (n.includes('text') || n.includes('heading')) return { text: 'Live Preview', children: 'Live Preview' };
  if (n.includes('carousel') || n.includes('gallery') || n.includes('wall')) return { items: GALLERY_ITEMS, images: SAMPLE_IMAGES };
  if (n.includes('card')) return { children: wrapBox(name, 'Interactive preview') };
  if (n.includes('button')) return { children: name };
  if (n.includes('menu') || n.includes('nav')) return { items: NAV_ITEMS.slice(0, 4) };
  if (n.includes('cursor')) return { color: '#38bdf8' };
  if (n.includes('image') || n.includes('photo')) return { src: sample1, image: sample1, images: SAMPLE_IMAGES };
  return {};
}

function GALLERY_IMAGES_ONLY() {
  return GALLERY_ITEMS.map(g => ({ src: g.image, alt: g.title }));
}
