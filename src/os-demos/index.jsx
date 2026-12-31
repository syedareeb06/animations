import { lazy, useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'motion/react';
import sample3 from '../assets/sample-3.jpeg';
import sample4 from '../assets/sample-4.jpeg';
import sample5 from '../assets/sample-5.jpeg';
import sample6 from '../assets/sample-6.jpeg';

function AiTokenCounterDemo({ Comp }) {
  const srcRef = useRef(null);
  return (
    <div ref={srcRef} className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5">
      <span className="text-[11px] text-slate-400">Tokens:</span>
      <Comp sourceRef={srcRef} token={1240} className="m-0 text-lg font-mono font-bold text-sky-300" />
    </div>
  );
}

function AnimateUiThemeDemo({ ThemeTogglerButton }) {
  const [theme, setTheme] = useState('dark');
  const resolved = theme === 'system' ? 'dark' : theme;
  return (
    <div className="flex flex-col items-center gap-2">
      <ThemeTogglerButton
        theme={theme}
        resolvedTheme={resolved}
        setTheme={setTheme}
        modes={['light', 'dark', 'system']}
      />
      <span className="text-[11px] text-slate-400">Theme: {theme}</span>
    </div>
  );
}

function SmoothuiTextMorphDemo({ Comp }) {
  const words = ['Create', 'Animate', 'Ship'];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI(v => (v + 1) % words.length), 1800);
    return () => clearInterval(id);
  }, []);
  return <Comp text={words[i]} className="text-2xl font-extrabold text-sky-300" />;
}

function SmoothuiTransitionDemo({ Comp, label = 'Transition' }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep(s => s + 1), 2200);
    return () => clearInterval(id);
  }, []);
  const bg = step % 2 === 0 ? 'from-sky-500/30 to-indigo-500/30' : 'from-emerald-500/30 to-cyan-500/30';
  return (
    <Comp transitionKey={step} className="rounded-xl overflow-hidden">
      <div className={`h-24 w-48 rounded-xl bg-gradient-to-br ${bg} border border-white/15 flex items-center justify-center text-xs font-bold text-white`}>
        {label} #{(step % 2) + 1}
      </div>
    </Comp>
  );
}

const SUI_DATA = [
  { label: 'Jan', v: 42, o: 38, h: 48, l: 34, c: 45, min: 20, q1: 32, med: 42, q3: 54, max: 66 },
  { label: 'Feb', v: 64, o: 45, h: 68, l: 42, c: 62, min: 28, q1: 42, med: 58, q3: 70, max: 82 },
  { label: 'Mar', v: 53, o: 62, h: 65, l: 48, c: 53, min: 24, q1: 38, med: 50, q3: 62, max: 74 },
  { label: 'Apr', v: 81, o: 53, h: 85, l: 50, c: 81, min: 34, q1: 50, med: 68, q3: 82, max: 94 },
  { label: 'May', v: 74, o: 81, h: 84, l: 68, c: 74, min: 30, q1: 48, med: 64, q3: 76, max: 88 },
  { label: 'Jun', v: 92, o: 74, h: 96, l: 72, c: 92, min: 40, q1: 58, med: 76, q3: 90, max: 98 },
];

function RelayRouteDemo({ RelayRoute }) {
  const layoutRef = useRef(null);
  const srcRef = useRef(null);
  const dstRef = useRef(null);
  return (
    <div ref={layoutRef} className="relative flex h-24 w-56 items-center justify-between px-4">
      <span ref={srcRef} className="z-10 rounded-full border border-sky-400/60 bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-sky-300">Client</span>
      <span ref={dstRef} className="z-10 rounded-full border border-emerald-400/60 bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-emerald-300">Edge</span>
      <RelayRoute source={srcRef} destination={dstRef} layout={layoutRef} reduced={false} run />
    </div>
  );
}

function SwapDemo({ Swap }) {
  const [on, setOn] = useState(true);
  return (
    <button type="button" onClick={() => setOn(v => !v)} className="bg-sky-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg border-0 cursor-pointer">
      <Swap state={on}>{s => <span>{s ? 'State A · Click' : 'State B · Click'}</span>}</Swap>
    </button>
  );
}

function SpectrumSpotlightDemo({ Spotlight }) {
  const mx = useMotionValue(110);
  const my = useMotionValue(56);
  return (
    <div
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="relative h-28 w-56 overflow-hidden rounded-xl bg-slate-950 border border-slate-700"
    >
      <Spotlight mouseX={mx} mouseY={my} isHovered />
      <span className="relative z-10 text-xs font-bold text-sky-200 flex items-center justify-center h-full">Move Cursor</span>
    </div>
  );
}

function PopoverFormDemo({ PopoverForm, PopoverFormButton, PopoverFormSuccess }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  return (
    <PopoverForm
      title="Feedback"
      open={open}
      setOpen={setOpen}
      width="240px"
      height="130px"
      showCloseButton
      showSuccess={done}
      openChild={
        <div className="p-3 text-xs text-slate-200 flex flex-col gap-2">
          <span>Quick message?</span>
          <PopoverFormButton loading={false} text="Send" onClick={() => setDone(true)} />
        </div>
      }
      successChild={<PopoverFormSuccess title="Sent!" description="Thanks for testing live." />}
    />
  );
}

function GeminiDemo({ Comp }) {
  const p1 = useMotionValue(0.35);
  const p2 = useMotionValue(0.42);
  const p3 = useMotionValue(0.5);
  const p4 = useMotionValue(0.58);
  const p5 = useMotionValue(0.65);
  return <Comp pathLengths={[p1, p2, p3, p4, p5]} title="Gemini Glow" description="Live animated SVG ribbons" className="!top-0" />;
}

function NavbarMenuDemo({ Menu, MenuItem, HoveredLink }) {
  const [active, setActive] = useState(null);
  return (
    <Menu setActive={setActive}>
      <MenuItem setActive={setActive} active={active} item="Motion">
        <div className="flex flex-col space-y-1 text-xs">
          <HoveredLink href="#">Text Effects</HoveredLink>
          <HoveredLink href="#">Shaders</HoveredLink>
        </div>
      </MenuItem>
      <MenuItem setActive={setActive} active={active} item="UI">
        <div className="flex flex-col space-y-1 text-xs">
          <HoveredLink href="#">Cards</HoveredLink>
          <HoveredLink href="#">Charts</HoveredLink>
        </div>
      </MenuItem>
    </Menu>
  );
}

function KanbanColDemo({ Column }) {
  const [dragState, setDragState] = useState(null);
  const [column] = useState({
    id: 'todo',
    title: 'In Progress',
    status: 'todo',
    cards: [
      { id: 'c1', title: 'Compile live UI', tags: [{ label: 'Vite', variant: 'blue' }] },
      { id: 'c2', title: 'Zero redirects', tags: [{ label: 'Live', variant: 'green' }] }
    ]
  });
  return <Column column={column} onDrop={() => {}} dragState={dragState} setDragState={setDragState} />;
}

function MultiStepLoaderDemo({ Loader }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 border-0 cursor-pointer"
      >
        {open ? 'Stop Loader' : 'Launch Multi-Step Loader'}
      </button>
      <span className="text-[11px] text-slate-400">Opens fullscreen step sequence</span>
      <Loader
        loading={open}
        duration={1100}
        loop
        loadingStates={[
          { text: 'Gathering assets' },
          { text: 'Compiling shaders' },
          { text: 'Bundling live UI' },
          { text: 'Ready to ship!' }
        ]}
      />
      {open && (
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="fixed top-4 right-4 z-[200] rounded-lg bg-slate-900 border border-slate-600 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
        >
          Close ×
        </button>
      )}
    </div>
  );
}

function RollingNumDemo({ Comp }) {
  const [val, setVal] = useState(1420);
  useEffect(() => {
    const id = setInterval(() => setVal(v => (v >= 9200 ? 1420 : v + 680)), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center">
      <Comp value={val} className="text-3xl font-extrabold font-mono text-sky-300" />
      <span className="text-xs text-slate-400 mt-1">Rolling Digits</span>
    </div>
  );
}

function AnimatedBeamDemo({ Beam }) {
  const containerRef = useRef(null);
  const fromRef = useRef(null);
  const toRef = useRef(null);
  return (
    <div ref={containerRef} className="relative flex h-24 w-56 items-center justify-between px-4">
      <div ref={fromRef} className="z-10 h-9 w-9 rounded-full border border-sky-400/50 bg-slate-900 flex items-center justify-center text-xs font-bold text-sky-300">UI</div>
      <div ref={toRef} className="z-10 h-9 w-9 rounded-full border border-indigo-400/50 bg-slate-900 flex items-center justify-center text-xs font-bold text-indigo-300">API</div>
      <Beam containerRef={containerRef} fromRef={fromRef} toRef={toRef} curvature={-20} gradientStartColor="#38bdf8" gradientStopColor="#818cf8" />
    </div>
  );
}

function TextMorphDemo({ Comp }) {
  const [idx, setIdx] = useState(0);
  const words = ['Create', 'Animate', 'Publish'];
  useEffect(() => {
    const id = setInterval(() => setIdx(i => (i + 1) % words.length), 1900);
    return () => clearInterval(id);
  }, []);
  return <Comp className="text-2xl font-extrabold text-sky-300">{words[idx]}</Comp>;
}

function TransitionPanelDemo({ Comp }) {
  const [idx, setIdx] = useState(0);
  const tabs = ['Design', 'Motion', 'Ship'];
  const copy = [
    'Clean responsive layout tokens ready for any app.',
    'Spring physics compiled directly inside your browser.',
    'Zero external redirects — copy or download ZIP.'
  ];
  return (
    <div className="w-56">
      <div className="flex gap-1 mb-2">
        {tabs.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setIdx(i)}
            className={`px-2.5 py-1 rounded text-[11px] font-bold border-0 cursor-pointer ${idx === i ? 'bg-sky-400 text-slate-950' : 'bg-slate-800 text-slate-300'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <Comp
        activeIndex={idx}
        transition={{ duration: 0.22, ease: 'easeInOut' }}
        variants={{
          enter: { opacity: 0, y: 10 },
          center: { opacity: 1, y: 0 },
          exit: { opacity: 0, y: -10 }
        }}
      >
        {copy.map((c, i) => (
          <p key={i} className="m-0 text-xs text-slate-200 bg-slate-900/90 border border-slate-700/60 rounded-lg p-2.5">
            {c}
          </p>
        ))}
      </Comp>
    </div>
  );
}

function AnimatedNumDemo({ Comp }) {
  const [val, setVal] = useState(1240);
  useEffect(() => {
    const id = setInterval(() => setVal(v => (v >= 9500 ? 1240 : v + 820)), 1800);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flex flex-col items-center">
      <Comp value={val} className="text-3xl font-extrabold font-mono text-sky-300" springOptions={{ bounce: 0, duration: 900 }} />
      <span className="text-xs text-slate-400 mt-1">Live Counter</span>
    </div>
  );
}

function DisclosureDemo({ Disclosure, DisclosureTrigger, DisclosureContent }) {
  const [open, setOpen] = useState(false);
  return (
    <Disclosure open={open} onOpenChange={setOpen} className="w-56 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-2 text-slate-100">
      <DisclosureTrigger>
        <button type="button" className="w-full text-left text-xs font-bold text-sky-300 bg-transparent border-0 cursor-pointer flex justify-between items-center">
          <span>Release Notes</span>
          <span>{open ? '−' : '+'}</span>
        </button>
      </DisclosureTrigger>
      <DisclosureContent>
        <p className="text-xs text-slate-300 mt-2 mb-0">Smooth spring disclosure running live inside your site.</p>
      </DisclosureContent>
    </Disclosure>
  );
}

function CircularDemo({ Comp }) {
  const [val, setVal] = useState(32);
  useEffect(() => {
    const id = setInterval(() => setVal(v => (v >= 95 ? 18 : v + 14)), 1400);
    return () => clearInterval(id);
  }, []);
  return (
    <Comp
      value={val}
      min={0}
      max={100}
      gaugePrimaryColor="#38bdf8"
      gaugeSecondaryColor="rgba(148,163,184,0.2)"
      className="size-24 text-lg"
    />
  );
}

function makeLazy(loader) {
  return lazy(loader);
}

export const OS_LIVE_DEMOS = {
  'magicui:aurora-text': makeLazy(() =>
    import('../os-vendor/magicui/aurora-text.tsx').then(m => ({
      default: () => (
        <div className="text-center">
          <h3 className="text-2xl font-extrabold tracking-tight m-0">
            Ship <m.AuroraText>Aurora UI</m.AuroraText>
          </h3>
        </div>
      )
    }))
  ),
  'magicui:shiny-button': makeLazy(() =>
    import('../os-vendor/magicui/shiny-button.tsx').then(m => ({
      default: () => (
        <m.ShinyButton className="px-5 py-2.5 rounded-lg border border-sky-400/40 bg-slate-900/90 text-slate-100">
          Shiny Button
        </m.ShinyButton>
      )
    }))
  ),
  'magicui:shimmer-button': makeLazy(() =>
    import('../os-vendor/magicui/shimmer-button.tsx').then(m => ({
      default: () => (
        <m.ShimmerButton className="shadow-xl px-5 py-2.5 text-sm font-semibold text-white">
          Shimmer Action
        </m.ShimmerButton>
      )
    }))
  ),
  'magicui:border-beam': makeLazy(() =>
    import('../os-vendor/magicui/border-beam.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-24 w-56 items-center justify-center overflow-hidden rounded-xl border border-slate-700/60 bg-slate-900/80 text-center">
          <span className="text-sm font-semibold text-slate-100">Border Beam Card</span>
          <m.BorderBeam size={80} duration={5} colorFrom="#38bdf8" colorTo="#a855f7" />
        </div>
      )
    }))
  ),
  'magicui:animated-circular-progress-bar': makeLazy(() =>
    import('../os-vendor/magicui/animated-circular-progress-bar.tsx').then(m => ({
      default: () => <CircularDemo Comp={m.AnimatedCircularProgressBar} />
    }))
  ),
  'magicui:animated-shiny-text': makeLazy(() =>
    import('../os-vendor/magicui/animated-shiny-text.tsx').then(m => ({
      default: () => (
        <div className="rounded-full border border-slate-700/60 bg-slate-900/80 px-4 py-1.5">
          <m.AnimatedShinyText className="inline-flex items-center text-sm font-semibold text-slate-200/80">
            ✨ Introducing Live UI
          </m.AnimatedShinyText>
        </div>
      )
    }))
  ),
  'magicui:animated-gradient-text': makeLazy(() =>
    import('../os-vendor/magicui/animated-gradient-text.tsx').then(m => ({
      default: () => (
        <div className="rounded-full border border-slate-700/60 bg-slate-900/80 px-4 py-1.5">
          <m.AnimatedGradientText className="text-sm font-bold">
            Live Gradient Text →
          </m.AnimatedGradientText>
        </div>
      )
    }))
  ),
  'magicui:number-ticker': makeLazy(() =>
    import('../os-vendor/magicui/number-ticker.tsx').then(m => ({
      default: () => (
        <div className="flex flex-col items-center">
          <m.NumberTicker value={6192} className="text-4xl font-extrabold tracking-tight text-sky-300" />
          <span className="text-xs text-slate-400 mt-1">Total Components</span>
        </div>
      )
    }))
  ),
  'magicui:typing-animation': makeLazy(() =>
    import('../os-vendor/magicui/typing-animation.tsx').then(m => ({
      default: () => (
        <m.TypingAnimation
          words={['Build Fast.', 'Ship Live.', 'Zero Limits.']}
          loop
          className="text-xl font-bold text-slate-100"
        />
      )
    }))
  ),
  'magicui:word-rotate': makeLazy(() =>
    import('../os-vendor/magicui/word-rotate.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-2 text-lg font-bold text-slate-100">
          <span>Craft</span>
          <m.WordRotate words={['Motion', 'Shaders', 'Layouts', 'Apps']} className="text-sky-400" />
        </div>
      )
    }))
  ),
  'magicui:retro-grid': makeLazy(() =>
    import('../os-vendor/magicui/retro-grid.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <span className="relative z-10 text-lg font-extrabold tracking-tight text-sky-200">
            Retro Grid
          </span>
          <m.RetroGrid angle={65} />
        </div>
      )
    }))
  ),
  'magicui:dot-pattern': makeLazy(() =>
    import('../os-vendor/magicui/dot-pattern.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.DotPattern className="text-sky-400/45 [mask-image:radial-gradient(120px_circle_at_center,white,transparent)]" />
          <span className="relative z-10 text-sm font-semibold text-slate-100">Dot Pattern</span>
        </div>
      )
    }))
  ),
  'magicui:grid-pattern': makeLazy(() =>
    import('../os-vendor/magicui/grid-pattern.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.GridPattern width={24} height={24} className="fill-sky-400/10 stroke-sky-400/25 [mask-image:radial-gradient(130px_circle_at_center,white,transparent)]" />
          <span className="relative z-10 text-sm font-semibold text-slate-100">Grid Pattern</span>
        </div>
      )
    }))
  ),
  'magicui:marquee': makeLazy(() =>
    import('../os-vendor/magicui/marquee.tsx').then(m => ({
      default: () => (
        <div className="relative w-full overflow-hidden">
          <m.Marquee pauseOnHover className="[--duration:10s] [--gap:0.75rem]">
            {['React', 'Vite', 'Motion', 'Three.js', 'Tailwind'].map(label => (
              <span key={label} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200">
                {label}
              </span>
            ))}
          </m.Marquee>
        </div>
      )
    }))
  ),
  'magicui:meteors': makeLazy(() =>
    import('../os-vendor/magicui/meteors.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Meteors number={12} />
          <span className="relative z-10 text-base font-bold text-slate-100">Meteors</span>
        </div>
      )
    }))
  ),
  'magicui:pulsating-button': makeLazy(() =>
    import('../os-vendor/magicui/pulsating-button.tsx').then(m => ({
      default: () => (
        <m.PulsatingButton pulseColor="rgba(56,189,248,0.55)" className="bg-sky-500 text-slate-950 font-bold px-5 py-2.5 rounded-lg">
          Live Action
        </m.PulsatingButton>
      )
    }))
  ),
  'magicui:sparkles-text': makeLazy(() =>
    import('../os-vendor/magicui/sparkles-text.tsx').then(m => ({
      default: () => (
        <m.SparklesText className="text-2xl font-extrabold text-slate-100" sparklesCount={8}>
          Sparkles
        </m.SparklesText>
      )
    }))
  ),
  'aceternity:3d-card': makeLazy(() =>
    import('../os-vendor/aceternity/3d-card.tsx').then(m => ({
      default: () => (
        <m.CardContainer containerClassName="py-0">
          <m.CardBody className="w-52 h-24 rounded-xl border border-slate-700/70 bg-slate-900/90 p-3 flex flex-col justify-center">
            <m.CardItem translateZ={30} className="text-sm font-bold text-sky-300">
              Hover 3D Tilt
            </m.CardItem>
            <m.CardItem translateZ={18} className="text-xs text-slate-400">
              Perspective card depth
            </m.CardItem>
          </m.CardBody>
        </m.CardContainer>
      )
    }))
  ),
  'aceternity:spotlight': makeLazy(() =>
    import('../os-vendor/aceternity/spotlight.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Spotlight className="-top-10 left-0 h-56 w-56" fill="#38bdf8" />
          <span className="relative z-10 text-base font-bold text-slate-100">Spotlight</span>
        </div>
      )
    }))
  ),
  'aceternity:flip-words': makeLazy(() =>
    import('../os-vendor/aceternity/flip-words.tsx').then(m => ({
      default: () => (
        <div className="text-lg font-bold text-slate-100 text-center">
          Make it <m.FlipWords words={['faster', 'sharper', 'smarter', 'live']} className="text-sky-400" />
        </div>
      )
    }))
  ),
  'aceternity:text-generate-effect': makeLazy(() =>
    import('../os-vendor/aceternity/text-generate-effect.tsx').then(m => ({
      default: () => (
        <div className="text-center px-2">
          <m.TextGenerateEffect words="Fluid motion crafted live in your browser." className="text-sm font-semibold text-slate-100" />
        </div>
      )
    }))
  ),
  'aceternity:background-beams': makeLazy(() =>
    import('../os-vendor/aceternity/background-beams.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.BackgroundBeams />
          <span className="relative z-10 text-sm font-bold text-sky-200">Background Beams</span>
        </div>
      )
    }))
  ),
  'aceternity:hover-border-gradient': makeLazy(() =>
    import('../os-vendor/aceternity/hover-border-gradient.tsx').then(m => ({
      default: () => (
        <m.HoverBorderGradient containerClassName="rounded-full" className="bg-slate-950 text-slate-100 text-xs font-semibold px-4 py-2">
          Hover Gradient
        </m.HoverBorderGradient>
      )
    }))
  ),
  'motion-primitives:text-effect': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-effect.tsx').then(m => ({
      default: () => (
        <m.TextEffect per="char" preset="fade" className="text-lg font-bold text-sky-300">
          Text Effect Live
        </m.TextEffect>
      )
    }))
  ),
  'motion-primitives:text-scramble': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-scramble.tsx').then(m => ({
      default: () => (
        <m.TextScramble className="text-lg font-mono font-bold text-emerald-300">
          DECODE_LIVE_UI
        </m.TextScramble>
      )
    }))
  ),
  'motion-primitives:border-trail': makeLazy(() =>
    import('../os-vendor/motion-primitives/border-trail.tsx').then(m => ({
      default: () => (
        <div className="relative h-20 w-48 rounded-xl border border-slate-700/60 bg-slate-900/80 flex items-center justify-center">
          <m.BorderTrail className="bg-gradient-to-l from-sky-300 via-indigo-400 to-cyan-300" size={50} />
          <span className="text-xs font-semibold text-slate-100">Border Trail</span>
        </div>
      )
    }))
  ),
  'motion-primitives:spotlight': makeLazy(() =>
    import('../os-vendor/motion-primitives/spotlight.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-slate-700/70 bg-slate-900/80 flex items-center justify-center">
          <m.Spotlight className="from-sky-400/50 via-indigo-400/30 to-transparent blur-xl" size={110} />
          <span className="relative z-10 text-xs font-semibold text-slate-100">Move Cursor Here</span>
        </div>
      )
    }))
  ),
  'motion-primitives:magnetic': makeLazy(() =>
    import('../os-vendor/motion-primitives/magnetic.tsx').then(m => ({
      default: () => (
        <m.Magnetic>
          <button type="button" className="rounded-full bg-sky-400 px-5 py-2 text-xs font-bold text-slate-950 border-0 cursor-pointer">
            Magnetic Pull
          </button>
        </m.Magnetic>
      )
    }))
  ),
  'motion-primitives:glow-effect': makeLazy(() =>
    import('../os-vendor/motion-primitives/glow-effect.tsx').then(m => ({
      default: () => (
        <div className="relative inline-block">
          <m.GlowEffect colors={['#38bdf8', '#818cf8', '#f472b6', '#34d399']} mode="rotate" blur="soft" duration={4} />
          <div className="relative rounded-lg bg-slate-950 px-5 py-2.5 text-xs font-bold text-slate-100 border border-slate-700/60">
            Glow Effect
          </div>
        </div>
      )
    }))
  ),
  'eldoraui:animated-badge': makeLazy(() =>
    import('../os-vendor/eldoraui/animated-badge.tsx').then(m => ({
      default: () => <m.default text="New Release" color="#38bdf8" />
    }))
  ),
  'eldoraui:fade-text': makeLazy(() =>
    import('../os-vendor/eldoraui/fade-text.tsx').then(m => ({
      default: () => (
        <m.FadeText text="Fade In Motion" direction="up" className="text-xl font-bold text-slate-100" />
      )
    }))
  ),
  'eldoraui:wavy-text': makeLazy(() =>
    import('../os-vendor/eldoraui/wavy-text.tsx').then(m => ({
      default: () => (
        <m.WavyText text="Wavy Motion" className="text-xl font-extrabold text-sky-300" />
      )
    }))
  ),

  // === BATCH 2: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS ===
  'magicui:animated-grid-pattern': makeLazy(() =>
    import('../os-vendor/magicui/animated-grid-pattern.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.AnimatedGridPattern numSquares={16} maxOpacity={0.35} duration={2.5} className="fill-sky-400/20 stroke-sky-400/25" />
          <span className="relative z-10 text-sm font-bold text-slate-100">Animated Grid</span>
        </div>
      )
    }))
  ),
  'magicui:blur-fade': makeLazy(() =>
    import('../os-vendor/magicui/blur-fade.tsx').then(m => ({
      default: () => (
        <m.BlurFade delay={0.1} inView={false}>
          <div className="rounded-xl border border-sky-400/30 bg-slate-900/90 px-5 py-3 text-center">
            <div className="text-base font-extrabold text-sky-300">Blur Fade</div>
            <div className="text-xs text-slate-400">Smooth entrance</div>
          </div>
        </m.BlurFade>
      )
    }))
  ),
  'magicui:comic-text': makeLazy(() =>
    import('../os-vendor/magicui/comic-text.tsx').then(m => ({
      default: () => <m.ComicText fontSize={2}>POW!</m.ComicText>
    }))
  ),
  'magicui:flickering-grid': makeLazy(() =>
    import('../os-vendor/magicui/flickering-grid.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.FlickeringGrid squareSize={4} gridGap={6} color="#38bdf8" maxOpacity={0.45} flickerChance={0.25} className="absolute inset-0" />
          <span className="relative z-10 text-sm font-bold text-slate-100">Flickering Grid</span>
        </div>
      )
    }))
  ),
  'magicui:hexagon-pattern': makeLazy(() =>
    import('../os-vendor/magicui/hexagon-pattern.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.HexagonPattern className="stroke-sky-400/30 fill-sky-400/5" />
          <span className="relative z-10 text-sm font-bold text-slate-100">Hexagon Pattern</span>
        </div>
      )
    }))
  ),
  'magicui:hyper-text': makeLazy(() =>
    import('../os-vendor/magicui/hyper-text.tsx').then(m => ({
      default: () => (
        <m.HyperText className="text-xl font-extrabold text-sky-300">HYPER TEXT</m.HyperText>
      )
    }))
  ),
  'magicui:interactive-grid-pattern': makeLazy(() =>
    import('../os-vendor/magicui/interactive-grid-pattern.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.InteractiveGridPattern width={28} height={28} squares={[14, 6]} className="stroke-slate-700/60" squaresClassName="hover:fill-sky-400/40" />
          <span className="pointer-events-none relative z-10 text-xs font-bold text-slate-200">Hover cells</span>
        </div>
      )
    }))
  ),
  'magicui:interactive-hover-button': makeLazy(() =>
    import('../os-vendor/magicui/interactive-hover-button.tsx').then(m => ({
      default: () => (
        <m.InteractiveHoverButton className="border-sky-400/40 bg-slate-900 text-slate-100 text-xs">
          Hover Me
        </m.InteractiveHoverButton>
      )
    }))
  ),
  'magicui:light-rays': makeLazy(() =>
    import('../os-vendor/magicui/light-rays.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.LightRays />
          <span className="relative z-10 text-sm font-bold text-sky-200">Light Rays</span>
        </div>
      )
    }))
  ),
  'magicui:line-shadow-text': makeLazy(() =>
    import('../os-vendor/magicui/line-shadow-text.tsx').then(m => ({
      default: () => (
        <h3 className="text-3xl font-extrabold tracking-tight text-slate-100 m-0">
          Fast <m.LineShadowText shadowColor="#38bdf8">Ship</m.LineShadowText>
        </h3>
      )
    }))
  ),
  'magicui:magic-card': makeLazy(() =>
    import('../os-vendor/magicui/magic-card.tsx').then(m => ({
      default: () => (
        <m.MagicCard className="w-56 h-24 rounded-xl border border-slate-700/60 bg-slate-900/90 flex items-center justify-center p-4 text-center" gradientColor="#1e3a5f">
          <div>
            <div className="text-sm font-bold text-sky-300">Magic Card</div>
            <div className="text-xs text-slate-400">Move cursor inside</div>
          </div>
        </m.MagicCard>
      )
    }))
  ),
  'magicui:cool-mode': makeLazy(() =>
    import('../os-vendor/magicui/cool-mode.tsx').then(m => ({
      default: () => (
        <m.CoolMode>
          <button type="button" className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 border-0 cursor-pointer">
            Click for Confetti
          </button>
        </m.CoolMode>
      )
    }))
  ),
  'aceternity:aurora-background': makeLazy(() =>
    import('../os-vendor/aceternity/aurora-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg">
          <m.AuroraBackground className="h-32 w-full">
            <span className="relative z-10 text-sm font-bold text-slate-100">Aurora Background</span>
          </m.AuroraBackground>
        </div>
      )
    }))
  ),
  'aceternity:background-beams-with-collision': makeLazy(() =>
    import('../os-vendor/aceternity/background-beams-with-collision.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.BackgroundBeamsWithCollision className="h-32 min-h-0">
            <span className="relative z-10 text-sm font-bold text-sky-200">Beams Collision</span>
          </m.BackgroundBeamsWithCollision>
        </div>
      )
    }))
  ),
  'aceternity:background-gradient': makeLazy(() =>
    import('../os-vendor/aceternity/background-gradient.tsx').then(m => ({
      default: () => (
        <m.BackgroundGradient className="rounded-xl bg-slate-950 px-5 py-3 text-center">
          <div className="text-sm font-bold text-slate-100">Gradient Border</div>
          <div className="text-xs text-slate-400">Animated glow</div>
        </m.BackgroundGradient>
      )
    }))
  ),
  'aceternity:background-lines': makeLazy(() =>
    import('../os-vendor/aceternity/background-lines.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.BackgroundLines className="h-32 flex items-center justify-center">
            <span className="relative z-10 text-sm font-bold text-slate-100">Background Lines</span>
          </m.BackgroundLines>
        </div>
      )
    }))
  ),
  'aceternity:background-ripple-effect': makeLazy(() =>
    import('../os-vendor/aceternity/background-ripple-effect.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.BackgroundRippleEffect rows={5} cols={12} cellSize={28} />
          <span className="pointer-events-none relative z-10 text-xs font-bold text-sky-200">Click grid to ripple</span>
        </div>
      )
    }))
  ),
  'aceternity:colourful-text': makeLazy(() =>
    import('../os-vendor/aceternity/colourful-text.tsx').then(m => ({
      default: () => (
        <h3 className="text-2xl font-extrabold m-0">
          <m.default text="Colourful" />
        </h3>
      )
    }))
  ),
  'aceternity:comet-card': makeLazy(() =>
    import('../os-vendor/aceternity/comet-card.tsx').then(m => ({
      default: () => (
        <m.CometCard>
          <div className="w-48 h-24 rounded-xl border border-slate-700 bg-slate-900/95 p-3 flex flex-col justify-center">
            <div className="text-sm font-bold text-sky-300">Comet Card</div>
            <div className="text-xs text-slate-400">Hover for 3D tilt</div>
          </div>
        </m.CometCard>
      )
    }))
  ),
  'aceternity:card-stack': makeLazy(() =>
    import('../os-vendor/aceternity/card-stack.tsx').then(m => ({
      default: () => (
        <div className="pt-4">
          <m.CardStack
            items={[
              { id: 1, name: 'Areeb', designation: 'Creator', content: <span className="text-xs">Smooth live card stacking inside your site.</span> },
              { id: 2, name: 'Studio', designation: 'Design', content: <span className="text-xs">Auto-cycles with spring motion.</span> },
              { id: 3, name: 'Vite', designation: 'Runtime', content: <span className="text-xs">Compiled directly with zero redirects.</span> }
            ]}
          />
        </div>
      )
    }))
  ),
  'motion-primitives:spinning-text': makeLazy(() =>
    import('../os-vendor/motion-primitives/spinning-text.tsx').then(m => ({
      default: () => (
        <m.SpinningText radius={4} fontSize={0.8} duration={8} className="font-bold text-sky-300">
          {'live • motion • ui • '}
        </m.SpinningText>
      )
    }))
  ),
  'motion-primitives:text-loop': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-loop.tsx').then(m => ({
      default: () => (
        <div className="text-base font-bold text-slate-100 flex items-center gap-2">
          <span>Build</span>
          <m.TextLoop className="text-sky-400">
            <span>interfaces</span>
            <span>animations</span>
            <span>dashboards</span>
          </m.TextLoop>
        </div>
      )
    }))
  ),
  'motion-primitives:text-roll': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-roll.tsx').then(m => ({
      default: () => (
        <m.TextRoll className="text-2xl font-extrabold text-sky-300">ROLL LIVE</m.TextRoll>
      )
    }))
  ),
  'motion-primitives:text-shimmer': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-shimmer.tsx').then(m => ({
      default: () => (
        <m.TextShimmer className="text-xl font-extrabold [--base-color:#64748b] [--base-gradient-color:#e0f2fe]">
          Shimmering Headline
        </m.TextShimmer>
      )
    }))
  ),
  'motion-primitives:text-shimmer-wave': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-shimmer-wave.tsx').then(m => ({
      default: () => (
        <m.TextShimmerWave className="text-lg font-bold [--base-color:#38bdf8] [--base-gradient-color:#f8fafc]">
          Wave Shimmer Text
        </m.TextShimmerWave>
      )
    }))
  ),
  'motion-primitives:tilt': makeLazy(() =>
    import('../os-vendor/motion-primitives/tilt.tsx').then(m => ({
      default: () => (
        <m.Tilt rotationFactor={12} isRevese>
          <div className="w-48 h-20 rounded-xl border border-sky-400/35 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-xs font-bold text-sky-300">
            Hover 3D Tilt
          </div>
        </m.Tilt>
      )
    }))
  ),
  'motion-primitives:animated-number': makeLazy(() =>
    import('../os-vendor/motion-primitives/animated-number.tsx').then(m => ({
      default: () => <AnimatedNumDemo Comp={m.AnimatedNumber} />
    }))
  ),
  'motion-primitives:disclosure': makeLazy(() =>
    import('../os-vendor/motion-primitives/disclosure.tsx').then(m => ({
      default: () => (
        <DisclosureDemo
          Disclosure={m.Disclosure}
          DisclosureTrigger={m.DisclosureTrigger}
          DisclosureContent={m.DisclosureContent}
        />
      )
    }))
  ),
  'eldoraui:animated-shiny-button': makeLazy(() =>
    import('../os-vendor/eldoraui/animated-shiny-button.tsx').then(m => ({
      default: () => (
        <m.AnimatedShinyButton>Launch Now</m.AnimatedShinyButton>
      )
    }))
  ),
  'eldoraui:blur-in-text': makeLazy(() =>
    import('../os-vendor/eldoraui/blur-in-text.tsx').then(m => ({
      default: () => (
        <m.BlurInText text="Blur In" className="!text-2xl !md:text-2xl !lg:text-2xl !xl:text-2xl text-slate-100" />
      )
    }))
  ),
  'eldoraui:card-flip-hover': makeLazy(() =>
    import('../os-vendor/eldoraui/card-flip-hover.tsx').then(m => ({
      default: () => (
        <div className="w-28 h-28 overflow-hidden rounded-xl">
          <m.CardFlipHover imageUrl={sample3} />
        </div>
      )
    }))
  ),
  'eldoraui:hacker-background': makeLazy(() =>
    import('../os-vendor/eldoraui/hacker-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950 flex items-center justify-center">
          <m.HackerBackground color="#34d399" fontSize={12} speed={1} className="absolute inset-0" />
          <span className="relative z-10 text-xs font-mono font-bold text-emerald-200 bg-slate-950/75 px-2 py-1 rounded">Hacker Matrix</span>
        </div>
      )
    }))
  ),
  'eldoraui:holographic-card': makeLazy(() =>
    import('../os-vendor/eldoraui/holographic-card.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.default topText="HOLO" bottomText="LIVE UI" />
        </div>
      )
    }))
  ),
  'eldoraui:letter-pull-up-text': makeLazy(() =>
    import('../os-vendor/eldoraui/letter-pull-up-text.tsx').then(m => ({
      default: () => (
        <m.LetterPullUpText text="Pull Up" className="!text-2xl !md:text-2xl !lg:text-2xl !xl:text-2xl text-sky-300" />
      )
    }))
  ),
  'eldoraui:orbiting-circle': makeLazy(() =>
    import('../os-vendor/eldoraui/orbiting-circle.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden">
          <span className="text-xs font-bold text-sky-300">CORE</span>
          <m.OrbitingCircles radius={44} iconSize={20} duration={10}>
            <span className="w-3 h-3 rounded-full bg-sky-400" />
            <span className="w-3 h-3 rounded-full bg-indigo-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
          </m.OrbitingCircles>
        </div>
      )
    }))
  ),

  // === BATCH 3: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (102 TOTAL) ===
  'magicui:animated-list': makeLazy(() =>
    import('../os-vendor/magicui/animated-list.tsx').then(m => ({
      default: () => (
        <div className="w-56 h-32 overflow-hidden flex items-start justify-center">
          <m.AnimatedList delay={1200} className="w-full gap-1.5">
            {['Build Passed', 'New Release', 'UI Synced'].map(label => (
              <div key={label} className="rounded-lg border border-slate-700/70 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-sky-200">
                ● {label}
              </div>
            ))}
          </m.AnimatedList>
        </div>
      )
    }))
  ),
  'magicui:avatar-circles': makeLazy(() =>
    import('../os-vendor/magicui/avatar-circles.tsx').then(m => ({
      default: () => (
        <m.AvatarCircles
          numPeople={24}
          avatarUrls={[
            { imageUrl: sample3, profileUrl: '#' },
            { imageUrl: sample4, profileUrl: '#' },
            { imageUrl: sample5, profileUrl: '#' },
            { imageUrl: sample6, profileUrl: '#' }
          ]}
        />
      )
    }))
  ),
  'magicui:dia-text-reveal': makeLazy(() =>
    import('../os-vendor/magicui/dia-text-reveal.tsx').then(m => ({
      default: () => (
        <m.DiaTextReveal
          text={['Live UI', 'Fast Motion', 'Zero Links']}
          repeat
          startOnView={false}
          className="text-2xl font-extrabold"
        />
      )
    }))
  ),
  'magicui:glyph-matrix': makeLazy(() =>
    import('../os-vendor/magicui/glyph-matrix.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.GlyphMatrix className="absolute inset-0 opacity-75" />
          <span className="relative z-10 text-xs font-mono font-bold text-sky-200 bg-slate-950/75 px-2 py-1 rounded">Glyph Matrix</span>
        </div>
      )
    }))
  ),
  'magicui:kinetic-text': makeLazy(() =>
    import('../os-vendor/magicui/kinetic-text.tsx').then(m => ({
      default: () => (
        <m.KineticText text="KINETIC LIVE" className="text-xl font-extrabold text-sky-300" />
      )
    }))
  ),
  'magicui:morphing-text': makeLazy(() =>
    import('../os-vendor/magicui/morphing-text.tsx').then(m => ({
      default: () => (
        <m.MorphingText texts={['Craft', 'Animate', 'Deploy']} className="!h-12 !text-3xl text-sky-300" />
      )
    }))
  ),
  'magicui:neon-gradient-card': makeLazy(() =>
    import('../os-vendor/magicui/neon-gradient-card.tsx').then(m => ({
      default: () => (
        <m.NeonGradientCard className="w-52 p-3 text-center">
          <div className="text-sm font-extrabold text-sky-200">Neon Card</div>
          <div className="text-xs text-slate-400">Live animated glow</div>
        </m.NeonGradientCard>
      )
    }))
  ),
  'magicui:noise-texture': makeLazy(() =>
    import('../os-vendor/magicui/noise-texture.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950">
          <m.NoiseTexture opacity={0.25} />
          <span className="relative z-10 text-sm font-bold text-slate-100">Noise Texture</span>
        </div>
      )
    }))
  ),
  'magicui:orbiting-circles': makeLazy(() =>
    import('../os-vendor/magicui/orbiting-circles.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden">
          <span className="text-xs font-bold text-sky-300">HUB</span>
          <m.OrbitingCircles radius={44} iconSize={20} duration={10}>
            <span className="w-3 h-3 rounded-full bg-sky-400" />
            <span className="w-3 h-3 rounded-full bg-indigo-400" />
            <span className="w-3 h-3 rounded-full bg-emerald-400" />
          </m.OrbitingCircles>
        </div>
      )
    }))
  ),
  'magicui:particles': makeLazy(() =>
    import('../os-vendor/magicui/particles.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Particles className="absolute inset-0" quantity={45} ease={80} color="#38bdf8" refresh />
          <span className="relative z-10 text-sm font-bold text-slate-100">Particles</span>
        </div>
      )
    }))
  ),
  'magicui:pixel-image': makeLazy(() =>
    import('../os-vendor/magicui/pixel-image.tsx').then(m => ({
      default: () => (
        <div className="w-28 h-28 overflow-hidden rounded-xl">
          <m.PixelImage src={sample3} grid="6x4" />
        </div>
      )
    }))
  ),
  'magicui:android': makeLazy(() =>
    import('../os-vendor/magicui/android.tsx').then(m => ({
      default: () => <m.Android className="h-32 w-auto" src={sample4} />
    }))
  ),
  'aceternity:3d-pin': makeLazy(() =>
    import('../os-vendor/aceternity/3d-pin.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.PinContainer title="Live Pin" href="#">
            <div className="w-40 p-2 text-slate-100">
              <div className="text-sm font-bold text-sky-300">3D Pin Card</div>
              <div className="text-xs text-slate-400 mt-1">Hover to lift pin</div>
            </div>
          </m.PinContainer>
        </div>
      )
    }))
  ),
  'aceternity:animated-tooltip': makeLazy(() =>
    import('../os-vendor/aceternity/animated-tooltip.tsx').then(m => ({
      default: () => (
        <div className="flex items-center justify-center pt-4">
          <m.AnimatedTooltip
            items={[
              { id: 1, name: 'Areeb', designation: 'Builder', image: sample3 },
              { id: 2, name: 'Maya', designation: 'Motion', image: sample4 },
              { id: 3, name: 'Devon', designation: 'Design', image: sample5 }
            ]}
          />
        </div>
      )
    }))
  ),
  'aceternity:background-boxes': makeLazy(() =>
    import('../os-vendor/aceternity/background-boxes.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Boxes />
          <span className="pointer-events-none relative z-20 text-sm font-bold text-slate-100 bg-slate-950/60 px-2 py-0.5 rounded">Boxes Grid</span>
        </div>
      )
    }))
  ),
  'aceternity:background-gradient-animation': makeLazy(() =>
    import('../os-vendor/aceternity/background-gradient-animation.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg">
          <m.BackgroundGradientAnimation containerClassName="!h-32 !w-full">
            <div className="absolute inset-0 z-10 flex items-center justify-center text-sm font-bold text-white">
              Fluid Gradient
            </div>
          </m.BackgroundGradientAnimation>
        </div>
      )
    }))
  ),
  'aceternity:card-hover-effect': makeLazy(() =>
    import('../os-vendor/aceternity/card-hover-effect.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.HoverEffect
            className="!grid-cols-2 !py-0 !gap-2"
            items={[
              { title: 'Fast', description: 'Vite live build', link: '#' },
              { title: 'Clean', description: 'No redirects', link: '#' }
            ]}
          />
        </div>
      )
    }))
  ),
  'aceternity:dotted-glow-background': makeLazy(() =>
    import('../os-vendor/aceternity/dotted-glow-background.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.DottedGlowBackground className="pointer-events-none" opacity={0.9} color="#38bdf8" glowColor="#818cf8" />
          <span className="relative z-10 text-sm font-bold text-slate-100">Dotted Glow</span>
        </div>
      )
    }))
  ),
  'aceternity:encrypted-text': makeLazy(() =>
    import('../os-vendor/aceternity/encrypted-text.tsx').then(m => ({
      default: () => (
        <m.EncryptedText
          text="ACCESS GRANTED"
          className="text-lg font-mono font-bold text-emerald-300"
        />
      )
    }))
  ),
  'motion-primitives:animated-background': makeLazy(() =>
    import('../os-vendor/motion-primitives/animated-background.tsx').then(m => ({
      default: () => (
        <div className="flex rounded-lg bg-slate-900 p-1 border border-slate-700/60">
          <m.AnimatedBackground defaultValue="Design" className="rounded-md bg-sky-500/25 border border-sky-400/40" transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}>
            {['Design', 'Motion', 'Code'].map(tab => (
              <button key={tab} data-id={tab} type="button" className="px-3 py-1 text-xs font-semibold text-slate-100 bg-transparent border-0 cursor-pointer">
                {tab}
              </button>
            ))}
          </m.AnimatedBackground>
        </div>
      )
    }))
  ),
  'motion-primitives:progressive-blur': makeLazy(() =>
    import('../os-vendor/motion-primitives/progressive-blur.tsx').then(m => ({
      default: () => (
        <div className="relative h-28 w-56 overflow-hidden rounded-xl border border-slate-700">
          <img src={sample6} alt="Progressive blur sample" className="h-full w-full object-cover" />
          <m.ProgressiveBlur className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full" blurIntensity={1.6} />
          <span className="absolute bottom-2 left-3 z-10 text-xs font-bold text-white">Progressive Blur</span>
        </div>
      )
    }))
  ),
  'motion-primitives:text-morph': makeLazy(() =>
    import('../os-vendor/motion-primitives/text-morph.tsx').then(m => ({
      default: () => <TextMorphDemo Comp={m.TextMorph} />
    }))
  ),
  'motion-primitives:transition-panel': makeLazy(() =>
    import('../os-vendor/motion-primitives/transition-panel.tsx').then(m => ({
      default: () => <TransitionPanelDemo Comp={m.TransitionPanel} />
    }))
  ),
  'motion-primitives:scroll-progress': makeLazy(() =>
    import('../os-vendor/motion-primitives/scroll-progress.tsx').then(m => ({
      default: () => (
        <div className="w-56 flex flex-col gap-2">
          <span className="text-xs text-slate-400">Page Scroll Indicator</span>
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <m.ScrollProgress className="relative h-full bg-gradient-to-r from-sky-400 to-indigo-400" />
          </div>
        </div>
      )
    }))
  ),
  'eldoraui:dock-text': makeLazy(() =>
    import('../os-vendor/eldoraui/dock-text.tsx').then(m => ({
      default: () => <m.default text="DOCK TEXT" className="!text-2xl text-sky-300" />
    }))
  ),
  'eldoraui:font-weight-text': makeLazy(() =>
    import('../os-vendor/eldoraui/font-weight-text.tsx').then(m => ({
      default: () => <m.FontWeightText text="Hover Weight" className="!text-2xl text-slate-100" />
    }))
  ),
  'eldoraui:gradual-spacing-text': makeLazy(() =>
    import('../os-vendor/eldoraui/gradual-spacing-text.tsx').then(m => ({
      default: () => (
        <m.GradualSpacingText text="Spacing Live" className="!text-2xl !md:text-2xl !lg:text-2xl !xl:text-2xl text-sky-300" />
      )
    }))
  ),
  'eldoraui:live-button': makeLazy(() =>
    import('../os-vendor/eldoraui/live-button.tsx').then(m => ({
      default: () => <m.default text="Live Now" url="#" />
    }))
  ),
  'eldoraui:multi-direction-slide-text': makeLazy(() =>
    import('../os-vendor/eldoraui/multi-direction-slide-text.tsx').then(m => ({
      default: () => (
        <m.MultiDirectionSlideText
          textLeft="Multi Slide"
          textRight="Live Motion"
          className="!text-xl !md:text-xl !lg:text-xl !xl:text-xl text-sky-300"
        />
      )
    }))
  ),
  'eldoraui:ripple-bg': makeLazy(() =>
    import('../os-vendor/eldoraui/ripple-bg.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Ripple mainCircleSize={64} mainCircleOpacity={0.28} numCircles={5} />
          <span className="relative z-10 text-xs font-bold text-sky-200">Ripple Field</span>
        </div>
      )
    }))
  ),
  'eldoraui:scale-letter-text': makeLazy(() =>
    import('../os-vendor/eldoraui/scale-letter-text.tsx').then(m => ({
      default: () => <m.default text="SCALE LIVE" className="!text-2xl text-sky-300" />
    }))
  ),
  'cult-ui:cosmic-button': makeLazy(() =>
    import('../os-vendor/cult-ui/cosmic-button.tsx').then(m => ({
      default: () => <m.CosmicButton as="button">Cosmic Action</m.CosmicButton>
    }))
  ),
  'cult-ui:bg-animated-fractal-dot-grid': makeLazy(() =>
    import('../os-vendor/cult-ui/bg-animated-fractal-dot-grid.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.FractalDotGrid dotSize={3} dotSpacing={18} dotOpacity={0.45} waveIntensity={18} enableMouseGlow />
          <span className="relative z-10 text-xs font-bold text-sky-200">Fractal Dot Grid</span>
        </div>
      )
    }))
  ),
  'cult-ui:canvas-fractal-grid': makeLazy(() =>
    import('../os-vendor/cult-ui/canvas-fractal-grid.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.CanvasFractalGrid dotSize={2} dotSpacing={16} dotOpacity={0.5} enableMouseGlow={false} />
          <span className="relative z-10 text-xs font-bold text-sky-200">Canvas Fractal</span>
        </div>
      )
    }))
  ),
  'cult-ui:distorted-glass': makeLazy(() =>
    import('../os-vendor/cult-ui/distorted-glass.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-xl border border-slate-700/60 bg-gradient-to-br from-sky-500/25 via-indigo-500/20 to-emerald-500/20">
          <m.DistortedGlass className="absolute inset-0" />
          <span className="relative z-10 text-xs font-bold text-white">Distorted Glass</span>
        </div>
      )
    }))
  ),

  // === BATCH 4: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (137 TOTAL) ===
  'magicui:ripple-button': makeLazy(() =>
    import('../os-vendor/magicui/ripple-button.tsx').then(m => ({
      default: () => (
        <m.RippleButton rippleColor="#38bdf8" className="border-sky-400/40 bg-slate-900 text-slate-100 text-xs">
          Click for Ripple
        </m.RippleButton>
      )
    }))
  ),
  'magicui:ripple': makeLazy(() =>
    import('../os-vendor/magicui/ripple.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Ripple mainCircleSize={56} mainCircleOpacity={0.28} numCircles={5} />
          <span className="relative z-10 text-xs font-bold text-sky-200">Ripple</span>
        </div>
      )
    }))
  ),
  'magicui:shine-border': makeLazy(() =>
    import('../os-vendor/magicui/shine-border.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-24 w-52 items-center justify-center overflow-hidden rounded-xl bg-slate-900/90 border border-slate-700/60">
          <m.ShineBorder shineColor={['#38bdf8', '#818cf8', '#f472b6']} />
          <span className="relative z-10 text-sm font-bold text-slate-100">Shine Border</span>
        </div>
      )
    }))
  ),
  'magicui:spinning-text': makeLazy(() =>
    import('../os-vendor/magicui/spinning-text.tsx').then(m => ({
      default: () => (
        <m.SpinningText radius={4} fontSize={0.85} duration={8} className="font-bold text-sky-300">
          {'animate • build • ship • '}
        </m.SpinningText>
      )
    }))
  ),
  'magicui:striped-pattern': makeLazy(() =>
    import('../os-vendor/magicui/striped-pattern.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.StripedPattern className="stroke-sky-400/25 [mask-image:radial-gradient(120px_circle_at_center,white,transparent)]" />
          <span className="relative z-10 text-sm font-bold text-slate-100">Striped Pattern</span>
        </div>
      )
    }))
  ),
  'magicui:terminal': makeLazy(() =>
    import('../os-vendor/magicui/terminal.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.Terminal className="!max-h-32 !max-w-full bg-slate-950 border-slate-700 text-xs">
            <m.TypingAnimation className="text-sky-300">$ npm run build</m.TypingAnimation>
            <m.AnimatedSpan className="text-emerald-400">✓ Compiled cleanly</m.AnimatedSpan>
            <m.AnimatedSpan className="text-slate-300">Ready on localhost</m.AnimatedSpan>
          </m.Terminal>
        </div>
      )
    }))
  ),
  'magicui:text-3d-flip': makeLazy(() =>
    import('../os-vendor/magicui/text-3d-flip.tsx').then(m => ({
      default: () => (
        <m.default className="text-xl font-extrabold text-sky-300">3D Flip Text</m.default>
      )
    }))
  ),
  'magicui:text-animate': makeLazy(() =>
    import('../os-vendor/magicui/text-animate.tsx').then(m => ({
      default: () => (
        <m.TextAnimate animation="blurInUp" by="character" once={false} className="text-xl font-extrabold text-slate-100">
          Text Animate
        </m.TextAnimate>
      )
    }))
  ),
  'magicui:warp-background': makeLazy(() =>
    import('../os-vendor/magicui/warp-background.tsx').then(m => ({
      default: () => (
        <div className="w-full h-32 overflow-hidden rounded-lg">
          <m.WarpBackground className="!p-4 h-32 flex items-center justify-center border-slate-700 bg-slate-950">
            <span className="relative z-10 text-sm font-bold text-sky-200">Warp Space</span>
          </m.WarpBackground>
        </div>
      )
    }))
  ),
  'magicui:floating-3d-particles': makeLazy(() =>
    import('../os-vendor/magicui/floating-3d-particles.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Floating3DParticles className="absolute inset-0" />
          <span className="relative z-10 text-xs font-bold text-sky-200">3D Particles</span>
        </div>
      )
    }))
  ),
  'magicui:lens': makeLazy(() =>
    import('../os-vendor/magicui/lens.tsx').then(m => ({
      default: () => (
        <m.Lens zoomFactor={1.7} lensSize={80}>
          <img src={sample3} alt="Lens preview" className="h-24 w-44 rounded-lg object-cover" />
        </m.Lens>
      )
    }))
  ),
  'magicui:safari': makeLazy(() =>
    import('../os-vendor/magicui/safari.tsx').then(m => ({
      default: () => <m.Safari url="syedareeb06.github.io/animations" imageSrc={sample6} className="h-28 w-auto" />
    }))
  ),
  'magicui:iphone': makeLazy(() =>
    import('../os-vendor/magicui/iphone.tsx').then(m => ({
      default: () => <m.Iphone src={sample4} className="h-32 w-auto" />
    }))
  ),
  'magicui:dither': makeLazy(() =>
    import('../os-vendor/magicui/dither.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Dither className="h-full w-full" />
          <span className="relative z-10 text-xs font-bold text-white bg-slate-950/70 px-2 py-0.5 rounded">Dither</span>
        </div>
      )
    }))
  ),
  'aceternity:evervault-card': makeLazy(() =>
    import('../os-vendor/aceternity/evervault-card.tsx').then(m => ({
      default: () => (
        <div className="h-32 w-52">
          <m.EvervaultCard text="hover" className="!p-0" />
        </div>
      )
    }))
  ),
  'aceternity:glare-card': makeLazy(() =>
    import('../os-vendor/aceternity/glare-card.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.GlareCard className="flex flex-col items-center justify-center p-4 !w-52 !aspect-video">
            <span className="text-sm font-bold text-white">Glare Card</span>
            <span className="text-xs text-slate-300">Hover foil effect</span>
          </m.GlareCard>
        </div>
      )
    }))
  ),
  'aceternity:glowing-stars': makeLazy(() =>
    import('../os-vendor/aceternity/glowing-stars.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.GlowingStarsBackgroundCard className="!max-h-32 !p-3">
            <m.GlowingStarsTitle className="!text-sm">Glowing Stars</m.GlowingStarsTitle>
          </m.GlowingStarsBackgroundCard>
        </div>
      )
    }))
  ),
  'aceternity:hero-highlight': makeLazy(() =>
    import('../os-vendor/aceternity/hero-highlight.tsx').then(m => ({
      default: () => (
        <m.HeroHighlight containerClassName="!h-32 !min-h-0 rounded-lg bg-slate-950">
          <span className="text-sm font-bold text-slate-100">
            Built to <m.Highlight className="text-white">stand out</m.Highlight>
          </span>
        </m.HeroHighlight>
      )
    }))
  ),
  'aceternity:image-generation-loader': makeLazy(() =>
    import('../os-vendor/aceternity/image-generation-loader.tsx').then(m => ({
      default: () => (
        <div className="h-28 w-44 overflow-hidden rounded-xl">
          <m.ImageGenerationLoader />
        </div>
      )
    }))
  ),
  'aceternity:infinite-moving-cards': makeLazy(() =>
    import('../os-vendor/aceternity/infinite-moving-cards.tsx').then(m => ({
      default: () => (
        <div className="w-full overflow-hidden">
          <m.InfiniteMovingCards
            speed="fast"
            direction="left"
            items={[
              { quote: 'Zero redirects, all live.', name: 'Studio', title: 'UI' },
              { quote: 'Fast Vite bundling.', name: 'Core', title: 'Dev' },
              { quote: 'Clean zip downloads.', name: 'Pack', title: 'Kit' }
            ]}
          />
        </div>
      )
    }))
  ),
  'aceternity:lamp': makeLazy(() =>
    import('../os-vendor/aceternity/lamp.tsx').then(m => ({
      default: () => (
        <div className="w-full h-32 overflow-hidden rounded-lg">
          <m.LampContainer className="!min-h-0 !h-32">
            <span className="text-sm font-bold text-sky-100">Lamp Glow</span>
          </m.LampContainer>
        </div>
      )
    }))
  ),
  'aceternity:bento-grid': makeLazy(() =>
    import('../os-vendor/aceternity/bento-grid.tsx').then(m => ({
      default: () => (
        <m.BentoGrid className="!grid-cols-2 !gap-2 w-full">
          <m.BentoGridItem title="Motion" description="Live physics" className="!p-2.5 !space-y-1 bg-slate-900 border-slate-700" />
          <m.BentoGridItem title="Shaders" description="WebGL ready" className="!p-2.5 !space-y-1 bg-slate-900 border-slate-700" />
        </m.BentoGrid>
      )
    }))
  ),
  'aceternity:focus-cards': makeLazy(() =>
    import('../os-vendor/aceternity/focus-cards.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.FocusCards
            cards={[
              { title: 'Aurora', src: sample3 },
              { title: 'Prism', src: sample4 },
              { title: 'Wave', src: sample5 }
            ]}
          />
        </div>
      )
    }))
  ),
  'eldoraui:word-pull-up-text': makeLazy(() =>
    import('../os-vendor/eldoraui/word-pull-up-text.tsx').then(m => ({
      default: () => (
        <m.WordPullUpText text="Word Pull Up" className="!text-xl !md:text-xl !lg:text-xl !xl:text-xl text-sky-300" />
      )
    }))
  ),
  'eldoraui:seperate-away-text': makeLazy(() =>
    import('../os-vendor/eldoraui/seperate-away-text.tsx').then(m => ({
      default: () => (
        <m.SeparateAwayText textLeft="SPLIT" textRight="LIVE" className="!text-xl !md:text-xl !lg:text-xl !xl:text-xl text-slate-100" />
      )
    }))
  ),
  'eldoraui:clerk-otp': makeLazy(() =>
    import('../os-vendor/eldoraui/clerk-otp.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'eldoraui:pricing': makeLazy(() =>
    import('../os-vendor/eldoraui/pricing.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <m.PricingSection />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-loading': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-loading.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-context-meter': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-context-meter.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-chat': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-chat.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:action-search-bar': makeLazy(() =>
    import('../os-vendor/kokonutui/action-search-bar.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.75] origin-top-left w-[133%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:bg-animated-gradient': makeLazy(() =>
    import('../os-vendor/cult-ui/bg-animated-gradient.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg">
          <m.GradientAnimation
            animationDuration={6}
            gradients={[
              { centerX: 25, centerY: 35, stops: [{ color: '#38bdf8', position: 0 }, { color: '#0f172a', position: 70 }] },
              { centerX: 75, centerY: 65, stops: [{ color: '#818cf8', position: 0 }, { color: '#0f172a', position: 70 }] }
            ]}
          />
          <span className="absolute inset-0 z-10 flex items-center justify-center text-xs font-bold text-white">Animated Gradient</span>
        </div>
      )
    }))
  ),
  'cult-ui:circuit-board': makeLazy(() =>
    import('../os-vendor/cult-ui/circuit-board.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.CircuitBoard className="absolute inset-0" />
          <span className="relative z-10 text-xs font-bold text-sky-200 bg-slate-950/75 px-2 py-0.5 rounded">Circuit Board</span>
        </div>
      )
    }))
  ),
  'cult-ui:code-block': makeLazy(() =>
    import('../os-vendor/cult-ui/code-block.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.CodeBlock code={`const live = true;\nconsole.log("Ready!");`} language="ts" />
        </div>
      )
    }))
  ),
  'cult-ui:edge-blur': makeLazy(() =>
    import('../os-vendor/cult-ui/edge-blur.tsx').then(m => ({
      default: () => (
        <div className="relative h-28 w-56 overflow-hidden rounded-xl border border-slate-700">
          <img src={sample5} alt="Edge blur sample" className="h-full w-full object-cover" />
          <m.EdgeBlur />
          <span className="absolute inset-0 z-10 flex items-center justify-center text-xs font-bold text-white">Edge Blur</span>
        </div>
      )
    }))
  ),

  // === BATCH 5: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (172 TOTAL / 504 LIVE!) ===
  'magicui:backlight': makeLazy(() =>
    import('../os-vendor/magicui/backlight.tsx').then(m => ({
      default: () => (
        <m.Backlight blur={16}>
          <img src={sample3} alt="Backlight preview" className="h-20 w-36 rounded-lg object-cover" />
        </m.Backlight>
      )
    }))
  ),
  'magicui:progressive-blur': makeLazy(() =>
    import('../os-vendor/magicui/progressive-blur.tsx').then(m => ({
      default: () => (
        <div className="relative h-28 w-56 overflow-hidden rounded-xl border border-slate-700">
          <img src={sample4} alt="Progressive blur" className="h-full w-full object-cover" />
          <m.ProgressiveBlur height="55%" position="bottom" />
          <span className="absolute bottom-2 left-3 z-10 text-xs font-bold text-white">Progressive Blur</span>
        </div>
      )
    }))
  ),
  'magicui:scroll-progress': makeLazy(() =>
    import('../os-vendor/magicui/scroll-progress.tsx').then(m => ({
      default: () => (
        <div className="w-56 flex flex-col gap-2">
          <span className="text-xs text-slate-400">Live Scroll Bar</span>
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <m.ScrollProgress className="!relative !inset-auto !h-full" />
          </div>
        </div>
      )
    }))
  ),
  'magicui:scroll-based-velocity': makeLazy(() =>
    import('../os-vendor/magicui/scroll-based-velocity.tsx').then(m => ({
      default: () => (
        <div className="w-full overflow-hidden">
          <m.ScrollVelocityContainer>
            <m.ScrollVelocityRow baseVelocity={6} direction={1} className="text-sm font-extrabold text-sky-300">
              LIVE MOTION · ZERO REDIRECTS ·
            </m.ScrollVelocityRow>
          </m.ScrollVelocityContainer>
        </div>
      )
    }))
  ),
  'magicui:animated-beam': makeLazy(() =>
    import('../os-vendor/magicui/animated-beam.tsx').then(m => ({
      default: () => <AnimatedBeamDemo Beam={m.AnimatedBeam} />
    }))
  ),
  'aceternity:3d-marquee': makeLazy(() =>
    import('../os-vendor/aceternity/3d-marquee.tsx').then(m => ({
      default: () => (
        <div className="w-full h-32 overflow-hidden rounded-lg">
          <m.ThreeDMarquee
            className="!h-32"
            images={[sample3, sample4, sample5, sample6, sample3, sample4, sample5, sample6]}
          />
        </div>
      )
    }))
  ),
  'aceternity:canvas-text': makeLazy(() =>
    import('../os-vendor/aceternity/canvas-text.tsx').then(m => ({
      default: () => (
        <m.CanvasText text="LIVE CANVAS" className="text-2xl font-extrabold" />
      )
    }))
  ),
  'aceternity:cloud-shader': makeLazy(() =>
    import('../os-vendor/aceternity/cloud-shader.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.CloudShader className="h-full w-full" />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-bold text-white">Cloud Shader</span>
        </div>
      )
    }))
  ),
  'aceternity:direction-aware-hover': makeLazy(() =>
    import('../os-vendor/aceternity/direction-aware-hover.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.DirectionAwareHover imageUrl={sample5} className="!h-32 !w-52">
            <p className="font-bold text-sm m-0">Direction Hover</p>
          </m.DirectionAwareHover>
        </div>
      )
    }))
  ),
  'aceternity:gooey-input': makeLazy(() =>
    import('../os-vendor/aceternity/gooey-input.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.GooeyInput />
        </div>
      )
    }))
  ),
  'aceternity:layout-text-flip': makeLazy(() =>
    import('../os-vendor/aceternity/layout-text-flip.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.LayoutTextFlip text="Ship " words={['Fast', 'Live', 'Clean']} />
        </div>
      )
    }))
  ),
  'aceternity:liquid-glass': makeLazy(() =>
    import('../os-vendor/aceternity/liquid-glass.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-sky-500/30 via-indigo-500/30 to-emerald-500/20">
          <m.LiquidGlass>
            <span className="px-4 py-2 text-xs font-bold text-white block">Liquid Glass</span>
          </m.LiquidGlass>
        </div>
      )
    }))
  ),
  'aceternity:loader': makeLazy(() =>
    import('../os-vendor/aceternity/loader.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-5">
          <m.LoaderOne />
          <m.LoaderTwo />
          <m.LoaderFour text="Loading..." />
        </div>
      )
    }))
  ),
  'aceternity:magnetic-button': makeLazy(() =>
    import('../os-vendor/aceternity/magnetic-button.tsx').then(m => ({
      default: () => (
        <m.MagneticButton>
          <span className="rounded-full bg-sky-400 px-5 py-2 text-xs font-bold text-slate-950 block">Magnetic</span>
        </m.MagneticButton>
      )
    }))
  ),
  'aceternity:moving-border': makeLazy(() =>
    import('../os-vendor/aceternity/moving-border.tsx').then(m => ({
      default: () => (
        <m.Button borderRadius="1rem" className="bg-slate-900 text-sky-200 border-slate-700 text-xs font-bold px-4 py-2">
          Moving Border
        </m.Button>
      )
    }))
  ),
  'eldoraui:cta': makeLazy(() =>
    import('../os-vendor/eldoraui/cta.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.45] origin-top-left w-[222%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'eldoraui:ipad': makeLazy(() =>
    import('../os-vendor/eldoraui/ipad.tsx').then(m => ({
      default: () => <m.Ipad src={sample3} className="h-28 w-auto" />
    }))
  ),
  'eldoraui:iphone-17-pro': makeLazy(() =>
    import('../os-vendor/eldoraui/iphone-17-pro.tsx').then(m => ({
      default: () => <m.Iphone17Pro src={sample4} className="h-32 w-auto" />
    }))
  ),
  'eldoraui:macbook-pro': makeLazy(() =>
    import('../os-vendor/eldoraui/macbook-pro.tsx').then(m => ({
      default: () => <m.MacbookPro src={sample6} className="h-28 w-auto" />
    }))
  ),
  'eldoraui:safari-browser': makeLazy(() =>
    import('../os-vendor/eldoraui/safari-browser.tsx').then(m => ({
      default: () => <m.Safari url="syedareeb06.github.io" imageSrc={sample5} className="h-28 w-auto" />
    }))
  ),
  'eldoraui:svg-ripple-effect': makeLazy(() =>
    import('../os-vendor/eldoraui/svg-ripple-effect.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950 flex items-center justify-center">
          <m.default image={sample3} />
        </div>
      )
    }))
  ),
  'kokonutui:ai-model-selector': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-model-selector.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-reasoning': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-reasoning.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.82] origin-top-left w-[122%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-sources': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-sources.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-suggestions': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-suggestions.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-terminal': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-terminal.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.78] origin-top-left w-[128%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-citations': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-citations.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-memory': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-memory.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.78] origin-top-left w-[128%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:account-card': makeLazy(() =>
    import('../os-vendor/kokonutui/account-card.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.82] origin-top-left w-[122%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:apple-watch-ultra': makeLazy(() =>
    import('../os-vendor/cult-ui/apple-watch-ultra.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.55] origin-center">
          <m.AppleWatchUltra />
        </div>
      )
    }))
  ),
  'cult-ui:bg-image-texture': makeLazy(() =>
    import('../os-vendor/cult-ui/bg-image-texture.tsx').then(m => ({
      default: () => (
        <m.BackgroundImageTexture variant="grid-noise" className="h-28 w-56 rounded-xl flex items-center justify-center bg-slate-900">
          <span className="text-xs font-bold text-sky-200">Grid Texture</span>
        </m.BackgroundImageTexture>
      )
    }))
  ),
  'cult-ui:dock': makeLazy(() =>
    import('../os-vendor/cult-ui/dock.tsx').then(m => ({
      default: () => (
        <m.Dock>
          {['🏠', '✨', '📊', '⚙'].map((icon, i) => (
            <m.DockCard key={i}>
              <m.DockCardInner>
                <span className="text-lg">{icon}</span>
              </m.DockCardInner>
            </m.DockCard>
          ))}
        </m.Dock>
      )
    }))
  ),
  'cult-ui:grid-beam': makeLazy(() =>
    import('../os-vendor/cult-ui/grid-beam.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.GridBeam className="h-full w-full flex items-center justify-center">
            <span className="relative z-10 text-xs font-bold text-sky-200">Grid Beam</span>
          </m.GridBeam>
        </div>
      )
    }))
  ),
  'cult-ui:minimal-card': makeLazy(() =>
    import('../os-vendor/cult-ui/minimal-card.tsx').then(m => ({
      default: () => (
        <m.default className="w-52 p-3 text-slate-100 bg-slate-900 border-slate-700">
          <div className="text-sm font-bold text-sky-300">Minimal Card</div>
          <div className="text-xs text-slate-400 mt-1">Soft rounded surface</div>
        </m.default>
      )
    }))
  ),
  'cult-ui:neumorph-button': makeLazy(() =>
    import('../os-vendor/cult-ui/neumorph-button.tsx').then(m => ({
      default: () => <m.default intent="primary" size="small">Neumorph</m.default>
    }))
  ),

  // === BATCH 6: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (207 TOTAL / 539 LIVE!) ===
  'aceternity:chromatic-image': makeLazy(() =>
    import('../os-vendor/aceternity/chromatic-image.tsx').then(m => ({
      default: () => (
        <div className="w-44 h-28 overflow-hidden rounded-xl">
          <m.ChromaticImage src={sample3} alt="Chromatic sample" className="w-full h-full object-cover" />
        </div>
      )
    }))
  ),
  'aceternity:noise-background': makeLazy(() =>
    import('../os-vendor/aceternity/noise-background.tsx').then(m => ({
      default: () => (
        <m.NoiseBackground containerClassName="w-56 p-3 rounded-xl">
          <span className="text-xs font-bold text-slate-100 block text-center">Noise Background</span>
        </m.NoiseBackground>
      )
    }))
  ),
  'aceternity:raindrop-shader': makeLazy(() =>
    import('../os-vendor/aceternity/raindrop-shader.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.RaindropShader className="h-full w-full" />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs font-bold text-sky-100">Raindrop Shader</span>
        </div>
      )
    }))
  ),
  'aceternity:pointer-highlight': makeLazy(() =>
    import('../os-vendor/aceternity/pointer-highlight.tsx').then(m => ({
      default: () => (
        <div className="text-base font-bold text-slate-100">
          Make it <m.PointerHighlight><span className="px-1 text-sky-300">stand out</span></m.PointerHighlight>
        </div>
      )
    }))
  ),
  'aceternity:placeholders-and-vanish-input': makeLazy(() =>
    import('../os-vendor/aceternity/placeholders-and-vanish-input.tsx').then(m => ({
      default: () => (
        <div className="w-56 scale-90 origin-center">
          <m.PlaceholdersAndVanishInput
            placeholders={['Search animations...', 'Try Aurora Text...', 'Ask anything...']}
            onChange={() => {}}
            onSubmit={e => e.preventDefault()}
          />
        </div>
      )
    }))
  ),
  'aceternity:multi-step-loader': makeLazy(() =>
    import('../os-vendor/aceternity/multi-step-loader.tsx').then(m => ({
      default: () => <MultiStepLoaderDemo Loader={m.MultiStepLoader} />
    }))
  ),
  'aceternity:dither-shader': makeLazy(() =>
    import('../os-vendor/aceternity/dither-shader.tsx').then(m => ({
      default: () => (
        <div className="h-28 w-44 overflow-hidden rounded-xl">
          <m.DitherShader src={sample4} gridSize={3} ditherMode="bayer" className="w-full h-full" />
        </div>
      )
    }))
  ),
  'aceternity:meteors': makeLazy(() =>
    import('../os-vendor/aceternity/meteors.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Meteors number={14} />
          <span className="relative z-10 text-sm font-bold text-sky-100">Meteors</span>
        </div>
      )
    }))
  ),
  'aceternity:notch': makeLazy(() =>
    import('../os-vendor/aceternity/notch.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center flex items-center justify-center min-h-[56px]">
          <m.Notch
            className="static!"
            offset={0}
            items={[
              { id: 'mode', label: 'Mode', defaultValue: 'live', options: [{ id: 'live', label: 'Live' }, { id: 'code', label: 'Code' }] },
              { id: 'fps', label: 'FPS', defaultValue: '60', options: [{ id: '60', label: '60' }, { id: '120', label: '120' }] }
            ]}
          />
        </div>
      )
    }))
  ),
  'eldoraui:animated-list': makeLazy(() =>
    import('../os-vendor/eldoraui/animated-list.tsx').then(m => ({
      default: () => (
        <div className="w-56 h-32 overflow-hidden">
          <m.AnimatedList delay={1400}>
            {['UI Compiled', 'Motion Ready', 'Zip Bundled'].map(label => (
              <div key={label} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-sky-200">
                ✓ {label}
              </div>
            ))}
          </m.AnimatedList>
        </div>
      )
    }))
  ),
  'eldoraui:logo-cloud-02': makeLazy(() =>
    import('../os-vendor/eldoraui/logo-cloud-02.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.52] origin-top-left w-[192%]">
            <m.LogoCloud02 />
          </div>
        </div>
      )
    }))
  ),
  'eldoraui:testimonal-03': makeLazy(() =>
    import('../os-vendor/eldoraui/testimonal-03.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <m.TestimonialGridSection />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:activity-terrain': makeLazy(() =>
    import('../os-vendor/kokonutui/activity-terrain.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-agent-lanes': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-agent-lanes.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.65] origin-top-left w-[153%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-attachment': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-attachment.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-85 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-autocomplete': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-autocomplete.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-85 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-branches': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-branches.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-checkout': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-checkout.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.7] origin-top-left w-[142%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-checkpoint': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-checkpoint.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-85 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-code-run': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-code-run.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-diff-review': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-diff-review.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.68] origin-top-left w-[147%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-file-tree': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-file-tree.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.78] origin-top-left w-[128%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-handoff': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-handoff.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.75] origin-top-left w-[133%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-plan': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-plan.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.75] origin-top-left w-[133%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-text-loading': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-text-loading.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:ai-tool-calls': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-tool-calls.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.78] origin-top-left w-[128%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-voice': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-voice.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'cult-ui:analytics-chart': makeLazy(() =>
    import('../os-vendor/cult-ui/analytics-chart.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.65] origin-top-left w-[153%]">
            <m.AnalyticsLineChart />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:apple-iphone-17-pro': makeLazy(() =>
    import('../os-vendor/cult-ui/apple-iphone-17-pro.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.38] origin-center">
          <m.IPhone17ProMax />
        </div>
      )
    }))
  ),
  'cult-ui:collab-avatar': makeLazy(() =>
    import('../os-vendor/cult-ui/collab-avatar.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-3">
          <m.CollabAvatar name="Areeb Affan" color="#38bdf8" />
          <m.CollabAvatar name="Studio Lead" color="#818cf8" />
          <m.CollabAvatar name="UI Core" color="#34d399" />
        </div>
      )
    }))
  ),
  'cult-ui:dynamic-island': makeLazy(() =>
    import('../os-vendor/cult-ui/dynamic-island.tsx').then(m => ({
      default: () => (
        <m.DynamicIslandProvider initialSize="default">
          <m.DynamicIsland id="os-di-demo">
            <m.DynamicTitle className="text-white text-xs px-3">Live Island</m.DynamicTitle>
          </m.DynamicIsland>
        </m.DynamicIslandProvider>
      )
    }))
  ),
  'cult-ui:neumorph-eyebrow': makeLazy(() =>
    import('../os-vendor/cult-ui/neumorph-eyebrow.tsx').then(m => ({
      default: () => <m.NeumorphEyebrow intent="primary">LIVE PREVIEW</m.NeumorphEyebrow>
    }))
  ),
  'cult-ui:rolling-number': makeLazy(() =>
    import('../os-vendor/cult-ui/rolling-number.tsx').then(m => ({
      default: () => <RollingNumDemo Comp={m.RollingNumber} />
    }))
  ),
  'cult-ui:shift-card': makeLazy(() =>
    import('../os-vendor/cult-ui/shift-card.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.default
            topContent={<div className="text-xs font-bold text-sky-300">Shift Card</div>}
            middleContent={<div className="text-[11px] text-slate-300">Hover to reveal</div>}
            bottomContent={<div className="text-[11px] text-slate-400">Smooth live motion</div>}
          />
        </div>
      )
    }))
  ),
  'cult-ui:squiggle-arrow': makeLazy(() =>
    import('../os-vendor/cult-ui/squiggle-arrow.tsx').then(m => ({
      default: () => <m.default width={120} height={60} />
    }))
  ),

  // === BATCH 7: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (242 TOTAL / 574 LIVE!) ===
  'aceternity:shooting-stars': makeLazy(() =>
    import('../os-vendor/aceternity/shooting-stars.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.ShootingStars />
          <span className="relative z-10 text-sm font-bold text-sky-100">Shooting Stars</span>
        </div>
      )
    }))
  ),
  'aceternity:stars-background': makeLazy(() =>
    import('../os-vendor/aceternity/stars-background.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.StarsBackground />
          <span className="relative z-10 text-sm font-bold text-sky-100">Stars Field</span>
        </div>
      )
    }))
  ),
  'aceternity:spotlight-new': makeLazy(() =>
    import('../os-vendor/aceternity/spotlight-new.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.Spotlight />
          <span className="relative z-10 text-sm font-bold text-sky-100">Spotlight Beams</span>
        </div>
      )
    }))
  ),
  'aceternity:squiggly-text': makeLazy(() =>
    import('../os-vendor/aceternity/squiggly-text.tsx').then(m => ({
      default: () => (
        <m.SquigglyText className="text-2xl font-extrabold text-sky-300">
          Squiggly Live
        </m.SquigglyText>
      )
    }))
  ),
  'aceternity:stateful-button': makeLazy(() =>
    import('../os-vendor/aceternity/stateful-button.tsx').then(m => ({
      default: () => (
        <m.Button onClick={() => new Promise(r => setTimeout(r, 900))} className="text-xs">
          Click to Save
        </m.Button>
      )
    }))
  ),
  'aceternity:text-flipping-board': makeLazy(() =>
    import('../os-vendor/aceternity/text-flipping-board.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.TextFlippingBoard text="LIVE UI" />
        </div>
      )
    }))
  ),
  'aceternity:text-hover-effect': makeLazy(() =>
    import('../os-vendor/aceternity/text-hover-effect.tsx').then(m => ({
      default: () => (
        <div className="h-28 w-full flex items-center justify-center">
          <m.TextHoverEffect text="LIVE" />
        </div>
      )
    }))
  ),
  'aceternity:moving-line': makeLazy(() =>
    import('../os-vendor/aceternity/moving-line.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.55] origin-top-left w-[181%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:ascii-art': makeLazy(() =>
    import('../os-vendor/aceternity/ascii-art.tsx').then(m => ({
      default: () => (
        <div className="h-28 w-44 overflow-hidden rounded-lg flex items-center justify-center bg-slate-950">
          <m.AsciiArt src={sample3} resolution={42} color="#38bdf8" animated={false} className="w-full h-full" />
        </div>
      )
    }))
  ),
  'aceternity:images-slider': makeLazy(() =>
    import('../os-vendor/aceternity/images-slider.tsx').then(m => ({
      default: () => (
        <m.ImagesSlider className="!h-32 w-full rounded-lg" images={[sample3, sample4, sample5]}>
          <span className="relative z-50 text-xs font-bold text-white bg-slate-950/60 px-2.5 py-1 rounded-full">Live Slider</span>
        </m.ImagesSlider>
      )
    }))
  ),
  'kokonutui:apple-activity-card': makeLazy(() =>
    import('../os-vendor/kokonutui/apple-activity-card.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:attract-button': makeLazy(() =>
    import('../os-vendor/kokonutui/attract-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:avatar-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/avatar-picker.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:background-paths': makeLazy(() =>
    import('../os-vendor/kokonutui/background-paths.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <div className="scale-[0.42] origin-top-left w-[238%] h-[238%]">
            <m.default title="Paths Live" />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:balloon-text': makeLazy(() =>
    import('../os-vendor/kokonutui/balloon-text.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.BalloonText text="BALLOON" />
        </div>
      )
    }))
  ),
  'kokonutui:bell-button': makeLazy(() =>
    import('../os-vendor/kokonutui/bell-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:boarding-pass': makeLazy(() =>
    import('../os-vendor/kokonutui/boarding-pass.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.55] origin-top-left w-[181%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:break-glass-button': makeLazy(() =>
    import('../os-vendor/kokonutui/break-glass-button.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:card-flip': makeLazy(() =>
    import('../os-vendor/kokonutui/card-flip.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.65] origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:cart-button': makeLazy(() =>
    import('../os-vendor/kokonutui/cart-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:caustics-background': makeLazy(() =>
    import('../os-vendor/kokonutui/caustics-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:command-button': makeLazy(() =>
    import('../os-vendor/kokonutui/command-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:amount-pad': makeLazy(() =>
    import('../os-vendor/kokonutui/amount-pad.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.55] origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-translate': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-translate.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-todo': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-todo.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-send': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-send.tsx').then(m => ({
      default: () => (
        <div className="scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-tool-approval': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-tool-approval.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:stripe-bg-guides': makeLazy(() =>
    import('../os-vendor/cult-ui/stripe-bg-guides.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-950">
          <m.StripeBgGuides />
          <span className="relative z-10 text-xs font-bold text-sky-200">Stripe Guides</span>
        </div>
      )
    }))
  ),
  'cult-ui:text-animate': makeLazy(() =>
    import('../os-vendor/cult-ui/text-animate.tsx').then(m => ({
      default: () => (
        <m.default text="Animate Live" type="popIn" className="text-xl font-extrabold text-sky-300" />
      )
    }))
  ),
  'cult-ui:texture-card': makeLazy(() =>
    import('../os-vendor/cult-ui/texture-card.tsx').then(m => ({
      default: () => (
        <m.default className="w-52 p-4 text-center">
          <div className="text-sm font-bold text-sky-200">Texture Card</div>
          <div className="text-xs text-slate-400">Layered border depth</div>
        </m.default>
      )
    }))
  ),
  'cult-ui:texture-overlay': makeLazy(() =>
    import('../os-vendor/cult-ui/texture-overlay.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-sky-900 to-slate-950">
          <m.TextureOverlay texture="halftone" opacity={0.45} />
          <span className="relative z-10 text-xs font-bold text-white">Halftone Overlay</span>
        </div>
      )
    }))
  ),
  'cult-ui:mock-browser-window': makeLazy(() =>
    import('../os-vendor/cult-ui/mock-browser-window.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.BrowserWindow headerStyle="minimal" url="syedareeb06.github.io">
              <div className="p-4 text-xs text-slate-200 bg-slate-950">Live Browser Frame</div>
            </m.BrowserWindow>
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:organic-card-small': makeLazy(() =>
    import('../os-vendor/cult-ui/organic-card-small.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.5] origin-center">
          <m.OrganicCardSmall
            image={sample6}
            category="Motion"
            date="2026"
            title="Organic Live Card"
          />
        </div>
      )
    }))
  ),
  'eldoraui:logo-cloud': makeLazy(() =>
    import('../os-vendor/eldoraui/logo-cloud.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.52] origin-top-left w-[192%]">
            <m.CompanyShowcase />
          </div>
        </div>
      )
    }))
  ),
  'eldoraui:marquee': makeLazy(() =>
    import('../os-vendor/eldoraui/marquee.tsx').then(m => ({
      default: () => (
        <div className="w-full overflow-hidden">
          <m.Marquee pauseOnHover>
            {['React', 'Motion', 'Tailwind', 'Vite'].map(t => (
              <span key={t} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-sky-200">
                {t}
              </span>
            ))}
          </m.Marquee>
        </div>
      )
    }))
  ),

  // === BATCH 8: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (277 TOTAL / 609 LIVE!) ===
  'kokonutui:cradle-text': makeLazy(() =>
    import('../os-vendor/kokonutui/cradle-text.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:currency-transfer': makeLazy(() =>
    import('../os-vendor/kokonutui/currency-transfer.tsx').then(m => ({
      default: () => <div className="scale-[0.65] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:detent-dial': makeLazy(() =>
    import('../os-vendor/kokonutui/detent-dial.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:dot-field': makeLazy(() =>
    import('../os-vendor/kokonutui/dot-field.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:drape-background': makeLazy(() =>
    import('../os-vendor/kokonutui/drape-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:dynamic-text': makeLazy(() =>
    import('../os-vendor/kokonutui/dynamic-text.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:empty-state': makeLazy(() =>
    import('../os-vendor/kokonutui/empty-state.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.62] origin-top-left w-[161%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:extruded-text': makeLazy(() =>
    import('../os-vendor/kokonutui/extruded-text.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:file-upload': makeLazy(() =>
    import('../os-vendor/kokonutui/file-upload.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:flow-field': makeLazy(() =>
    import('../os-vendor/kokonutui/flow-field.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:glitch-text': makeLazy(() =>
    import('../os-vendor/kokonutui/glitch-text.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:halftone-background': makeLazy(() =>
    import('../os-vendor/kokonutui/halftone-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:helpful-rating': makeLazy(() =>
    import('../os-vendor/kokonutui/helpful-rating.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:hold-button': makeLazy(() =>
    import('../os-vendor/kokonutui/hold-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:ink-background': makeLazy(() =>
    import('../os-vendor/kokonutui/ink-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:ai-inline-edit': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-inline-edit.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-message-queue': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-message-queue.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-music': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-music.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.68] origin-top-left w-[147%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-order-status': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-order-status.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.68] origin-top-left w-[147%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'kokonutui:ai-redact': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-redact.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:text-reveal-card': makeLazy(() =>
    import('../os-vendor/aceternity/text-reveal-card.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.65] origin-center">
          <m.TextRevealCard text="Hover to reveal" revealText="Live compiled!" className="!w-full !p-4" />
        </div>
      )
    }))
  ),
  'aceternity:typewriter-effect': makeLazy(() =>
    import('../os-vendor/aceternity/typewriter-effect.tsx').then(m => ({
      default: () => (
        <m.TypewriterEffect
          className="!text-lg"
          words={[
            { text: 'Build' },
            { text: 'live' },
            { text: 'UI.', className: 'text-sky-400' }
          ]}
        />
      )
    }))
  ),
  'aceternity:wobble-card': makeLazy(() =>
    import('../os-vendor/aceternity/wobble-card.tsx').then(m => ({
      default: () => (
        <div className="w-56">
          <m.WobbleCard containerClassName="bg-indigo-900/90 !rounded-xl" className="!py-4 !px-4">
            <div className="text-sm font-bold text-white">Wobble Card</div>
            <div className="text-xs text-indigo-200">Move cursor over card</div>
          </m.WobbleCard>
        </div>
      )
    }))
  ),
  'aceternity:sticky-banner': makeLazy(() =>
    import('../os-vendor/aceternity/sticky-banner.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-90 origin-center">
          <m.StickyBanner className="!relative !min-h-0 bg-gradient-to-r from-sky-600 to-indigo-600 rounded-lg py-2 px-3">
            <span className="text-xs font-semibold text-white">609 Live Components Ready!</span>
          </m.StickyBanner>
        </div>
      )
    }))
  ),
  'aceternity:tooltip-card': makeLazy(() =>
    import('../os-vendor/aceternity/tooltip-card.tsx').then(m => ({
      default: () => (
        <div className="text-sm text-slate-200">
          Hover{' '}
          <m.Tooltip content={<span className="text-xs font-semibold">Live cursor tooltip card!</span>}>
            <span className="text-sky-300 font-bold underline cursor-pointer">this word</span>
          </m.Tooltip>
        </div>
      )
    }))
  ),
  'aceternity:pixelated-canvas': makeLazy(() =>
    import('../os-vendor/aceternity/pixelated-canvas.tsx').then(m => ({
      default: () => (
        <div className="h-28 w-44 overflow-hidden rounded-lg flex items-center justify-center bg-slate-950">
          <m.PixelatedCanvas src={sample5} width={176} height={112} cellSize={4} dotScale={0.85} interactive />
        </div>
      )
    }))
  ),
  'aceternity:svg-mask-effect': makeLazy(() =>
    import('../os-vendor/aceternity/svg-mask-effect.tsx').then(m => ({
      default: () => (
        <div className="w-full h-28 overflow-hidden rounded-lg">
          <m.MaskContainer
            revealText={<span className="text-sm font-bold text-slate-100">Revealed Live!</span>}
            className="!h-28 border border-slate-700"
          >
            <span className="text-sm font-bold text-sky-900">Hover mask area</span>
          </m.MaskContainer>
        </div>
      )
    }))
  ),
  'aceternity:tabs': makeLazy(() =>
    import('../os-vendor/aceternity/tabs.tsx').then(m => ({
      default: () => (
        <div className="w-full h-32 overflow-hidden">
          <m.Tabs
            containerClassName="!mb-2"
            tabClassName="!px-2.5 !py-1 text-xs text-slate-200"
            contentClassName="!mt-2"
            tabs={[
              { title: 'UI', value: 'ui', content: <div className="rounded-lg bg-slate-900 border border-slate-700 p-2 text-xs text-sky-200">UI Stack</div> },
              { title: 'FX', value: 'fx', content: <div className="rounded-lg bg-slate-900 border border-slate-700 p-2 text-xs text-indigo-200">FX Stack</div> }
            ]}
          />
        </div>
      )
    }))
  ),
  'aceternity:terminal': makeLazy(() =>
    import('../os-vendor/aceternity/terminal.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.Terminal
              username="areeb-dev"
              commands={['npm run build', 'git push origin main']}
              outputs={{ 0: ['✓ Compiled cleanly'], 1: ['→ main updated'] }}
            />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:family-button': makeLazy(() =>
    import('../os-vendor/cult-ui/family-button.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.default>
            <div className="p-2 text-xs text-white">Family Menu Item</div>
          </m.default>
        </div>
      )
    }))
  ),
  'cult-ui:typewriter': makeLazy(() =>
    import('../os-vendor/cult-ui/typewriter.tsx').then(m => ({
      default: () => (
        <div className="text-lg font-bold text-sky-300">
          <m.Typewriter delay={0} baseText="Live: " texts={['Motion', 'Shaders', 'Components']} />
        </div>
      )
    }))
  ),
  'cult-ui:halo-dropzone': makeLazy(() =>
    import('../os-vendor/cult-ui/halo-dropzone.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.7] origin-top-left w-[142%]">
            <m.HaloDropzone />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:logo-carousel': makeLazy(() =>
    import('../os-vendor/cult-ui/logo-carousel.tsx').then(m => ({
      default: () => (
        <m.default
          columnCount={3}
          logos={[
            { name: 'React', id: 1, img: props => <svg viewBox="0 0 24 24" {...props}><circle cx="12" cy="12" r="9" fill="#38bdf8" /></svg> },
            { name: 'Vite', id: 2, img: props => <svg viewBox="0 0 24 24" {...props}><rect x="4" y="4" width="16" height="16" rx="4" fill="#818cf8" /></svg> },
            { name: 'Motion', id: 3, img: props => <svg viewBox="0 0 24 24" {...props}><polygon points="12,3 21,20 3,20" fill="#34d399" /></svg> }
          ]}
        />
      )
    }))
  ),
  'cult-ui:mac-screen': makeLazy(() =>
    import('../os-vendor/cult-ui/mac-screen.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.55] origin-center">
          <m.MacScreen>
            <div className="p-4 text-xs font-bold text-sky-300">Mac Display Live</div>
          </m.MacScreen>
        </div>
      )
    }))
  ),
  'cult-ui:security-checkpoint': makeLazy(() =>
    import('../os-vendor/cult-ui/security-checkpoint.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.45] origin-top-left w-[222%]">
            <m.default />
          </div>
        </div>
      )
    }))
  ),

  // === BATCH 9: 35 MORE REAL COMPILED UPSTREAM .TSX DEMOS (312 TOTAL / 644 LIVE!) ===
  'kokonutui:ai-connect': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-connect.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-post': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-post.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.7] origin-top-left w-[142%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-schedule': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-schedule.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-stack-trace': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-stack-trace.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.7] origin-top-left w-[142%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-test-results': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-test-results.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-token-alternatives': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-token-alternatives.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-upload': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-upload.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:ai-vision': makeLazy(() =>
    import('../os-vendor/kokonutui/ai-vision.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.68] origin-top-left w-[147%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:liquid-gauge': makeLazy(() =>
    import('../os-vendor/kokonutui/liquid-gauge.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:liquid-glass-button': makeLazy(() =>
    import('../os-vendor/kokonutui/liquid-glass-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:liquid-slider': makeLazy(() =>
    import('../os-vendor/kokonutui/liquid-slider.tsx').then(m => ({
      default: () => <div className="w-full scale-85 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:loader': makeLazy(() =>
    import('../os-vendor/kokonutui/loader.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:metric-card': makeLazy(() =>
    import('../os-vendor/kokonutui/metric-card.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.78] origin-top-left w-[128%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:notification-stack': makeLazy(() =>
    import('../os-vendor/kokonutui/notification-stack.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.75] origin-top-left w-[133%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:pull-cord': makeLazy(() =>
    import('../os-vendor/kokonutui/pull-cord.tsx').then(m => ({
      default: () => <div className="scale-[0.65] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:rain-glass-background': makeLazy(() =>
    import('../os-vendor/kokonutui/rain-glass-background.tsx').then(m => ({
      default: () => <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950"><m.default /></div>
    }))
  ),
  'kokonutui:receipt-printer': makeLazy(() =>
    import('../os-vendor/kokonutui/receipt-printer.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.6] origin-top-left w-[166%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:save-button': makeLazy(() =>
    import('../os-vendor/kokonutui/save-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:save-status': makeLazy(() =>
    import('../os-vendor/kokonutui/save-status.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:shadow-text': makeLazy(() =>
    import('../os-vendor/kokonutui/shadow-text.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:shape-hero': makeLazy(() =>
    import('../os-vendor/kokonutui/shape-hero.tsx').then(m => ({
      default: () => <div className="relative h-32 w-full overflow-hidden rounded-lg"><div className="scale-[0.38] origin-top-left w-[263%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:signature-pad': makeLazy(() =>
    import('../os-vendor/kokonutui/signature-pad.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.62] origin-top-left w-[161%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:slide-text-button': makeLazy(() =>
    import('../os-vendor/kokonutui/slide-text-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:slide-to-confirm': makeLazy(() =>
    import('../os-vendor/kokonutui/slide-to-confirm.tsx').then(m => ({
      default: () => <div className="w-full scale-85 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:smooth-tab': makeLazy(() =>
    import('../os-vendor/kokonutui/smooth-tab.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:spending-ring': makeLazy(() =>
    import('../os-vendor/kokonutui/spending-ring.tsx').then(m => ({
      default: () => <div className="scale-[0.65] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:split-flap-text': makeLazy(() =>
    import('../os-vendor/kokonutui/split-flap-text.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:spoiler-text': makeLazy(() =>
    import('../os-vendor/kokonutui/spoiler-text.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:tear-button': makeLazy(() =>
    import('../os-vendor/kokonutui/tear-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:topo-background': makeLazy(() =>
    import('../os-vendor/kokonutui/topo-background.tsx').then(m => ({
      default: () => <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950"><m.default /></div>
    }))
  ),
  'eldoraui:grid': makeLazy(() =>
    import('../os-vendor/eldoraui/grid.tsx').then(m => ({
      default: () => <div className="w-full h-32 overflow-hidden rounded-lg"><m.Grid columns={6} rows={4} height="h-32" /></div>
    }))
  ),
  'eldoraui:theme-toggler': makeLazy(() =>
    import('../os-vendor/eldoraui/theme-toggler.tsx').then(m => ({
      default: () => <m.ThemeSwitcher />
    }))
  ),
  'cult-ui:illustration-globe-vercel': makeLazy(() =>
    import('../os-vendor/cult-ui/illustration-globe-vercel.tsx').then(m => ({
      default: () => <div className="scale-[0.55] origin-center"><m.default /></div>
    }))
  ),
  'cult-ui:kanban-board': makeLazy(() =>
    import('../os-vendor/cult-ui/kanban-board.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden"><div className="scale-[0.7] origin-top-left w-[142%]"><KanbanColDemo Column={m.Column} /></div></div>
    }))
  ),
  'cult-ui:morph-surface': makeLazy(() =>
    import('../os-vendor/cult-ui/morph-surface.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.MorphSurface /></div>
    }))
  ),

  // === BATCH 10: ALL 35 REMAINING KOKONUT UI TSX DEMOS (347 TOTAL / 679 LIVE!) ===
  'kokonutui:bento-grid': makeLazy(() =>
    import('../os-vendor/kokonutui/bento-grid.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.48] origin-top-left w-[208%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:card-field': makeLazy(() =>
    import('../os-vendor/kokonutui/card-field.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.65] origin-top-left w-[153%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:card-stack': makeLazy(() =>
    import('../os-vendor/kokonutui/card-stack.tsx').then(m => ({
      default: () => <div className="scale-[0.6] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:carousel-cards': makeLazy(() =>
    import('../os-vendor/kokonutui/carousel-cards.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.55] origin-top-left w-[181%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:clip-trimmer': makeLazy(() =>
    import('../os-vendor/kokonutui/clip-trimmer.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.65] origin-top-left w-[153%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:contact-sheet': makeLazy(() =>
    import('../os-vendor/kokonutui/contact-sheet.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.55] origin-top-left w-[181%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:focal-point-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/focal-point-picker.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.6] origin-top-left w-[166%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:inline-alert': makeLazy(() =>
    import('../os-vendor/kokonutui/inline-alert.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.82] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:lenticular-card': makeLazy(() =>
    import('../os-vendor/kokonutui/lenticular-card.tsx').then(m => ({
      default: () => <div className="scale-[0.55] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:location-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/location-picker.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:marker-text': makeLazy(() =>
    import('../os-vendor/kokonutui/marker-text.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:marking-menu': makeLazy(() =>
    import('../os-vendor/kokonutui/marking-menu.tsx').then(m => ({
      default: () => <div className="scale-[0.7] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:morph-popover': makeLazy(() =>
    import('../os-vendor/kokonutui/morph-popover.tsx').then(m => ({
      default: () => <div className="scale-85 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:page-flip': makeLazy(() =>
    import('../os-vendor/kokonutui/page-flip.tsx').then(m => ({
      default: () => <div className="scale-[0.55] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:patch-cable': makeLazy(() =>
    import('../os-vendor/kokonutui/patch-cable.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.6] origin-top-left w-[166%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:photo-straighten': makeLazy(() =>
    import('../os-vendor/kokonutui/photo-straighten.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.6] origin-top-left w-[166%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:platform-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/platform-picker.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.75] origin-top-left w-[133%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:plucked-text': makeLazy(() =>
    import('../os-vendor/kokonutui/plucked-text.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:profile-dropdown': makeLazy(() =>
    import('../os-vendor/kokonutui/profile-dropdown.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:promise-toast': makeLazy(() =>
    import('../os-vendor/kokonutui/promise-toast.tsx').then(m => ({
      default: () => <div className="scale-85 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:scroll-index': makeLazy(() =>
    import('../os-vendor/kokonutui/scroll-index.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.68] origin-top-left w-[147%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:seat-map': makeLazy(() =>
    import('../os-vendor/kokonutui/seat-map.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.55] origin-top-left w-[181%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:slot-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/slot-picker.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:stacked-empty-state': makeLazy(() =>
    import('../os-vendor/kokonutui/stacked-empty-state.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.65] origin-top-left w-[153%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:status-island': makeLazy(() =>
    import('../os-vendor/kokonutui/status-island.tsx').then(m => ({
      default: () => <div className="scale-85 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:stay-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/stay-picker.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.68] origin-top-left w-[147%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:synced-transcript': makeLazy(() =>
    import('../os-vendor/kokonutui/synced-transcript.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.68] origin-top-left w-[147%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:team-selector': makeLazy(() =>
    import('../os-vendor/kokonutui/team-selector.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.82] origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:timezone-planner': makeLazy(() =>
    import('../os-vendor/kokonutui/timezone-planner.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.6] origin-top-left w-[166%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:tip-selector': makeLazy(() =>
    import('../os-vendor/kokonutui/tip-selector.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.78] origin-top-left w-[128%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:toolbar': makeLazy(() =>
    import('../os-vendor/kokonutui/toolbar.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:type-writer': makeLazy(() =>
    import('../os-vendor/kokonutui/type-writer.tsx').then(m => ({
      default: () => <div className="scale-85 origin-center"><m.default /></div>
    }))
  ),
  'kokonutui:undo-button': makeLazy(() =>
    import('../os-vendor/kokonutui/undo-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:uptime-card': makeLazy(() =>
    import('../os-vendor/kokonutui/uptime-card.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:wheel-picker': makeLazy(() =>
    import('../os-vendor/kokonutui/wheel-picker.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.default /></div>
    }))
  ),

  // === BATCH 11: 29 FINAL CLEAN UPSTREAM TSX DEMOS (376 TOTAL / 708 LIVE!) ===
  'aceternity:animated-modal': makeLazy(() =>
    import('../os-vendor/aceternity/animated-modal.tsx').then(m => ({
      default: () => (
        <m.Modal>
          <m.ModalTrigger className="bg-sky-500 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg border-0 cursor-pointer">
            Open Live Modal
          </m.ModalTrigger>
          <m.ModalBody>
            <m.ModalContent>
              <h4 className="text-lg font-bold text-slate-100 m-0 mb-2">Animated Modal</h4>
              <p className="text-sm text-slate-300 m-0">Compiled and running right inside your website!</p>
            </m.ModalContent>
          </m.ModalBody>
        </m.Modal>
      )
    }))
  ),
  'aceternity:cards-demo-1': makeLazy(() =>
    import('../os-vendor/aceternity/cards-demo-1.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.5] origin-top-left w-[200%]"><m.default /></div></div>
    }))
  ),
  'aceternity:cards-demo-2': makeLazy(() =>
    import('../os-vendor/aceternity/cards-demo-2.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.5] origin-top-left w-[200%]"><m.default /></div></div>
    }))
  ),
  'aceternity:draggable-card': makeLazy(() =>
    import('../os-vendor/aceternity/draggable-card.tsx').then(m => ({
      default: () => (
        <m.DraggableCardContainer className="flex items-center justify-center">
          <m.DraggableCardBody className="!min-h-0 !w-44 !p-3 rounded-xl bg-slate-900 border border-slate-700 text-center">
            <span className="text-xs font-bold text-sky-300">Drag Me!</span>
          </m.DraggableCardBody>
        </m.DraggableCardContainer>
      )
    }))
  ),
  'aceternity:features-section-demo-1': makeLazy(() =>
    import('../os-vendor/aceternity/features-section-demo-1.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.38] origin-top-left w-[263%]"><m.default /></div></div>
    }))
  ),
  'aceternity:floating-navbar': makeLazy(() =>
    import('../os-vendor/aceternity/floating-navbar.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-full flex items-center justify-center overflow-hidden">
          <m.FloatingNav
            className="!relative !top-auto !inset-x-auto !mx-auto"
            navItems={[
              { name: 'Home', link: '#' },
              { name: 'UI', link: '#' },
              { name: 'Docs', link: '#' }
            ]}
          />
        </div>
      )
    }))
  ),
  'aceternity:following-pointer': makeLazy(() =>
    import('../os-vendor/aceternity/following-pointer.tsx').then(m => ({
      default: () => (
        <m.FollowerPointerCard title="Live Cursor" className="w-52 rounded-xl border border-slate-700 bg-slate-900 p-4 text-center">
          <span className="text-xs font-bold text-sky-200">Move pointer inside</span>
        </m.FollowerPointerCard>
      )
    }))
  ),
  'aceternity:grid': makeLazy(() =>
    import('../os-vendor/aceternity/grid.tsx').then(m => ({
      default: () => <div className="w-full h-32 overflow-hidden rounded-lg"><m.default /></div>
    }))
  ),
  'aceternity:images-badge': makeLazy(() =>
    import('../os-vendor/aceternity/images-badge.tsx').then(m => ({
      default: () => <m.ImagesBadge text="Hover Gallery" images={[sample3, sample4, sample5]} />
    }))
  ),
  'aceternity:layout-grid': makeLazy(() =>
    import('../os-vendor/aceternity/layout-grid.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.45] origin-top-left w-[222%]">
            <m.LayoutGrid
              cards={[
                { id: 1, content: <p className="text-white">Aurora</p>, className: 'md:col-span-2 h-32', thumbnail: sample3 },
                { id: 2, content: <p className="text-white">Prism</p>, className: 'col-span-1 h-32', thumbnail: sample4 }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:lens': makeLazy(() =>
    import('../os-vendor/aceternity/lens.tsx').then(m => ({
      default: () => (
        <m.Lens zoomFactor={1.6} lensSize={72}>
          <img src={sample6} alt="Lens demo" className="h-24 w-44 rounded-lg object-cover" />
        </m.Lens>
      )
    }))
  ),
  'aceternity:navbar-menu': makeLazy(() =>
    import('../os-vendor/aceternity/navbar-menu.tsx').then(m => ({
      default: () => <NavbarMenuDemo Menu={m.Menu} MenuItem={m.MenuItem} HoveredLink={m.HoveredLink} />
    }))
  ),
  'aceternity:scales': makeLazy(() =>
    import('../os-vendor/aceternity/scales.tsx').then(m => ({
      default: () => (
        <div className="relative h-28 w-56 overflow-hidden rounded-xl border border-slate-700 bg-slate-950 flex items-center justify-center">
          <m.Scales size={10} />
          <span className="relative z-10 text-xs font-bold text-sky-200">Scales Pattern</span>
        </div>
      )
    }))
  ),
  'aceternity:timeline': makeLazy(() =>
    import('../os-vendor/aceternity/timeline.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <m.Timeline
              data={[
                { title: '2025', content: <p className="text-slate-300 text-sm">Built React Uis live hub.</p> },
                { title: '2026', content: <p className="text-slate-300 text-sm">700+ live components running in-site.</p> }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:tracing-beam': makeLazy(() =>
    import('../os-vendor/aceternity/tracing-beam.tsx').then(m => ({
      default: () => (
        <m.TracingBeam className="px-4 max-h-28 overflow-hidden">
          <div className="text-xs text-slate-200 space-y-2 py-2">
            <div className="font-bold text-sky-300">Step 1 · Select</div>
            <div>Pick any animation by use case.</div>
            <div className="font-bold text-sky-300">Step 2 · Download</div>
          </div>
        </m.TracingBeam>
      )
    }))
  ),
  'aceternity:google-gemini-effect': makeLazy(() =>
    import('../os-vendor/aceternity/google-gemini-effect.tsx').then(m => ({
      default: () => (
        <div className="w-full h-32 overflow-hidden rounded-lg bg-slate-950 relative">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <GeminiDemo Comp={m.GoogleGeminiEffect} />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:sticky-scroll-reveal': makeLazy(() =>
    import('../os-vendor/aceternity/sticky-scroll-reveal.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.55] origin-top-left w-[181%]">
            <m.StickyScroll
              content={[
                { title: 'Live Motion', description: 'Zero redirects', content: <div className="h-full w-full bg-gradient-to-br from-sky-500 to-indigo-500" /> },
                { title: 'ZIP Bundles', description: 'Single or bulk', content: <div className="h-full w-full bg-gradient-to-br from-emerald-500 to-cyan-500" /> }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'cult-ui:collab-toolbar': makeLazy(() =>
    import('../os-vendor/cult-ui/collab-toolbar.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.CollabToolbar
            groups={[['phone', 'compass', 'desktop'], ['chat', 'inbox'], 'avatars']}
            avatars={[
              { name: 'Ava', imageUrl: sample3 },
              { name: 'Leo', imageUrl: sample4 }
            ]}
          />
        </div>
      )
    }))
  ),
  'cult-ui:illustration-comment-bubble': makeLazy(() =>
    import('../os-vendor/cult-ui/illustration-comment-bubble.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.CommentBubbleDemo /></div>
    }))
  ),
  'cult-ui:illustration-cursor': makeLazy(() =>
    import('../os-vendor/cult-ui/illustration-cursor.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.CursorDemo /></div>
    }))
  ),
  'cult-ui:illustration-fluid-rendering': makeLazy(() =>
    import('../os-vendor/cult-ui/illustration-fluid-rendering.tsx').then(m => ({
      default: () => <div className="scale-[0.55] origin-center"><m.FluidRendering /></div>
    }))
  ),
  'cult-ui:marketing-hero-analytics': makeLazy(() =>
    import('../os-vendor/cult-ui/marketing-hero-analytics.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.38] origin-top-left w-[263%]"><m.AnalyticsHero /></div></div>
    }))
  ),
  'cult-ui:merging-bubbles': makeLazy(() =>
    import('../os-vendor/cult-ui/merging-bubbles.tsx').then(m => ({
      default: () => <div className="scale-[0.65] origin-center"><m.MergingBubbles /></div>
    }))
  ),
  'cult-ui:tabs-illustration-vercel': makeLazy(() =>
    import('../os-vendor/cult-ui/tabs-illustration-vercel.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.52] origin-top-left w-[192%]"><m.default /></div></div>
    }))
  ),
  'cult-ui:three-d-carousel': makeLazy(() =>
    import('../os-vendor/cult-ui/three-d-carousel.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.55] origin-top-left w-[181%]"><m.default /></div></div>
    }))
  ),
  'cult-ui:timer': makeLazy(() =>
    import('../os-vendor/cult-ui/timer.tsx').then(m => ({
      default: () => (
        <m.TimerRoot>
          <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sky-300">
            <m.TimerIcon />
            <m.TimerDisplay className="font-mono font-bold text-lg" />
          </div>
        </m.TimerRoot>
      )
    }))
  ),
  'cult-ui:gateway-svg-illustration': makeLazy(() =>
    import('../os-vendor/cult-ui/gateway-svg-illustration.tsx').then(m => ({
      default: () => <div className="scale-[0.42] origin-center"><m.default /></div>
    }))
  ),
  'eldoraui:map': makeLazy(() =>
    import('../os-vendor/eldoraui/map.tsx').then(m => ({
      default: () => <div className="w-full h-32 overflow-hidden rounded-lg"><m.Map /></div>
    }))
  ),
  'eldoraui:section': makeLazy(() =>
    import('../os-vendor/eldoraui/section.tsx').then(m => ({
      default: () => (
        <m.default title="Live Section" subtitle="Compiled right inside your browser." className="!py-4">
          <span className="text-xs text-sky-300 font-semibold">Reusable layout frame</span>
        </m.default>
      )
    }))
  ),

  // === BATCH 12: 27 BUNDUI + TAILARK TSX DEMOS (403 LIVE OPEN-SOURCE / 740 LIVE TOTAL!) ===
  'bundui:animated-beam': makeLazy(() =>
    import('../os-vendor/bundui/animated-beam.tsx').then(m => ({
      default: () => <AnimatedBeamDemo Beam={m.AnimatedBeam} />
    }))
  ),
  'bundui:animated-tab': makeLazy(() =>
    import('../os-vendor/bundui/animated-tab.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-85 origin-center">
          <m.AnimatedTab
            tabs={[
              { name: 'UI', content: <div className="text-xs text-sky-200 p-2">Live UI tab content</div> },
              { name: 'FX', content: <div className="text-xs text-indigo-200 p-2">Smooth spring motion</div> }
            ]}
          />
        </div>
      )
    }))
  ),
  'bundui:animated-text': makeLazy(() =>
    import('../os-vendor/bundui/animated-text.tsx').then(m => ({
      default: () => <m.default text="Animated Live" className="text-xl font-extrabold text-sky-300" />
    }))
  ),
  'bundui:counter-animation': makeLazy(() =>
    import('../os-vendor/bundui/counter-animation.tsx').then(m => ({
      default: () => <m.default number={740} suffix="+" className="text-4xl font-extrabold text-sky-300" />
    }))
  ),
  'bundui:fireworks': makeLazy(() =>
    import('../os-vendor/bundui/fireworks.tsx').then(m => ({
      default: () => <div className="relative h-32 w-60 overflow-hidden rounded-lg bg-slate-950"><m.default><span className="sr-only">Fireworks</span></m.default></div>
    }))
  ),
  'bundui:flip-card': makeLazy(() =>
    import('../os-vendor/bundui/flip-card.tsx').then(m => ({
      default: () => (
        <m.default className="w-44 h-24">
          <div className="h-full w-full rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-sky-300">Front · Hover</div>
          <div className="h-full w-full rounded-xl bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-xs font-bold text-white">Back Live!</div>
        </m.default>
      )
    }))
  ),
  'bundui:floating-paths': makeLazy(() =>
    import('../os-vendor/bundui/floating-paths.tsx').then(m => ({
      default: () => <div className="relative h-32 w-60 overflow-hidden rounded-lg bg-slate-950"><m.FloatingPathsBackground title="Floating Paths" /></div>
    }))
  ),
  'bundui:fluid-particles': makeLazy(() =>
    import('../os-vendor/bundui/fluid-particles.tsx').then(m => ({
      default: () => <div className="relative h-32 w-60 overflow-hidden rounded-lg bg-slate-950"><m.default /></div>
    }))
  ),
  'bundui:gradient-border': makeLazy(() =>
    import('../os-vendor/bundui/gradient-border.tsx').then(m => ({
      default: () => (
        <m.default className="p-3 rounded-xl bg-slate-950">
          <span className="text-xs font-bold text-sky-200">Gradient Border</span>
        </m.default>
      )
    }))
  ),
  'bundui:image-reveal': makeLazy(() =>
    import('../os-vendor/bundui/image-reveal.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.78] origin-center">
          <m.default list={[{ img: sample3, label: 'Aurora' }, { img: sample4, label: 'Studio' }]} />
        </div>
      )
    }))
  ),
  'bundui:interactive-image-slider': makeLazy(() =>
    import('../os-vendor/bundui/interactive-image-slider.tsx').then(m => ({
      default: () => (
        <div className="w-full h-28 overflow-hidden rounded-lg">
          <m.InteractiveImageSlider items={[sample3, sample4, sample5, sample6]} />
        </div>
      )
    }))
  ),
  'bundui:magnetic-effect': makeLazy(() =>
    import('../os-vendor/bundui/magnetic-effect.tsx').then(m => ({
      default: () => (
        <m.default>
          <button type="button" className="rounded-full bg-sky-400 px-5 py-2 text-xs font-bold text-slate-950 border-0 cursor-pointer">Magnetic Pull</button>
        </m.default>
      )
    }))
  ),
  'bundui:meteor-shower': makeLazy(() =>
    import('../os-vendor/bundui/meteor-shower.tsx').then(m => ({
      default: () => <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950"><m.default /></div>
    }))
  ),
  'bundui:mouse-trail': makeLazy(() =>
    import('../os-vendor/bundui/mouse-trail.tsx').then(m => ({
      default: () => <div className="relative h-28 w-full overflow-hidden rounded-lg bg-slate-950 flex items-center justify-center"><m.MouseTrail /><span className="text-xs text-slate-400">Move cursor inside</span></div>
    }))
  ),
  'bundui:parallax-card-effect': makeLazy(() =>
    import('../os-vendor/bundui/parallax-card-effect.tsx').then(m => ({
      default: () => (
        <m.default>
          <div className="w-44 h-20 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-sky-300">Parallax Card</div>
        </m.default>
      )
    }))
  ),
  'bundui:payment-stepper': makeLazy(() =>
    import('../os-vendor/bundui/payment-stepper.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.78] origin-center"><m.default currentStep={2} /></div>
    }))
  ),
  'bundui:ripple-effect': makeLazy(() =>
    import('../os-vendor/bundui/ripple-effect.tsx').then(m => ({
      default: () => (
        <m.RippleEffect>
          <button type="button" className="rounded-lg bg-indigo-500 px-4 py-2 text-xs font-bold text-white border-0 cursor-pointer">Click Ripple</button>
        </m.RippleEffect>
      )
    }))
  ),
  'bundui:snowfall': makeLazy(() =>
    import('../os-vendor/bundui/snowfall.tsx').then(m => ({
      default: () => <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950"><m.default /></div>
    }))
  ),
  'bundui:stars': makeLazy(() =>
    import('../os-vendor/bundui/stars.tsx').then(m => ({
      default: () => <div className="relative h-32 w-60 overflow-hidden rounded-lg bg-slate-950"><m.StarsBackground /></div>
    }))
  ),
  'bundui:text-gradient-scroll': makeLazy(() =>
    import('../os-vendor/bundui/text-gradient-scroll.tsx').then(m => ({
      default: () => <m.default text="Live motion runs directly in your site." className="!text-sm text-sky-200" />
    }))
  ),
  'bundui:text-morph': makeLazy(() =>
    import('../os-vendor/bundui/text-morph.tsx').then(m => ({
      default: () => <m.default texts={['Fast', 'Live', 'Clean']} className="text-xl font-extrabold text-sky-300" />
    }))
  ),
  'bundui:tilt-effect': makeLazy(() =>
    import('../os-vendor/bundui/tilt-effect.tsx').then(m => ({
      default: () => (
        <m.TiltEffect>
          <div className="w-44 h-20 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-sky-300">Tilt 3D</div>
        </m.TiltEffect>
      )
    }))
  ),
  'tailark:loader': makeLazy(() =>
    import('../os-vendor/tailark/loader.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-4 text-sky-300">
          <m.CircularLoader />
          <m.PulseDotLoader />
          <m.BarsLoader />
          <m.DotsLoader />
        </div>
      )
    }))
  ),
  'tailark:progressive-blur': makeLazy(() =>
    import('../os-vendor/tailark/progressive-blur.tsx').then(m => ({
      default: () => (
        <div className="relative h-28 w-56 overflow-hidden rounded-xl border border-slate-700">
          <img src={sample6} alt="Progressive blur" className="h-full w-full object-cover" />
          <m.ProgressiveBlur className="pointer-events-none absolute bottom-0 left-0 h-1/2 w-full" blurIntensity={1.5} />
        </div>
      )
    }))
  ),
  'tailark:text-effect': makeLazy(() =>
    import('../os-vendor/tailark/text-effect.tsx').then(m => ({
      default: () => <m.TextEffect per="char" preset="fade" className="text-lg font-bold text-sky-300">Tailark Text Effect</m.TextEffect>
    }))
  ),
  'tailark:text-scramble': makeLazy(() =>
    import('../os-vendor/tailark/text-scramble.tsx').then(m => ({
      default: () => <m.TextScramble className="text-lg font-mono font-bold text-emerald-300">SELF_HOSTED_UI</m.TextScramble>
    }))
  ),
  'tailark:text-shimmer': makeLazy(() =>
    import('../os-vendor/tailark/text-shimmer.tsx').then(m => ({
      default: () => <m.TextShimmer className="text-lg font-extrabold [--base-color:#64748b] [--base-gradient-color:#e0f2fe]">Shimmer Live</m.TextShimmer>
    }))
  ),

  // === BATCH 13: 35 SMOOTHUI + PACEUI + SPECTRUMUI TSX DEMOS (438 LIVE OPEN-SOURCE / 775 LIVE TOTAL!) ===
  'smoothui:animated-text': makeLazy(() =>
    import('../os-vendor/smoothui/animated-text.tsx').then(m => ({
      default: () => <m.AnimatedText className="text-xl font-extrabold text-sky-300">SmoothUI Live</m.AnimatedText>
    }))
  ),
  'smoothui:particle-field': makeLazy(() =>
    import('../os-vendor/smoothui/particle-field.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-full overflow-hidden rounded-lg bg-slate-950">
          <m.ParticleField level={0.65} mode="idle" reduced={false} />
        </div>
      )
    }))
  ),
  'smoothui:press-glow': makeLazy(() =>
    import('../os-vendor/smoothui/press-glow.tsx').then(m => ({
      default: () => <m.PressGlow><button type="button" className="rounded-xl bg-slate-900 border border-slate-700 px-5 py-2.5 text-xs font-bold text-sky-200 cursor-pointer">Press Glow</button></m.PressGlow>
    }))
  ),
  'smoothui:route': makeLazy(() =>
    import('../os-vendor/smoothui/route.tsx').then(m => ({
      default: () => <RelayRouteDemo RelayRoute={m.RelayRoute} />
    }))
  ),
  'smoothui:signal-pipe': makeLazy(() =>
    import('../os-vendor/smoothui/signal-pipe.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-56 overflow-hidden rounded-lg bg-slate-950 flex items-center justify-center">
          <svg viewBox="0 0 220 80" className="w-full h-full">
            <m.SignalPipe d="M 10 40 C 70 10, 150 70, 210 40" pulse={1} circuit="#38bdf8" />
          </svg>
        </div>
      )
    }))
  ),
  'smoothui:ticket': makeLazy(() =>
    import('../os-vendor/smoothui/ticket.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.65] origin-center">
          <m.Ticket
            ticket={{
              airline: 'Studio Air',
              flight: 'RB-775',
              from: 'NYC',
              to: 'TYO',
              gate: 'A4',
              seat: '12A',
              boardTime: '09:30',
              departureTime: '10:05',
              passenger: 'Areeb'
            }}
          />
        </div>
      )
    }))
  ),
  'paceui:ai-token-counter': makeLazy(() =>
    import('../os-vendor/paceui/ai-token-counter.tsx').then(m => ({
      default: () => <AiTokenCounterDemo Comp={m.AiTokenCounter} />
    }))
  ),
  'paceui:bouncing-text': makeLazy(() =>
    import('../os-vendor/paceui/bouncing-text.tsx').then(m => ({
      default: () => <m.BouncingText className="text-xl font-extrabold text-sky-300">BOUNCE LIVE</m.BouncingText>
    }))
  ),
  'paceui:dot-loader': makeLazy(() =>
    import('../os-vendor/paceui/dot-loader.tsx').then(m => ({
      default: () => (
        <m.DotLoader
          frames={[
            [0, 1, 9, 10],
            [2, 3, 11, 12],
            [18, 19, 27, 28],
            [20, 21, 29, 30],
            [36, 37, 45, 46],
            [38, 39, 47, 48]
          ]}
          dotClassName="bg-slate-800 [&.active]:bg-sky-400"
          className="p-2"
        />
      )
    }))
  ),
  'paceui:draw-line-text': makeLazy(() =>
    import('../os-vendor/paceui/draw-line-text.tsx').then(m => ({
      default: () => <m.DrawLineText text="DRAW LIVE" fontSize={36} color="#38bdf8" />
    }))
  ),
  'paceui:gradient-shadow': makeLazy(() =>
    import('../os-vendor/paceui/gradient-shadow.tsx').then(m => ({
      default: () => <m.GradientShadow><div className="rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-bold text-slate-100 border border-slate-700">Gradient Shadow</div></m.GradientShadow>
    }))
  ),
  'paceui:infinite-scroller': makeLazy(() =>
    import('../os-vendor/paceui/infinite-scroller.tsx').then(m => ({
      default: () => (
        <div className="w-full overflow-hidden">
          <m.InfiniteScroller>
            {['React', 'Motion', 'Tailwind', 'Vite'].map(t => (
              <span key={t} className="mx-2 rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-sky-200">{t}</span>
            ))}
          </m.InfiniteScroller>
        </div>
      )
    }))
  ),
  'paceui:layered-stack': makeLazy(() =>
    import('../os-vendor/paceui/layered-stack.tsx').then(m => ({
      default: () => (
        <div className="scale-75 origin-center">
          <m.LayeredStack>
            <div className="h-16 w-40 rounded-lg bg-sky-500/25 border border-sky-400/40 flex items-center justify-center text-xs font-bold text-white">Layer 1</div>
            <div className="h-16 w-40 rounded-lg bg-indigo-500/25 border border-indigo-400/40 flex items-center justify-center text-xs font-bold text-white">Layer 2</div>
          </m.LayeredStack>
        </div>
      )
    }))
  ),
  'paceui:mouse-wave-text': makeLazy(() =>
    import('../os-vendor/paceui/mouse-wave-text.tsx').then(m => ({
      default: () => <m.MouseWaveText className="text-xl font-extrabold text-sky-300">Hover Wave</m.MouseWaveText>
    }))
  ),
  'paceui:scramble-text': makeLazy(() =>
    import('../os-vendor/paceui/scramble-text.tsx').then(m => ({
      default: () => <m.ScrambleText className="text-lg font-mono font-bold text-emerald-300">SCRAMBLE_UI</m.ScrambleText>
    }))
  ),
  'paceui:spring-button': makeLazy(() =>
    import('../os-vendor/paceui/spring-button.tsx').then(m => ({
      default: () => <m.SpringButton className="rounded-lg bg-sky-500 px-5 py-2 text-xs font-bold text-slate-950 border-0 cursor-pointer">Spring Click</m.SpringButton>
    }))
  ),
  'paceui:squash-text': makeLazy(() =>
    import('../os-vendor/paceui/squash-text.tsx').then(m => ({
      default: () => <m.SquashText className="text-xl font-extrabold text-sky-300">SQUASH</m.SquashText>
    }))
  ),
  'paceui:text-fall-button': makeLazy(() =>
    import('../os-vendor/paceui/text-fall-button.tsx').then(m => ({
      default: () => <m.TextFallButton className="rounded-lg bg-indigo-500 px-5 py-2 text-xs font-bold text-white border-0 cursor-pointer">Hover Fall</m.TextFallButton>
    }))
  ),
  'paceui:swap': makeLazy(() =>
    import('../os-vendor/paceui/swap.tsx').then(m => ({
      default: () => <SwapDemo Swap={m.Swap} />
    }))
  ),
  'spectrumui:animated-switch': makeLazy(() =>
    import('../os-vendor/spectrumui/animated-switch.tsx').then(m => ({
      default: () => <m.AnimatedSwitch />
    }))
  ),
  'spectrumui:animatedcard': makeLazy(() =>
    import('../os-vendor/spectrumui/animatedcard.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.72] origin-center"><m.default /></div>
    }))
  ),
  'spectrumui:border-beam': makeLazy(() =>
    import('../os-vendor/spectrumui/border-beam.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center">
          <m.BorderBeam />
          <span className="text-xs font-bold text-sky-200">Border Beam</span>
        </div>
      )
    }))
  ),
  'spectrumui:face-rating': makeLazy(() =>
    import('../os-vendor/spectrumui/face-rating.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.FaceRating /></div>
    }))
  ),
  'spectrumui:faq-tabs-card': makeLazy(() =>
    import('../os-vendor/spectrumui/faq-tabs-card.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.58] origin-top-left w-[172%]"><m.FAQTabsCard /></div></div>
    }))
  ),
  'spectrumui:follow-button': makeLazy(() =>
    import('../os-vendor/spectrumui/follow-button.tsx').then(m => ({
      default: () => <m.FollowButton />
    }))
  ),
  'spectrumui:hold-to-confirm': makeLazy(() =>
    import('../os-vendor/spectrumui/hold-to-confirm.tsx').then(m => ({
      default: () => <m.HoldToConfirmButton />
    }))
  ),
  'spectrumui:hologram-text': makeLazy(() =>
    import('../os-vendor/spectrumui/hologram-text.tsx').then(m => ({
      default: () => <m.HologramText text="HOLOGRAM" />
    }))
  ),
  'spectrumui:ink-morph': makeLazy(() =>
    import('../os-vendor/spectrumui/ink-morph.tsx').then(m => ({
      default: () => <m.InkMorphText text="INK MORPH" />
    }))
  ),
  'spectrumui:like-button': makeLazy(() =>
    import('../os-vendor/spectrumui/like-button.tsx').then(m => ({
      default: () => <m.LikeButton />
    }))
  ),
  'spectrumui:morph-button': makeLazy(() =>
    import('../os-vendor/spectrumui/morph-button.tsx').then(m => ({
      default: () => <m.MorphButton />
    }))
  ),
  'spectrumui:notification-bell': makeLazy(() =>
    import('../os-vendor/spectrumui/notification-bell.tsx').then(m => ({
      default: () => <m.NotificationBell />
    }))
  ),
  'spectrumui:orbital-char': makeLazy(() =>
    import('../os-vendor/spectrumui/orbital-char.tsx').then(m => ({
      default: () => (
        <div className="flex items-center justify-center gap-1 text-2xl font-extrabold text-sky-300">
          {'LIVE'.split('').map((ch, idx) => (
            <m.OrbitalChar key={idx} char={ch} index={idx} radius={18} duration={3} decay={0.8} />
          ))}
        </div>
      )
    }))
  ),
  'spectrumui:password-strength': makeLazy(() =>
    import('../os-vendor/spectrumui/password-strength.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.72] origin-top-left w-[138%]"><m.PasswordStrengthInput /></div></div>
    }))
  ),
  'spectrumui:quantity-stepper': makeLazy(() =>
    import('../os-vendor/spectrumui/quantity-stepper.tsx').then(m => ({
      default: () => <m.QuantityStepper />
    }))
  ),
  'spectrumui:reaction-bar': makeLazy(() =>
    import('../os-vendor/spectrumui/reaction-bar.tsx').then(m => ({
      default: () => <m.ReactionBar />
    }))
  ),

  // === BATCH 14: 35 MORE SPECTRUMUI TSX DEMOS (473 LIVE OPEN-SOURCE / 810 LIVE TOTAL!) ===
  'spectrumui:agent-plan': makeLazy(() =>
    import('../os-vendor/spectrumui/agent-plan.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.65] origin-top-left w-[153%]">
            <m.AgentPlan
              title="Proposed plan"
              steps={[
                { id: '1', title: 'Inspect local components', detail: 'Verify exports and dependencies' },
                { id: '2', title: 'Wire interactive props', detail: 'Pass sample data for live mount' },
                { id: '3', title: 'Build & deploy', detail: 'Push verified bundle to GitHub Pages' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:alertthree': makeLazy(() =>
    import('../os-vendor/spectrumui/alertthree.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.78] origin-center"><m.default /></div>
    }))
  ),
  'spectrumui:animateddemo': makeLazy(() =>
    import('../os-vendor/spectrumui/animateddemo.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.6] origin-top-left w-[166%]"><m.Chart /></div></div>
    }))
  ),
  'spectrumui:approval-card': makeLazy(() =>
    import('../os-vendor/spectrumui/approval-card.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.68] origin-top-left w-[147%]"><m.ApprovalCard /></div></div>
    }))
  ),
  'spectrumui:autosize-textarea': makeLazy(() =>
    import('../os-vendor/spectrumui/autosize-textarea.tsx').then(m => ({
      default: () => <div className="w-56"><m.AutosizeTextarea placeholder="Auto-resizing input..." className="w-full rounded-lg bg-slate-900 border border-slate-700 p-2 text-xs text-slate-100" /></div>
    }))
  ),
  'spectrumui:avatar-stack': makeLazy(() =>
    import('../os-vendor/spectrumui/avatar-stack.tsx').then(m => ({
      default: () => (
        <m.AvatarStack
          items={[
            { id: '1', name: 'Areeb', src: sample3 },
            { id: '2', name: 'Maya', src: sample4 },
            { id: '3', name: 'Devon', src: sample5 }
          ]}
        />
      )
    }))
  ),
  'spectrumui:bento-grid': makeLazy(() =>
    import('../os-vendor/spectrumui/bento-grid.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.BentoGrid /></div></div>
    }))
  ),
  'spectrumui:code-block': makeLazy(() =>
    import('../os-vendor/spectrumui/code-block.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.CodeBlock
              filename="demo.tsx"
              language="tsx"
              code={`export function Hello() {\n  return <div>Self-hosted live!</div>;\n}`}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:conversation-list': makeLazy(() =>
    import('../os-vendor/spectrumui/conversation-list.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.65] origin-top-left w-[153%]">
            <m.ConversationList
              conversations={[
                { id: 'c1', title: 'Build animations gallery', group: 'Today', pinned: true },
                { id: 'c2', title: 'Fix self-hosted demos', group: 'Today' },
                { id: 'c3', title: 'Optimize Vite chunks', group: 'Yesterday' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:data-table': makeLazy(() =>
    import('../os-vendor/spectrumui/data-table.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.62] origin-top-left w-[161%]">
            <m.DataTable
              rowId={r => r.id}
              columns={[
                { id: 'name', header: 'Component' },
                { id: 'status', header: 'Status' }
              ]}
              data={[
                { id: '1', name: 'Aurora', status: 'Live' },
                { id: '2', name: 'Particles', status: 'Live' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:diff-view': makeLazy(() =>
    import('../os-vendor/spectrumui/diff-view.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.65] origin-top-left w-[153%]">
            <m.DiffView
              diffs={[
                {
                  id: 'd1',
                  path: 'src/App.jsx',
                  additions: 1,
                  deletions: 1,
                  lines: [
                    { type: 'context', text: 'const mode = "hosted";' },
                    { type: 'remove', text: 'const live = false;' },
                    { type: 'add', text: 'const live = true;' }
                  ]
                }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:discloseimage': makeLazy(() =>
    import('../os-vendor/spectrumui/discloseimage.tsx').then(m => ({
      default: () => <div className="w-32 h-28 overflow-hidden rounded-lg"><m.default src={sample3} alt="Disclose preview" /></div>
    }))
  ),
  'spectrumui:dock': makeLazy(() =>
    import('../os-vendor/spectrumui/dock.tsx').then(m => ({
      default: () => (
        <m.Dock>
          {['🏠', '⚡', '🎨', '⚙'].map((icon, i) => (
            <m.DockIcon key={i}><span className="text-lg">{icon}</span></m.DockIcon>
          ))}
        </m.Dock>
      )
    }))
  ),
  'spectrumui:error-state': makeLazy(() =>
    import('../os-vendor/spectrumui/error-state.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.68] origin-top-left w-[147%]"><m.ErrorState /></div></div>
    }))
  ),
  'spectrumui:inline-code': makeLazy(() =>
    import('../os-vendor/spectrumui/inline-code.tsx').then(m => ({
      default: () => <m.InlineCode>npm run build</m.InlineCode>
    }))
  ),
  'spectrumui:inline-edit': makeLazy(() =>
    import('../os-vendor/spectrumui/inline-edit.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.78] origin-center">
          <m.InlineEdit
            before="This library is "
            selection="pretty nice"
            after=" and runs offline."
            suggestion="100% self-hosted"
          />
        </div>
      )
    }))
  ),
  'spectrumui:insight-cards': makeLazy(() =>
    import('../os-vendor/spectrumui/insight-cards.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.58] origin-top-left w-[172%]">
            <m.InsightCards
              insights={[
                { id: 'i1', label: 'Live Items', value: '826', change: 14, spark: [4, 7, 6, 9, 12] },
                { id: 'i2', label: 'Templates', value: '100', change: 5, spark: [2, 3, 5, 7, 9] }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:kbd-key': makeLazy(() =>
    import('../os-vendor/spectrumui/kbd-key.tsx').then(m => ({
      default: () => <m.KbdCombo keys="meta+k" />
    }))
  ),
  'spectrumui:loading-state': makeLazy(() =>
    import('../os-vendor/spectrumui/loading-state.tsx').then(m => ({
      default: () => <div className="scale-[0.72] origin-center"><m.LoadingState /></div>
    }))
  ),
  'spectrumui:logincard': makeLazy(() =>
    import('../os-vendor/spectrumui/logincard.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.default /></div></div>
    }))
  ),
  'spectrumui:memory-chips': makeLazy(() =>
    import('../os-vendor/spectrumui/memory-chips.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.MemoryChips
              memories={[
                { id: 'm1', fact: 'Prefers zero external redirects' },
                { id: 'm2', fact: 'Uses React + Vite' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:nav-list-card': makeLazy(() =>
    import('../os-vendor/spectrumui/nav-list-card.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.62] origin-top-left w-[161%]"><m.NavListCard items={m.PLANNING_NAV_ITEMS} title="Planning" /></div></div>
    }))
  ),
  'spectrumui:price-figure': makeLazy(() =>
    import('../os-vendor/spectrumui/price-figure.tsx').then(m => ({
      default: () => <m.PriceFigure value={49.99} className="text-3xl font-extrabold text-sky-300" />
    }))
  ),
  'spectrumui:profiledemo': makeLazy(() =>
    import('../os-vendor/spectrumui/profiledemo.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.58] origin-top-left w-[172%]"><m.default /></div></div>
    }))
  ),
  'spectrumui:quota-banner': makeLazy(() =>
    import('../os-vendor/spectrumui/quota-banner.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.72] origin-center">
          <m.QuotaBanner used={82} limit={100} />
        </div>
      )
    }))
  ),
  'spectrumui:recent-activity': makeLazy(() =>
    import('../os-vendor/spectrumui/recent-activity.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.62] origin-top-left w-[161%]"><m.RecentActivity /></div></div>
    }))
  ),
  'spectrumui:scratch-card': makeLazy(() =>
    import('../os-vendor/spectrumui/scratch-card.tsx').then(m => ({
      default: () => (
        <div className="scale-[0.72] origin-center">
          <m.ScratchCard>
            <div className="flex h-24 w-48 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-extrabold text-white">
              Revealed!
            </div>
          </m.ScratchCard>
        </div>
      )
    }))
  ),
  'spectrumui:share-button': makeLazy(() =>
    import('../os-vendor/spectrumui/share-button.tsx').then(m => ({
      default: () => <m.ShareButton />
    }))
  ),
  'spectrumui:skeleton-reveal': makeLazy(() =>
    import('../os-vendor/spectrumui/skeleton-reveal.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.78] origin-center">
          <m.SkeletonReveal
            loading={false}
            skeleton={<div className="h-12 w-48 rounded-lg bg-slate-800 animate-pulse" />}
          >
            <div className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-bold text-sky-300">
              Content Revealed Live!
            </div>
          </m.SkeletonReveal>
        </div>
      )
    }))
  ),
  'spectrumui:spotlight': makeLazy(() =>
    import('../os-vendor/spectrumui/spotlight.tsx').then(m => ({
      default: () => <SpectrumSpotlightDemo Spotlight={m.Spotlight} />
    }))
  ),
  'spectrumui:star-rating': makeLazy(() =>
    import('../os-vendor/spectrumui/star-rating.tsx').then(m => ({
      default: () => <m.StarRating />
    }))
  ),
  'spectrumui:status-tracker': makeLazy(() =>
    import('../os-vendor/spectrumui/status-tracker.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.7] origin-top-left w-[142%]">
            <m.StatusTracker
              activeIndex={1}
              stages={[
                { id: 's1', label: 'Build' },
                { id: 's2', label: 'Verify' },
                { id: 's3', label: 'Live' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:suggestion-banner': makeLazy(() =>
    import('../os-vendor/spectrumui/suggestion-banner.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.75] origin-center"><m.SuggestionBanner /></div>
    }))
  ),
  'spectrumui:swipe-to-delete': makeLazy(() =>
    import('../os-vendor/spectrumui/swipe-to-delete.tsx').then(m => ({
      default: () => (
        <div className="w-56 overflow-hidden rounded-lg">
          <m.SwipeToDelete onDelete={() => {}}>
            <div className="bg-slate-900 border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-100 rounded-lg">
              ← Swipe row left
            </div>
          </m.SwipeToDelete>
        </div>
      )
    }))
  ),
  'spectrumui:task-checkbox': makeLazy(() =>
    import('../os-vendor/spectrumui/task-checkbox.tsx').then(m => ({
      default: () => <m.TaskCheckbox label="Self-hosted live build" />
    }))
  ),

  // === BATCH 15 (FINALE): 11 REMAINING SPECTRUMUI TSX DEMOS (484 LIVE OPEN-SOURCE / 826 LIVE TOTAL!) ===
  'spectrumui:task-rows': makeLazy(() =>
    import('../os-vendor/spectrumui/task-rows.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.68] origin-top-left w-[147%]">
            <m.TaskRows
              tasks={[
                { id: 't1', title: 'Mirror registries', status: 'completed' },
                { id: 't2', title: 'Fix demo props', status: 'running' },
                { id: 't3', title: 'Deploy Pages', status: 'queued' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:text-states': makeLazy(() =>
    import('../os-vendor/spectrumui/text-states.tsx').then(m => ({
      default: () => <div className="scale-90 origin-center"><m.TextStates text="Live Motion" /></div>
    }))
  ),
  'spectrumui:thinking-dots': makeLazy(() =>
    import('../os-vendor/spectrumui/thinking-dots.tsx').then(m => ({
      default: () => <m.ThinkingDots />
    }))
  ),
  'spectrumui:tilt-card': makeLazy(() =>
    import('../os-vendor/spectrumui/tilt-card.tsx').then(m => ({
      default: () => (
        <m.TiltCard>
          <m.TiltCardItem className="w-44 h-20 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-sky-300">
            Tilt Card Live
          </m.TiltCardItem>
        </m.TiltCard>
      )
    }))
  ),
  'spectrumui:transfer-funds-card': makeLazy(() =>
    import('../os-vendor/spectrumui/transfer-funds-card.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.58] origin-top-left w-[172%]"><m.TransferFundsCard /></div></div>
    }))
  ),
  'spectrumui:undo-pill': makeLazy(() =>
    import('../os-vendor/spectrumui/undo-pill.tsx').then(m => ({
      default: () => <m.UndoPill open onUndo={() => {}} />
    }))
  ),
  'spectrumui:voice-input': makeLazy(() =>
    import('../os-vendor/spectrumui/voice-input.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.82] origin-center"><m.VoiceInput /></div>
    }))
  ),
  'spectrumui:web-search': makeLazy(() =>
    import('../os-vendor/spectrumui/web-search.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.68] origin-top-left w-[147%]">
            <m.WebSearch
              query="self-hosted animations"
              results={[
                { id: 'r1', title: 'Animations Gallery', domain: 'syedareeb06.github.io', state: 'read' },
                { id: 'r2', title: 'Local Templates', domain: 'github.com', state: 'reading' }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'spectrumui:statusdemo': makeLazy(() =>
    import('../os-vendor/spectrumui/statusdemo.tsx').then(m => ({
      default: () => <div className="scale-[0.85] origin-center"><m.default /></div>
    }))
  ),
  'spectrumui:spinner-dependencies': makeLazy(() =>
    import('../os-vendor/spectrumui/spinner-dependencies.tsx').then(m => ({
      default: () => <m.Spinner />
    }))
  ),
  'spectrumui:infinite-scroll-dependecies': makeLazy(() =>
    import('../os-vendor/spectrumui/infinite-scroll-dependecies.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-32 overflow-hidden rounded-lg border border-slate-700/60 bg-slate-900 p-2 text-xs text-sky-200 text-center">
          <m.default isLoading={false} hasMore={false} next={() => {}}>
            <div>Scroll Sentinel Active</div>
          </m.default>
        </div>
      )
    }))
  ),

  // === BATCH 16: 35 NEWLY UNLOCKED SHADCN/TABLER TSX DEMOS (519 LIVE OPEN-SOURCE / 861 LIVE TOTAL!) ===
  'aceternity:animated-testimonials': makeLazy(() =>
    import('../os-vendor/aceternity/animated-testimonials.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <m.AnimatedTestimonials
              autoplay
              testimonials={[
                { quote: 'Zero external redirects — everything runs right here.', name: 'Areeb', designation: 'Creator', src: sample3 },
                { quote: 'Super clean self-hosted zip exports.', name: 'Maya', designation: 'Designer', src: sample4 }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:carousel': makeLazy(() =>
    import('../os-vendor/aceternity/carousel.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.38] origin-top-left w-[263%]">
            <m.default
              slides={[
                { title: 'Aurora Live', button: 'Explore', src: sample3 },
                { title: 'Motion UI', button: 'Select', src: sample4 },
                { title: 'Shaders', button: 'Preview', src: sample5 }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:floating-dock': makeLazy(() =>
    import('../os-vendor/aceternity/floating-dock.tsx').then(m => ({
      default: () => (
        <m.FloatingDock
          items={[
            { title: 'Home', icon: <span>🏠</span>, href: '#' },
            { title: 'FX', icon: <span>✨</span>, href: '#' },
            { title: 'UI', icon: <span>🧩</span>, href: '#' },
            { title: 'Zip', icon: <span>📦</span>, href: '#' }
          ]}
        />
      )
    }))
  ),
  'aceternity:keyboard': makeLazy(() =>
    import('../os-vendor/aceternity/keyboard.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden flex items-center justify-center">
          <div className="scale-[0.42] origin-center"><m.Keyboard enableSound={false} /></div>
        </div>
      )
    }))
  ),
  'aceternity:features-section-demo-2': makeLazy(() =>
    import('../os-vendor/aceternity/features-section-demo-2.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.38] origin-top-left w-[263%]"><m.default /></div></div>
    }))
  ),
  'kokonutui:gradient-button': makeLazy(() =>
    import('../os-vendor/kokonutui/gradient-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:now-playing': makeLazy(() =>
    import('../os-vendor/kokonutui/now-playing.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.72] origin-center"><m.NowPlaying /></div>
    }))
  ),
  'kokonutui:particle-button': makeLazy(() =>
    import('../os-vendor/kokonutui/particle-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'kokonutui:v0-button': makeLazy(() =>
    import('../os-vendor/kokonutui/v0-button.tsx').then(m => ({
      default: () => <m.default />
    }))
  ),
  'cult-ui:apple-keyboard': makeLazy(() =>
    import('../os-vendor/cult-ui/apple-keyboard.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden flex items-center justify-center"><div className="scale-[0.42] origin-center"><m.AppleKeyboard /></div></div>
    }))
  ),
  'cult-ui:bg-animate-button': makeLazy(() =>
    import('../os-vendor/cult-ui/bg-animate-button.tsx').then(m => ({
      default: () => <m.default>Animate Live</m.default>
    }))
  ),
  'cult-ui:copy-button': makeLazy(() =>
    import('../os-vendor/cult-ui/copy-button.tsx').then(m => ({
      default: () => <m.CopyButton content="npm run build" />
    }))
  ),
  'cult-ui:halo-badge': makeLazy(() =>
    import('../os-vendor/cult-ui/halo-badge.tsx').then(m => ({
      default: () => <m.HaloBadge>Live Self-Hosted</m.HaloBadge>
    }))
  ),
  'bundui:delivery-card': makeLazy(() =>
    import('../os-vendor/bundui/delivery-card.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.75] origin-center">
          <m.default
            address={{ name: 'Areeb Studio', street: '42 Motion Ave', apt: 'Suite 9', city: 'Hyderabad', country: 'India' }}
            delivery={{ type: 'Express Delivery', date: 'Dec 28, 2026', time: '2:00 PM – 5:00 PM' }}
          />
        </div>
      )
    }))
  ),
  'bundui:order-item': makeLazy(() =>
    import('../os-vendor/bundui/order-item.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.78] origin-center">
          <m.OrderItem id="o1" name="UI Kit Pro Pack" price={49} variant="Full License" quantity={1} image={sample3} />
        </div>
      )
    }))
  ),
  'bundui:order-summary': makeLazy(() =>
    import('../os-vendor/bundui/order-summary.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.72] origin-top-left w-[138%]">
            <m.OrderSummary subtotal={120} discount={20} shipping={0} total={100} paidAmount={100} />
          </div>
        </div>
      )
    }))
  ),
  'bundui:payment-method-card': makeLazy(() =>
    import('../os-vendor/bundui/payment-method-card.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.78] origin-center">
          <m.default icon={<span className="text-lg">💳</span>} title="Credit Card" description="Visa ending in 4242" />
        </div>
      )
    }))
  ),
  'bundui:property-card': makeLazy(() =>
    import('../os-vendor/bundui/property-card.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.58] origin-top-left w-[172%]">
            <m.PropertyCard property={{ id: 'p1', image: sample5, price: 420000, type: 'Modern Loft', address: '88 Design Blvd', beds: 3, baths: 2, sqft: 1850 }} />
          </div>
        </div>
      )
    }))
  ),
  'paceui:about': makeLazy(() =>
    import('../os-vendor/paceui/about.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.38] origin-top-left w-[263%]"><m.About /></div></div>
    }))
  ),
  'paceui:cookie-consent-1': makeLazy(() =>
    import('../os-vendor/paceui/cookie-consent-1.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.65] origin-center"><m.CookieConsent1 /></div>
    }))
  ),
  'paceui:cookie-consent-2': makeLazy(() =>
    import('../os-vendor/paceui/cookie-consent-2.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.65] origin-center"><m.CookieConsent2 /></div>
    }))
  ),
  'paceui:features-4': makeLazy(() =>
    import('../os-vendor/paceui/features-4.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.38] origin-top-left w-[263%]"><m.Features4 /></div></div>
    }))
  ),
  'paceui:hero': makeLazy(() =>
    import('../os-vendor/paceui/hero.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.35] origin-top-left w-[285%]"><m.Hero /></div></div>
    }))
  ),
  'coss:alert': makeLazy(() =>
    import('../os-vendor/coss/alert.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.85] origin-center">
          <m.Alert>
            <m.AlertTitle>Self-hosted &amp; verified</m.AlertTitle>
            <m.AlertDescription>861 live components running locally.</m.AlertDescription>
          </m.Alert>
        </div>
      )
    }))
  ),
  'coss:chat-date-pill': makeLazy(() =>
    import('../os-vendor/coss/chat-date-pill.tsx').then(m => ({
      default: () => <m.ChatDatePill>Today · Dec 25</m.ChatDatePill>
    }))
  ),
  'coss:chat-delivery-indicator': makeLazy(() =>
    import('../os-vendor/coss/chat-delivery-indicator.tsx').then(m => ({
      default: () => <m.ChatDeliveryIndicator status="read" label="Read" />
    }))
  ),
  'coss:chat-jump-to-latest-button': makeLazy(() =>
    import('../os-vendor/coss/chat-jump-to-latest-button.tsx').then(m => ({
      default: () => <m.ChatJumpToLatestButton onClick={() => {}} />
    }))
  ),
  'coss:chat-members': makeLazy(() =>
    import('../os-vendor/coss/chat-members.tsx').then(m => ({
      default: () => (
        <div className="w-56 scale-[0.85] origin-center">
          <m.ChatMemberList
            members={[
              { id: '1', name: 'Areeb' },
              { id: '2', name: 'Studio Bot' }
            ]}
          />
        </div>
      )
    }))
  ),
  'coss:chat-message-text': makeLazy(() =>
    import('../os-vendor/coss/chat-message-text.tsx').then(m => ({
      default: () => <m.ChatMessageText text="Hey @team, all 861 live demos are green!" mentions={['@team']} />
    }))
  ),
  'coss:chat-reply-reference': makeLazy(() =>
    import('../os-vendor/coss/chat-reply-reference.tsx').then(m => ({
      default: () => <m.ChatReplyReference author="Areeb" preview="Ship Batch 16 with shadcn shims!" />
    }))
  ),
  'coss:chat-typing-indicator': makeLazy(() =>
    import('../os-vendor/coss/chat-typing-indicator.tsx').then(m => ({
      default: () => <m.ChatTypingIndicator label="Assistant is typing…" visible />
    }))
  ),
  'spectrumui:animatefooter': makeLazy(() =>
    import('../os-vendor/spectrumui/animatefooter.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.default /></div></div>
    }))
  ),
  'spectrumui:demostatus': makeLazy(() =>
    import('../os-vendor/spectrumui/demostatus.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.65] origin-top-left w-[153%]"><m.default /></div></div>
    }))
  ),
  'spectrumui:demousages': makeLazy(() =>
    import('../os-vendor/spectrumui/demousages.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.default /></div></div>
    }))
  ),
  'spectrumui:footer': makeLazy(() =>
    import('../os-vendor/spectrumui/footer.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.default /></div></div>
    }))
  ),

  // === BATCH 17: 34 MORE UNLOCKED TSX DEMOS (553 LIVE OPEN-SOURCE / 895 LIVE TOTAL!) ===
  'cult-ui:organic-button': makeLazy(() =>
    import('../os-vendor/cult-ui/organic-button.tsx').then(m => ({
      default: () => <m.OrganicButton>Organic CTA</m.OrganicButton>
    }))
  ),
  'spectrumui:particlefooter': makeLazy(() =>
    import('../os-vendor/spectrumui/particlefooter.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.default /></div></div>
    }))
  ),
  'spectrumui:testimonials': makeLazy(() =>
    import('../os-vendor/spectrumui/testimonials.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.default /></div></div>
    }))
  ),
  'paceui:cookie-consent-3': makeLazy(() =>
    import('../os-vendor/paceui/cookie-consent-3.tsx').then(m => ({
      default: () => <div className="w-full scale-[0.65] origin-center"><m.CookieConsent3 /></div>
    }))
  ),
  'paceui:flip-reveal': makeLazy(() =>
    import('../os-vendor/paceui/flip-reveal.tsx').then(m => ({
      default: () => (
        <m.FlipReveal keys={['all']}>
          <div className="flex gap-2">
            <m.FlipRevealItem flipKey="a"><div className="rounded-lg bg-sky-500/20 border border-sky-400/40 px-3 py-2 text-xs font-bold text-sky-200">Card A</div></m.FlipRevealItem>
            <m.FlipRevealItem flipKey="b"><div className="rounded-lg bg-indigo-500/20 border border-indigo-400/40 px-3 py-2 text-xs font-bold text-indigo-200">Card B</div></m.FlipRevealItem>
          </div>
        </m.FlipReveal>
      )
    }))
  ),
  'paceui:profile-peek': makeLazy(() =>
    import('../os-vendor/paceui/profile-peek.tsx').then(m => ({
      default: () => (
        <m.ProfilePeek
          trigger={<span className="rounded-full bg-slate-800 border border-slate-700 px-3 py-1.5 text-xs font-bold text-sky-300 cursor-pointer">@areeb</span>}
          content={<div className="p-2 text-xs text-slate-200">Creator · 895 live components</div>}
        />
      )
    }))
  ),
  'paceui:promo-1': makeLazy(() =>
    import('../os-vendor/paceui/promo-1.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.42] origin-top-left w-[238%]"><m.Promo1 /></div></div>
    }))
  ),
  'paceui:rating': makeLazy(() =>
    import('../os-vendor/paceui/rating.tsx').then(m => ({
      default: () => (
        <m.Rating defaultValue={4}>
          <m.RatingStars />
        </m.Rating>
      )
    }))
  ),
  'paceui:reveal-on-scroll': makeLazy(() =>
    import('../os-vendor/paceui/reveal-on-scroll.tsx').then(m => ({
      default: () => (
        <m.RevealOnScroll>
          <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-bold text-sky-300">Reveal On Scroll</div>
        </m.RevealOnScroll>
      )
    }))
  ),
  'paceui:stat-1': makeLazy(() =>
    import('../os-vendor/paceui/stat-1.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.45] origin-top-left w-[222%]"><m.Stat1 /></div></div>
    }))
  ),
  'paceui:stat-2': makeLazy(() =>
    import('../os-vendor/paceui/stat-2.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.45] origin-top-left w-[222%]"><m.Stat2 /></div></div>
    }))
  ),
  'paceui:stat-3': makeLazy(() =>
    import('../os-vendor/paceui/stat-3.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.45] origin-top-left w-[222%]"><m.Stat3 /></div></div>
    }))
  ),
  'paceui:work': makeLazy(() =>
    import('../os-vendor/paceui/work.tsx').then(m => ({
      default: () => <div className="w-full max-h-36 overflow-hidden rounded-lg"><div className="scale-[0.35] origin-top-left w-[285%]"><m.SelectedWork /></div></div>
    }))
  ),
  'coss:chat-unread-divider': makeLazy(() =>
    import('../os-vendor/coss/chat-unread-divider.tsx').then(m => ({
      default: () => <div className="w-56"><m.ChatUnreadDivider>New Messages</m.ChatUnreadDivider></div>
    }))
  ),
  'coss:empty': makeLazy(() =>
    import('../os-vendor/coss/empty.tsx').then(m => ({
      default: () => (
        <m.Empty className="!p-3">
          <m.EmptyHeader>
            <m.EmptyTitle className="text-sm text-slate-100">Nothing here yet</m.EmptyTitle>
            <m.EmptyDescription className="text-xs text-slate-400">Select items to bundle.</m.EmptyDescription>
          </m.EmptyHeader>
        </m.Empty>
      )
    }))
  ),
  'coss:frame': makeLazy(() =>
    import('../os-vendor/coss/frame.tsx').then(m => ({
      default: () => (
        <m.Frame className="w-56">
          <m.FramePanel className="p-3 text-xs text-sky-200">Framed UI Panel</m.FramePanel>
        </m.Frame>
      )
    }))
  ),
  'coss:kbd': makeLazy(() =>
    import('../os-vendor/coss/kbd.tsx').then(m => ({
      default: () => <m.KbdGroup><m.Kbd>⌘</m.Kbd><m.Kbd>K</m.Kbd></m.KbdGroup>
    }))
  ),
  'coss:p-badge-1': makeLazy(() => import('../os-vendor/coss/p-badge-1.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-2': makeLazy(() => import('../os-vendor/coss/p-badge-2.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-3': makeLazy(() => import('../os-vendor/coss/p-badge-3.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-4': makeLazy(() => import('../os-vendor/coss/p-badge-4.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-5': makeLazy(() => import('../os-vendor/coss/p-badge-5.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-6': makeLazy(() => import('../os-vendor/coss/p-badge-6.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-7': makeLazy(() => import('../os-vendor/coss/p-badge-7.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-8': makeLazy(() => import('../os-vendor/coss/p-badge-8.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-9': makeLazy(() => import('../os-vendor/coss/p-badge-9.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-10': makeLazy(() => import('../os-vendor/coss/p-badge-10.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-11': makeLazy(() => import('../os-vendor/coss/p-badge-11.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-12': makeLazy(() => import('../os-vendor/coss/p-badge-12.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-13': makeLazy(() => import('../os-vendor/coss/p-badge-13.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-14': makeLazy(() => import('../os-vendor/coss/p-badge-14.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-15': makeLazy(() => import('../os-vendor/coss/p-badge-15.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-16': makeLazy(() => import('../os-vendor/coss/p-badge-16.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-17': makeLazy(() => import('../os-vendor/coss/p-badge-17.tsx').then(m => ({ default: () => <m.default /> }))),

  // === BATCH 18: 35 MORE UNLOCKED TSX DEMOS (588 LIVE OPEN-SOURCE / 930 LIVE TOTAL!) ===
  'aceternity:tailwindcss-buttons': makeLazy(() =>
    import('../os-vendor/aceternity/tailwindcss-buttons.tsx').then(m => ({
      default: () => (
        <m.ButtonsCard className="!h-24 !w-52 !bg-slate-900 !border-slate-700">
          <button type="button" className="px-4 py-2 rounded-lg bg-sky-500 text-slate-950 font-bold text-xs border-0 cursor-pointer">Styled Button</button>
        </m.ButtonsCard>
      )
    }))
  ),
  'cult-ui:expandable-screen': makeLazy(() =>
    import('../os-vendor/cult-ui/expandable-screen.tsx').then(m => ({
      default: () => (
        <m.ExpandableScreen layoutId="os-exp-screen">
          <m.ExpandableScreenTrigger>
            <button type="button" className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 border-0 cursor-pointer">Expand Screen</button>
          </m.ExpandableScreenTrigger>
          <m.ExpandableScreenContent className="bg-slate-900 p-6 text-slate-100 rounded-xl">
            <h4 className="m-0 mb-2">Expanded Live!</h4>
            <p className="text-xs text-slate-300 m-0">Smooth shared-element screen expansion.</p>
          </m.ExpandableScreenContent>
        </m.ExpandableScreen>
      )
    }))
  ),
  'cult-ui:popover-form': makeLazy(() =>
    import('../os-vendor/cult-ui/popover-form.tsx').then(m => ({
      default: () => <PopoverFormDemo PopoverForm={m.PopoverForm} PopoverFormButton={m.PopoverFormButton} PopoverFormSuccess={m.PopoverFormSuccess} />
    }))
  ),
  'coss:p-badge-18': makeLazy(() => import('../os-vendor/coss/p-badge-18.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-badge-20': makeLazy(() => import('../os-vendor/coss/p-badge-20.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-1': makeLazy(() => import('../os-vendor/coss/p-button-1.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-2': makeLazy(() => import('../os-vendor/coss/p-button-2.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-3': makeLazy(() => import('../os-vendor/coss/p-button-3.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-4': makeLazy(() => import('../os-vendor/coss/p-button-4.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-5': makeLazy(() => import('../os-vendor/coss/p-button-5.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-6': makeLazy(() => import('../os-vendor/coss/p-button-6.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-7': makeLazy(() => import('../os-vendor/coss/p-button-7.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-8': makeLazy(() => import('../os-vendor/coss/p-button-8.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-9': makeLazy(() => import('../os-vendor/coss/p-button-9.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-10': makeLazy(() => import('../os-vendor/coss/p-button-10.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-11': makeLazy(() => import('../os-vendor/coss/p-button-11.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-12': makeLazy(() => import('../os-vendor/coss/p-button-12.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-13': makeLazy(() => import('../os-vendor/coss/p-button-13.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-14': makeLazy(() => import('../os-vendor/coss/p-button-14.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-15': makeLazy(() => import('../os-vendor/coss/p-button-15.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-16': makeLazy(() => import('../os-vendor/coss/p-button-16.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-17': makeLazy(() => import('../os-vendor/coss/p-button-17.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-19': makeLazy(() => import('../os-vendor/coss/p-button-19.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-20': makeLazy(() => import('../os-vendor/coss/p-button-20.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-21': makeLazy(() => import('../os-vendor/coss/p-button-21.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-22': makeLazy(() => import('../os-vendor/coss/p-button-22.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-23': makeLazy(() => import('../os-vendor/coss/p-button-23.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-26': makeLazy(() => import('../os-vendor/coss/p-button-26.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-29': makeLazy(() => import('../os-vendor/coss/p-button-29.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-30': makeLazy(() => import('../os-vendor/coss/p-button-30.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-32': makeLazy(() => import('../os-vendor/coss/p-button-32.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-33': makeLazy(() => import('../os-vendor/coss/p-button-33.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-34': makeLazy(() => import('../os-vendor/coss/p-button-34.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-37': makeLazy(() => import('../os-vendor/coss/p-button-37.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-button-39': makeLazy(() => import('../os-vendor/coss/p-button-39.tsx').then(m => ({ default: () => <m.default /> }))),

  // === BATCH 19: 35 MORE UNLOCKED TSX DEMOS (623 LIVE OPEN-SOURCE / 965 LIVE TOTAL!) ===
  'magicui:hero-video-dialog': makeLazy(() =>
    import('../os-vendor/magicui/hero-video-dialog.tsx').then(m => ({
      default: () => (
        <div className="w-48 overflow-hidden rounded-xl">
          <m.HeroVideoDialog videoSrc="" thumbnailSrc={sample3} thumbnailAlt="Video preview" />
        </div>
      )
    }))
  ),
  'magicui:pointer': makeLazy(() =>
    import('../os-vendor/magicui/pointer.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-24 w-52 items-center justify-center rounded-xl border border-slate-700 bg-slate-900">
          <m.Pointer>
            <span className="rounded-full bg-sky-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">LIVE</span>
          </m.Pointer>
          <span className="text-xs text-slate-300">Hover pointer area</span>
        </div>
      )
    }))
  ),
  'magicui:text-reveal': makeLazy(() =>
    import('../os-vendor/magicui/text-reveal.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-32 overflow-hidden flex items-center justify-center text-sm font-bold text-sky-300">
          <m.TextReveal className="!h-auto">Scroll to reveal text live.</m.TextReveal>
        </div>
      )
    }))
  ),
  'magicui:video-text': makeLazy(() =>
    import('../os-vendor/magicui/video-text.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-56 overflow-hidden rounded-xl bg-slate-950">
          <m.VideoText src="" fontSize={32}>LIVE</m.VideoText>
        </div>
      )
    }))
  ),
  'aceternity:container-scroll-animation': makeLazy(() =>
    import('../os-vendor/aceternity/container-scroll-animation.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.28] origin-top-left w-[357%]">
            <m.ContainerScroll titleComponent={<h3 className="text-white text-3xl">Scroll Container</h3>}>
              <img src={sample6} alt="Container preview" className="w-full h-full object-cover rounded-xl" />
            </m.ContainerScroll>
          </div>
        </div>
      )
    }))
  ),
  'aceternity:macbook-scroll': makeLazy(() =>
    import('../os-vendor/aceternity/macbook-scroll.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg flex items-start justify-center">
          <div className="scale-[0.24] origin-top">
            <m.MacbookScroll title="MacBook Scroll" src={sample4} showGradient={false} />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:parallax-scroll': makeLazy(() =>
    import('../os-vendor/aceternity/parallax-scroll.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <m.ParallaxScroll images={[sample3, sample4, sample5, sample6, sample3, sample4]} />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:sidebar': makeLazy(() =>
    import('../os-vendor/aceternity/sidebar.tsx').then(m => ({
      default: () => (
        <div className="w-full h-28 overflow-hidden rounded-lg border border-slate-700">
          <m.Sidebar>
            <m.SidebarBody className="!h-28 justify-between bg-slate-900">
              <div className="flex flex-col gap-1">
                <m.SidebarLink link={{ label: 'Home', href: '#', icon: <span>🏠</span> }} />
                <m.SidebarLink link={{ label: 'UI Kit', href: '#', icon: <span>🧩</span> }} />
              </div>
            </m.SidebarBody>
          </m.Sidebar>
        </div>
      )
    }))
  ),
  'cult-ui:floating-panel': makeLazy(() =>
    import('../os-vendor/cult-ui/floating-panel.tsx').then(m => ({
      default: () => (
        <m.FloatingPanelRoot>
          <m.FloatingPanelTrigger title="Quick Note">
            <span className="text-xs font-bold">Open Panel</span>
          </m.FloatingPanelTrigger>
          <m.FloatingPanelContent>
            <m.FloatingPanelHeader>Quick Note</m.FloatingPanelHeader>
            <m.FloatingPanelBody>
              <p className="text-xs text-slate-300 m-0 p-2">Floating note panel running live.</p>
            </m.FloatingPanelBody>
          </m.FloatingPanelContent>
        </m.FloatingPanelRoot>
      )
    }))
  ),
  'coss:skeleton': makeLazy(() =>
    import('../os-vendor/coss/skeleton.tsx').then(m => ({
      default: () => (
        <div className="w-48 space-y-2">
          <m.Skeleton className="h-4 w-3/4 rounded" />
          <m.Skeleton className="h-3 w-full rounded" />
          <m.Skeleton className="h-3 w-5/6 rounded" />
        </div>
      )
    }))
  ),
  'coss:spinner': makeLazy(() =>
    import('../os-vendor/coss/spinner.tsx').then(m => ({
      default: () => <m.Spinner className="size-6 text-sky-400" />
    }))
  ),
  'coss:p-button-41': makeLazy(() => import('../os-vendor/coss/p-button-41.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-input-1': makeLazy(() => import('../os-vendor/coss/p-input-1.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-2': makeLazy(() => import('../os-vendor/coss/p-input-2.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-3': makeLazy(() => import('../os-vendor/coss/p-input-3.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-4': makeLazy(() => import('../os-vendor/coss/p-input-4.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-5': makeLazy(() => import('../os-vendor/coss/p-input-5.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-6': makeLazy(() => import('../os-vendor/coss/p-input-6.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-13': makeLazy(() => import('../os-vendor/coss/p-input-13.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-14': makeLazy(() => import('../os-vendor/coss/p-input-14.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-15': makeLazy(() => import('../os-vendor/coss/p-input-15.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-17': makeLazy(() => import('../os-vendor/coss/p-input-17.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-input-19': makeLazy(() => import('../os-vendor/coss/p-input-19.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-1': makeLazy(() => import('../os-vendor/coss/p-textarea-1.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-2': makeLazy(() => import('../os-vendor/coss/p-textarea-2.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-3': makeLazy(() => import('../os-vendor/coss/p-textarea-3.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-4': makeLazy(() => import('../os-vendor/coss/p-textarea-4.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-5': makeLazy(() => import('../os-vendor/coss/p-textarea-5.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-7': makeLazy(() => import('../os-vendor/coss/p-textarea-7.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-8': makeLazy(() => import('../os-vendor/coss/p-textarea-8.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-9': makeLazy(() => import('../os-vendor/coss/p-textarea-9.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-10': makeLazy(() => import('../os-vendor/coss/p-textarea-10.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-13': makeLazy(() => import('../os-vendor/coss/p-textarea-13.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-14': makeLazy(() => import('../os-vendor/coss/p-textarea-14.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),
  'coss:p-textarea-15': makeLazy(() => import('../os-vendor/coss/p-textarea-15.tsx').then(m => ({ default: () => <div className="w-52"><m.default /></div> }))),

  // === BATCH 20 (1,000 LIVE MILESTONE!): 35 FINAL UPSTREAM TSX DEMOS (658 LIVE OPEN-SOURCE / 1,000 LIVE TOTAL!) ===
  'magicui:smooth-cursor': makeLazy(() =>
    import('../os-vendor/magicui/smooth-cursor.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-52 flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900">
          <span className="text-xs font-bold text-sky-300">Spring Cursor Ready</span>
          <m.SmoothCursor />
        </div>
      )
    }))
  ),
  'aceternity:hero-parallax': makeLazy(() =>
    import('../os-vendor/aceternity/hero-parallax.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.26] origin-top-left w-[384%]">
            <m.HeroParallax
              products={[
                { title: 'Aurora', link: '#', thumbnail: sample3 },
                { title: 'Prism', link: '#', thumbnail: sample4 },
                { title: 'Wave', link: '#', thumbnail: sample5 },
                { title: 'Glow', link: '#', thumbnail: sample6 },
                { title: 'Grid', link: '#', thumbnail: sample3 },
                { title: 'Beam', link: '#', thumbnail: sample4 }
              ]}
            />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:parallax-hero-images': makeLazy(() =>
    import('../os-vendor/aceternity/parallax-hero-images.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.35] origin-top-left w-[285%]">
            <m.ParallaxHeroImages images={[sample3, sample4, sample5, sample6]} />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:parallax-scroll-2': makeLazy(() =>
    import('../os-vendor/aceternity/parallax-scroll-2.tsx').then(m => ({
      default: () => (
        <div className="w-full max-h-36 overflow-hidden rounded-lg">
          <div className="scale-[0.42] origin-top-left w-[238%]">
            <m.ParallaxScrollSecond images={[sample3, sample4, sample5, sample6, sample3, sample4]} />
          </div>
        </div>
      )
    }))
  ),
  'aceternity:resizable-navbar': makeLazy(() =>
    import('../os-vendor/aceternity/resizable-navbar.tsx').then(m => ({
      default: () => (
        <div className="w-full scale-[0.72] origin-center">
          <m.Navbar className="!relative !top-auto">
            <m.NavBody>
              <span className="text-xs font-extrabold text-sky-300">STUDIO</span>
              <m.NavItems items={[{ name: 'UI', link: '#' }, { name: 'Motion', link: '#' }, { name: 'Docs', link: '#' }]} />
            </m.NavBody>
          </m.Navbar>
        </div>
      )
    }))
  ),
  'cult-ui:popover': makeLazy(() =>
    import('../os-vendor/cult-ui/popover.tsx').then(m => ({
      default: () => (
        <m.PopoverRoot>
          <m.PopoverTrigger>Quick Action</m.PopoverTrigger>
          <m.PopoverContent>
            <div className="p-3 text-xs text-slate-200">Popover live content!</div>
          </m.PopoverContent>
        </m.PopoverRoot>
      )
    }))
  ),
  'cult-ui:bg-media': makeLazy(() =>
    import('../os-vendor/cult-ui/bg-media.tsx').then(m => ({
      default: () => (
        <div className="relative h-28 w-56 overflow-hidden rounded-xl">
          <m.BackgroundMedia type="image" src={sample4} alt="BG Media" variant="dark" />
          <span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white">BG Media</span>
        </div>
      )
    }))
  ),
  'cult-ui:svg-shapes-animated': makeLazy(() =>
    import('../os-vendor/cult-ui/svg-shapes-animated.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-3 text-sky-300">
          <m.FlowerOfLifeSvg className="size-14" />
          <m.MetatronsCubeSvg className="size-14" />
          <m.GoldenSpiralSvg className="size-14" />
        </div>
      )
    }))
  ),
  'eldoraui:theme-toggle': makeLazy(() =>
    import('../os-vendor/eldoraui/theme-toggle.tsx').then(m => ({
      default: () => <m.ThemeToggle />
    }))
  ),
  'motion-primitives:cursor': makeLazy(() =>
    import('../os-vendor/motion-primitives/cursor.tsx').then(m => ({
      default: () => (
        <div className="relative h-24 w-52 rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center">
          <m.Cursor attachToParent>
            <span className="rounded-full bg-sky-400 px-2 py-0.5 text-[10px] font-bold text-slate-950">Follow</span>
          </m.Cursor>
          <span className="text-xs text-slate-300">Move cursor here</span>
        </div>
      )
    }))
  ),
  'tailark:accel': makeLazy(() => import('../os-vendor/tailark/accel.tsx').then(m => ({ default: () => <m.Accel className="h-8 w-auto text-slate-100" /> }))),
  'tailark:beacon': makeLazy(() => import('../os-vendor/tailark/beacon.tsx').then(m => ({ default: () => <m.Beacon className="h-8 w-auto text-slate-100" /> }))),
  'tailark:bolt': makeLazy(() => import('../os-vendor/tailark/bolt.tsx').then(m => ({ default: () => <m.Bolt className="h-8 w-auto text-slate-100" /> }))),
  'tailark:cisco': makeLazy(() => import('../os-vendor/tailark/cisco.tsx').then(m => ({ default: () => <m.Cisco className="h-8 w-auto text-slate-100" /> }))),
  'tailark:cloudflare': makeLazy(() => import('../os-vendor/tailark/cloudflare.tsx').then(m => ({ default: () => <m.Cloudflare className="h-8 w-auto" /> }))),
  'tailark:gemini': makeLazy(() => import('../os-vendor/tailark/gemini.tsx').then(m => ({ default: () => <m.Gemini className="h-10 w-auto" /> }))),
  'tailark:google-palm': makeLazy(() => import('../os-vendor/tailark/google-palm.tsx').then(m => ({ default: () => <m.GooglePaLM className="h-10 w-auto" /> }))),
  'tailark:hulu': makeLazy(() => import('../os-vendor/tailark/hulu.tsx').then(m => ({ default: () => <m.Hulu className="h-7 w-auto text-emerald-400" /> }))),
  'tailark:intellij': makeLazy(() => import('../os-vendor/tailark/intellij.tsx').then(m => ({ default: () => <m.IntelliJIDEA className="h-10 w-auto" /> }))),
  'tailark:leap-wallet': makeLazy(() => import('../os-vendor/tailark/leap-wallet.tsx').then(m => ({ default: () => <m.LeapWallet className="h-10 w-auto" /> }))),
  'tailark:logo': makeLazy(() => import('../os-vendor/tailark/logo.tsx').then(m => ({ default: () => <m.Logo className="h-8 w-auto text-slate-100" /> }))),
  'tailark:magicui': makeLazy(() => import('../os-vendor/tailark/magicui.tsx').then(m => ({ default: () => <m.default className="h-10 w-auto" /> }))),
  'tailark:media-wiki': makeLazy(() => import('../os-vendor/tailark/media-wiki.tsx').then(m => ({ default: () => <m.MediaWiki className="h-10 w-auto text-slate-100" /> }))),
  'tailark:mediawiki': makeLazy(() => import('../os-vendor/tailark/mediawiki.tsx').then(m => ({ default: () => <m.default className="h-10 w-auto text-slate-100" /> }))),
  'tailark:open-ai': makeLazy(() => import('../os-vendor/tailark/open-ai.tsx').then(m => ({ default: () => <m.OpenAI className="h-10 w-auto text-slate-100" /> }))),
  'tailark:paypal': makeLazy(() => import('../os-vendor/tailark/paypal.tsx').then(m => ({ default: () => <m.PayPal className="h-9 w-auto" /> }))),
  'tailark:polars': makeLazy(() => import('../os-vendor/tailark/polars.tsx').then(m => ({ default: () => <m.Polars className="h-10 w-auto" /> }))),
  'tailark:prime': makeLazy(() => import('../os-vendor/tailark/prime.tsx').then(m => ({ default: () => <m.Primevideo className="h-8 w-auto text-sky-400" /> }))),
  'tailark:sequoia': makeLazy(() => import('../os-vendor/tailark/sequoia.tsx').then(m => ({ default: () => <m.Sequoia className="h-7 w-auto text-emerald-400" /> }))),
  'tailark:spotify': makeLazy(() => import('../os-vendor/tailark/spotify.tsx').then(m => ({ default: () => <m.Spotify className="h-10 w-auto" /> }))),
  'tailark:stripe': makeLazy(() => import('../os-vendor/tailark/stripe.tsx').then(m => ({ default: () => <m.Stripe className="h-8 w-auto text-indigo-400" /> }))),
  'tailark:sva': makeLazy(() => import('../os-vendor/tailark/sva.tsx').then(m => ({ default: () => <m.SVA className="h-9 w-auto text-slate-100" /> }))),
  'tailark:tailwindcss': makeLazy(() => import('../os-vendor/tailark/tailwindcss.tsx').then(m => ({ default: () => <m.TailwindCSS className="h-8 w-auto" /> }))),
  'tailark:vercel': makeLazy(() => import('../os-vendor/tailark/vercel.tsx').then(m => ({ default: () => <m.Vercel className="h-8 w-auto text-slate-100" /> }))),
  'tailark:vs-code': makeLazy(() => import('../os-vendor/tailark/vs-code.tsx').then(m => ({ default: () => <m.VisualStudioCode className="h-10 w-auto" /> }))),
  // --- Batch 21 (+42 live upstream TSX components unlocked via zero-dep UI shims) ---
  'aceternity:background-cubes-grid': makeLazy(() =>
    import('../os-vendor/aceternity/background-cubes-grid.tsx').then(m => ({
      default: () => (
        <div className="relative h-40 w-64 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          <m.BackgroundCubesGrid className="h-full w-full" />
        </div>
      )
    }))
  ),
  'aceternity:canvas-reveal-effect': makeLazy(() =>
    import('../os-vendor/aceternity/canvas-reveal-effect.tsx').then(m => ({
      default: () => (
        <div className="relative h-36 w-60 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          <m.CanvasRevealEffect animationSpeed={3} containerClassName="bg-slate-950" colors={[[56, 189, 248], [168, 85, 247]]} dotSize={2} />
        </div>
      )
    }))
  ),
  'cult-ui:svg-bands': makeLazy(() =>
    import('../os-vendor/cult-ui/svg-bands.tsx').then(m => ({
      default: () => (
        <div className="flex w-56 flex-col gap-2 text-sky-400">
          <m.FlatSingleAngleBandSvg className="h-8 w-full" />
          <m.CastleWallBandSvg className="h-8 w-full text-purple-400" />
          <m.SymmetricVBandSvg className="h-8 w-full text-emerald-400" />
        </div>
      )
    }))
  ),
  'cult-ui:svg-shapes': makeLazy(() =>
    import('../os-vendor/cult-ui/svg-shapes.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-3 text-sky-400">
          <m.TriangleShapeSvg className="size-10" />
          <m.CircleShapeSvg className="size-10 text-purple-400" />
          <m.EllipseShapeSvg className="size-10 text-emerald-400" />
          <m.SemicircleShapeSvg className="size-10 text-amber-400" />
        </div>
      )
    }))
  ),
  'eldoraui:browser': makeLazy(() =>
    import('../os-vendor/eldoraui/browser.tsx').then(m => ({
      default: () => (
        <div className="w-64 origin-center scale-90">
          <m.Browser image={sample4} initialUrl="https://syedareeb06.github.io/animations/" showWindowControls />
        </div>
      )
    }))
  ),
  'eldoraui:github-inline-comments': makeLazy(() =>
    import('../os-vendor/eldoraui/github-inline-comments.tsx').then(m => ({
      default: () => (
        <div className="w-64 max-h-40 overflow-hidden rounded-lg text-[10px]">
          <m.default
            fileName="App.tsx"
            diff={[
              { kind: 'hunk', content: '@@ -12,4 +12,4 @@' },
              { kind: 'context', old: 12, new: 12, content: 'export function Hero() {' },
              { kind: 'del', old: 13, new: null, content: '  return <h1>Hello</h1>' },
              { kind: 'add', old: null, new: 13, content: '  return <Sparkles>Live</Sparkles>' },
            ]}
          />
        </div>
      )
    }))
  ),
  'eldoraui:novatrix-background': makeLazy(() =>
    import('../os-vendor/eldoraui/novatrix-background.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-slate-800">
          <m.default color={[0.3, 0.7, 1]} speed={1.0} amplitude={0.12} mouseReact />
        </div>
      )
    }))
  ),
  'eldoraui:photon-beam': makeLazy(() =>
    import('../os-vendor/eldoraui/photon-beam.tsx').then(m => ({
      default: () => (
        <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:lightbox-grid': makeLazy(() =>
    import('../os-vendor/kokonutui/lightbox-grid.tsx').then(m => ({
      default: () => (
        <div className="w-60 max-h-44 overflow-hidden">
          <m.default
            images={[
              { src: sample3, alt: 'Gallery shot 1', width: 800, height: 600, caption: 'Studio Wave' },
              { src: sample4, alt: 'Gallery shot 2', width: 800, height: 600, caption: 'Glass Horizon' },
              { src: sample5, alt: 'Gallery shot 3', width: 800, height: 600, caption: 'Neon Drift' },
              { src: sample6, alt: 'Gallery shot 4', width: 800, height: 600, caption: 'Midnight Grid' },
            ]}
          />
        </div>
      )
    }))
  ),
  'kokonutui:stack-panel': makeLazy(() =>
    import('../os-vendor/kokonutui/stack-panel.tsx').then(m => ({
      default: () => (
        <div className="w-60 scale-90 origin-center">
          <m.default />
        </div>
      )
    }))
  ),
  'kokonutui:switch-button': makeLazy(() =>
    import('../os-vendor/kokonutui/switch-button.tsx').then(m => ({
      default: () => <m.default size="default" showLabel />
    }))
  ),
  'magicui:animated-theme-toggler': makeLazy(() =>
    import('../os-vendor/magicui/animated-theme-toggler.tsx').then(m => ({
      default: () => {
        const [dark, setDark] = useState(true);
        return (
          <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-xs transition-colors ${dark ? 'border-slate-700 bg-slate-900 text-slate-100' : 'border-slate-300 bg-slate-100 text-slate-900'}`}>
            <span>{dark ? 'Dark' : 'Light'}</span>
            <m.AnimatedThemeToggler theme={dark ? 'dark' : 'light'} onThemeChange={t => setDark(t === 'dark')} />
          </div>
        );
      }
    }))
  ),
  'magicui:icon-cloud': makeLazy(() =>
    import('../os-vendor/magicui/icon-cloud.tsx').then(m => ({
      default: () => (
        <div className="flex h-40 w-40 items-center justify-center overflow-hidden scale-75">
          <m.IconCloud images={[sample3, sample4, sample5, sample6, sample3, sample4, sample5, sample6]} showControl={false} />
        </div>
      )
    }))
  ),
  'motion-primitives:in-view': makeLazy(() =>
    import('../os-vendor/motion-primitives/in-view.tsx').then(m => ({
      default: () => (
        <m.InView
          variants={{ hidden: { opacity: 0, y: 12, filter: 'blur(4px)' }, visible: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
          transition={{ duration: 0.45 }}
        >
          <div className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs font-medium text-sky-300">
            Animated In View
          </div>
        </m.InView>
      )
    }))
  ),
  'paceui:ai-response-writer': makeLazy(() =>
    import('../os-vendor/paceui/ai-response-writer.tsx').then(m => ({
      default: () => (
        <m.AiResponseWriter
          className="h-24 w-60 rounded-xl border border-slate-700 bg-slate-900 p-3 text-xs leading-relaxed text-slate-200"
          text="Streaming response complete. All components are self-hosted and ready to copy into your project."
        />
      )
    }))
  ),
  'paceui:ai-suggestions': makeLazy(() =>
    import('../os-vendor/paceui/ai-suggestions.tsx').then(m => ({
      default: () => (
        <div className="w-60 overflow-hidden">
          <m.AISuggestions>
            <m.AISuggestion suggestion="Build landing hero" />
            <m.AISuggestion suggestion="Add pricing table" />
            <m.AISuggestion suggestion="Export ZIP" />
          </m.AISuggestions>
        </div>
      )
    }))
  ),
  'paceui:animated-stack': makeLazy(() =>
    import('../os-vendor/paceui/animated-stack.tsx').then(m => ({
      default: () => (
        <div className="w-52">
          <m.AnimatedStack visibleCount={3} gap={6} offset={6}>
            <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100">Notification 1 · Deployed</div>
            <div className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-200">Notification 2 · Synced</div>
            <div className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs text-slate-300">Notification 3 · Ready</div>
          </m.AnimatedStack>
        </div>
      )
    }))
  ),
  'paceui:distort-text': makeLazy(() =>
    import('../os-vendor/paceui/distort-text.tsx').then(m => ({
      default: () => (
        <m.DistortText className="cursor-crosshair text-sm font-bold tracking-wide text-sky-300">
          Hover to distort text
        </m.DistortText>
      )
    }))
  ),
  'paceui:education-1': makeLazy(() =>
    import('../os-vendor/paceui/education-1.tsx').then(m => ({
      default: () => <div className="w-64 max-h-40 overflow-hidden scale-75 origin-center"><m.Education1 /></div>
    }))
  ),
  'paceui:liquid-cursor': makeLazy(() =>
    import('../os-vendor/paceui/liquid-cursor.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
          <m.LiquidCursor size={34} />
          <span className="text-xs text-slate-300">Move cursor inside</span>
        </div>
      )
    }))
  ),
  'paceui:liquid-glass': makeLazy(() =>
    import('../os-vendor/paceui/liquid-glass.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-gradient-to-br from-sky-500/30 via-slate-900 to-purple-500/30">
          <m.LiquidGlass width={72} height={72} borderRadius={18} />
          <span className="text-xs font-semibold text-white">Liquid Glass</span>
        </div>
      )
    }))
  ),
  'paceui:overlay-effect': makeLazy(() =>
    import('../os-vendor/paceui/overlay-effect.tsx').then(m => ({
      default: () => (
        <div className="relative flex h-28 w-56 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-950">
          <m.OverlayEffect effect="type-2" />
          <span className="relative z-10 text-xs font-semibold text-sky-200">Overlay Effect</span>
        </div>
      )
    }))
  ),
  'paceui:rolling-number': makeLazy(() =>
    import('../os-vendor/paceui/rolling-number.tsx').then(m => ({
      default: () => (
        <div className="flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-2xl font-bold text-sky-300">
          <m.RollingNumber targetNumber={4829} duration={1.4} height={32} />
        </div>
      )
    }))
  ),
  'paceui:stagger-on-scroll': makeLazy(() =>
    import('../os-vendor/paceui/stagger-on-scroll.tsx').then(m => ({
      default: () => (
        <m.StaggerOnScroll effect="scale" className="grid grid-cols-3 gap-2">
          <div className="h-10 w-12 rounded-lg bg-sky-500/30 border border-sky-400/40" />
          <div className="h-10 w-12 rounded-lg bg-purple-500/30 border border-purple-400/40" />
          <div className="h-10 w-12 rounded-lg bg-emerald-500/30 border border-emerald-400/40" />
        </m.StaggerOnScroll>
      )
    }))
  ),
  'paceui:testimonials-1': makeLazy(() =>
    import('../os-vendor/paceui/testimonials-1.tsx').then(m => ({
      default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.6] origin-center"><m.Testimonials1 /></div>
    }))
  ),
  'paceui:tilt-card': makeLazy(() =>
    import('../os-vendor/paceui/tilt-card.tsx').then(m => ({
      default: () => (
        <m.TiltCard maxTilt={14} className="rounded-xl border border-slate-700 bg-gradient-to-br from-slate-800 to-slate-900 px-5 py-4 text-xs font-semibold text-slate-100">
          Hover to 3D Tilt
        </m.TiltCard>
      )
    }))
  ),
  'paceui:widget-1': makeLazy(() =>
    import('../os-vendor/paceui/widget-1.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.Widget1 /></div>
    }))
  ),
  'paceui:widget-5': makeLazy(() =>
    import('../os-vendor/paceui/widget-5.tsx').then(m => ({
      default: () => <div className="scale-75 origin-center"><m.Widget5 /></div>
    }))
  ),
  'spectrumui:accordion-card': makeLazy(() => import('../os-vendor/spectrumui/accordion-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'spectrumui:accordion-filled': makeLazy(() => import('../os-vendor/spectrumui/accordion-filled.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'spectrumui:accordion-generative': makeLazy(() => import('../os-vendor/spectrumui/accordion-generative.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'spectrumui:accordion-ghost': makeLazy(() => import('../os-vendor/spectrumui/accordion-ghost.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'spectrumui:alerttwo': makeLazy(() => import('../os-vendor/spectrumui/alerttwo.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'spectrumui:circular': makeLazy(() => import('../os-vendor/spectrumui/circular.tsx').then(m => ({ default: () => <div className="scale-75 origin-center"><m.default /></div> }))),
  'spectrumui:kanbanboard': makeLazy(() => import('../os-vendor/spectrumui/kanbanboard.tsx').then(m => ({ default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.6] origin-center"><m.default /></div> }))),
  'spectrumui:skeleton-card': makeLazy(() => import('../os-vendor/spectrumui/skeleton-card.tsx').then(m => ({ default: () => <div className="scale-90 origin-center"><m.SkeletonCard /></div> }))),
  'spectrumui:spinner-size': makeLazy(() => import('../os-vendor/spectrumui/spinner-size.tsx').then(m => ({ default: () => <m.default /> }))),
  'spectrumui:spinner-toggle': makeLazy(() => import('../os-vendor/spectrumui/spinner-toggle.tsx').then(m => ({ default: () => <m.default /> }))),
  'spectrumui:spinner-with-text': makeLazy(() => import('../os-vendor/spectrumui/spinner-with-text.tsx').then(m => ({ default: () => <m.default /> }))),
  'tailark:suggestion': makeLazy(() =>
    import('../os-vendor/tailark/suggestion.tsx').then(m => ({
      default: () => (
        <m.Suggestions className="w-56">
          <m.Suggestion suggestion="Create hero" />
          <m.Suggestion suggestion="Dark mode" />
        </m.Suggestions>
      )
    }))
  ),
  'tailark:vs-codium': makeLazy(() => import('../os-vendor/tailark/vs-codium.tsx').then(m => ({ default: () => <m.VSCodium className="h-10 w-auto" /> }))),
  'tailark:y-combinator': makeLazy(() => import('../os-vendor/tailark/y-combinator.tsx').then(m => ({ default: () => <m.YCombinator className="h-10 w-auto" /> }))),
  // --- Batch 22 (+46 live upstream TSX components) ---
  'coss:p-accordion-1': makeLazy(() => import('../os-vendor/coss/p-accordion-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-accordion-2': makeLazy(() => import('../os-vendor/coss/p-accordion-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-accordion-3': makeLazy(() => import('../os-vendor/coss/p-accordion-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-accordion-4': makeLazy(() => import('../os-vendor/coss/p-accordion-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-1': makeLazy(() => import('../os-vendor/coss/p-alert-1.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-2': makeLazy(() => import('../os-vendor/coss/p-alert-2.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-3': makeLazy(() => import('../os-vendor/coss/p-alert-3.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-4': makeLazy(() => import('../os-vendor/coss/p-alert-4.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-5': makeLazy(() => import('../os-vendor/coss/p-alert-5.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-6': makeLazy(() => import('../os-vendor/coss/p-alert-6.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-alert-7': makeLazy(() => import('../os-vendor/coss/p-alert-7.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-avatar-1': makeLazy(() => import('../os-vendor/coss/p-avatar-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-10': makeLazy(() => import('../os-vendor/coss/p-avatar-10.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-11': makeLazy(() => import('../os-vendor/coss/p-avatar-11.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-12': makeLazy(() => import('../os-vendor/coss/p-avatar-12.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-13': makeLazy(() => import('../os-vendor/coss/p-avatar-13.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-14': makeLazy(() => import('../os-vendor/coss/p-avatar-14.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-15': makeLazy(() => import('../os-vendor/coss/p-avatar-15.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-16': makeLazy(() => import('../os-vendor/coss/p-avatar-16.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-17': makeLazy(() => import('../os-vendor/coss/p-avatar-17.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-18': makeLazy(() => import('../os-vendor/coss/p-avatar-18.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-19': makeLazy(() => import('../os-vendor/coss/p-avatar-19.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-20': makeLazy(() => import('../os-vendor/coss/p-avatar-20.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-21': makeLazy(() => import('../os-vendor/coss/p-avatar-21.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-3': makeLazy(() => import('../os-vendor/coss/p-avatar-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-4': makeLazy(() => import('../os-vendor/coss/p-avatar-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-5': makeLazy(() => import('../os-vendor/coss/p-avatar-5.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-6': makeLazy(() => import('../os-vendor/coss/p-avatar-6.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-7': makeLazy(() => import('../os-vendor/coss/p-avatar-7.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-8': makeLazy(() => import('../os-vendor/coss/p-avatar-8.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-avatar-9': makeLazy(() => import('../os-vendor/coss/p-avatar-9.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-badge-19': makeLazy(() => import('../os-vendor/coss/p-badge-19.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-button-27': makeLazy(() => import('../os-vendor/coss/p-button-27.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-button-28': makeLazy(() => import('../os-vendor/coss/p-button-28.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-checkbox-2': makeLazy(() => import('../os-vendor/coss/p-checkbox-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-checkbox-3': makeLazy(() => import('../os-vendor/coss/p-checkbox-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-checkbox-4': makeLazy(() => import('../os-vendor/coss/p-checkbox-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-progress-1': makeLazy(() => import('../os-vendor/coss/p-progress-1.tsx').then(m => ({ default: () => <div className="w-56"><m.default /></div> }))),
  'coss:p-progress-2': makeLazy(() => import('../os-vendor/coss/p-progress-2.tsx').then(m => ({ default: () => <div className="w-56"><m.default /></div> }))),
  'coss:p-progress-3': makeLazy(() => import('../os-vendor/coss/p-progress-3.tsx').then(m => ({ default: () => <div className="w-56"><m.default /></div> }))),
  'coss:p-separator-1': makeLazy(() => import('../os-vendor/coss/p-separator-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-skeleton-1': makeLazy(() => import('../os-vendor/coss/p-skeleton-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-skeleton-2': makeLazy(() => import('../os-vendor/coss/p-skeleton-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-switch-3': makeLazy(() => import('../os-vendor/coss/p-switch-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-switch-4': makeLazy(() => import('../os-vendor/coss/p-switch-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'kokonutui:ai-3d-model': makeLazy(() => import('../os-vendor/kokonutui/ai-3d-model.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden rounded-xl"><m.default /></div> }))),
  // --- Batch 23 (+54 live upstream TSX components — 800 UPSTREAM!) ---
  'coss:p-group-10': makeLazy(() => import('../os-vendor/coss/p-group-10.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-12': makeLazy(() => import('../os-vendor/coss/p-group-12.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-16': makeLazy(() => import('../os-vendor/coss/p-group-16.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-17': makeLazy(() => import('../os-vendor/coss/p-group-17.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-20': makeLazy(() => import('../os-vendor/coss/p-group-20.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-7': makeLazy(() => import('../os-vendor/coss/p-group-7.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-8': makeLazy(() => import('../os-vendor/coss/p-group-8.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-group-9': makeLazy(() => import('../os-vendor/coss/p-group-9.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-12': makeLazy(() => import('../os-vendor/coss/p-input-12.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-16': makeLazy(() => import('../os-vendor/coss/p-input-16.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-7': makeLazy(() => import('../os-vendor/coss/p-input-7.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-9': makeLazy(() => import('../os-vendor/coss/p-input-9.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-1': makeLazy(() => import('../os-vendor/coss/p-input-group-1.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-10': makeLazy(() => import('../os-vendor/coss/p-input-group-10.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-13': makeLazy(() => import('../os-vendor/coss/p-input-group-13.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-14': makeLazy(() => import('../os-vendor/coss/p-input-group-14.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-15': makeLazy(() => import('../os-vendor/coss/p-input-group-15.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-16': makeLazy(() => import('../os-vendor/coss/p-input-group-16.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-2': makeLazy(() => import('../os-vendor/coss/p-input-group-2.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-20': makeLazy(() => import('../os-vendor/coss/p-input-group-20.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-21': makeLazy(() => import('../os-vendor/coss/p-input-group-21.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-22': makeLazy(() => import('../os-vendor/coss/p-input-group-22.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-23': makeLazy(() => import('../os-vendor/coss/p-input-group-23.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-24': makeLazy(() => import('../os-vendor/coss/p-input-group-24.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-26': makeLazy(() => import('../os-vendor/coss/p-input-group-26.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-28': makeLazy(() => import('../os-vendor/coss/p-input-group-28.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-29': makeLazy(() => import('../os-vendor/coss/p-input-group-29.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-3': makeLazy(() => import('../os-vendor/coss/p-input-group-3.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-4': makeLazy(() => import('../os-vendor/coss/p-input-group-4.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-5': makeLazy(() => import('../os-vendor/coss/p-input-group-5.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-input-group-9': makeLazy(() => import('../os-vendor/coss/p-input-group-9.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.default /></div> }))),
  'coss:p-scroll-area-1': makeLazy(() => import('../os-vendor/coss/p-scroll-area-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-36 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-scroll-area-2': makeLazy(() => import('../os-vendor/coss/p-scroll-area-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-36 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-scroll-area-3': makeLazy(() => import('../os-vendor/coss/p-scroll-area-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-36 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-scroll-area-4': makeLazy(() => import('../os-vendor/coss/p-scroll-area-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-36 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-scroll-area-5': makeLazy(() => import('../os-vendor/coss/p-scroll-area-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-36 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-1': makeLazy(() => import('../os-vendor/coss/p-tabs-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-10': makeLazy(() => import('../os-vendor/coss/p-tabs-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-11': makeLazy(() => import('../os-vendor/coss/p-tabs-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-12': makeLazy(() => import('../os-vendor/coss/p-tabs-12.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-13': makeLazy(() => import('../os-vendor/coss/p-tabs-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-14': makeLazy(() => import('../os-vendor/coss/p-tabs-14.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-15': makeLazy(() => import('../os-vendor/coss/p-tabs-15.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-2': makeLazy(() => import('../os-vendor/coss/p-tabs-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-3': makeLazy(() => import('../os-vendor/coss/p-tabs-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-4': makeLazy(() => import('../os-vendor/coss/p-tabs-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-5': makeLazy(() => import('../os-vendor/coss/p-tabs-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-6': makeLazy(() => import('../os-vendor/coss/p-tabs-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-7': makeLazy(() => import('../os-vendor/coss/p-tabs-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-8': makeLazy(() => import('../os-vendor/coss/p-tabs-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tabs-9': makeLazy(() => import('../os-vendor/coss/p-tabs-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'coss:p-tooltip-1': makeLazy(() => import('../os-vendor/coss/p-tooltip-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-tooltip-4': makeLazy(() => import('../os-vendor/coss/p-tooltip-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'paceui:native-ai-follow-ups-index': makeLazy(() => import('../os-vendor/paceui/native-ai-follow-ups-index.tsx').then(m => ({ default: () => <div className="w-60"><m.ChatSuggestions suggestions={['Summarize', 'Add chart', 'Export ZIP']} onSelect={() => {}} /></div> }))),
  // --- Batch 24 (+76 live upstream TSX: Recharts, Halo, coss dialogs/drawers/menus/sheets!) ---
  'bundui:theme-toggle': makeLazy(() => import('../os-vendor/bundui/theme-toggle.tsx').then(m => ({ default: () => <m.default /> }))),
  'coss:p-card-1': makeLazy(() => import('../os-vendor/coss/p-card-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-card-2': makeLazy(() => import('../os-vendor/coss/p-card-2.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-card-3': makeLazy(() => import('../os-vendor/coss/p-card-3.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-card-4': makeLazy(() => import('../os-vendor/coss/p-card-4.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-card-5': makeLazy(() => import('../os-vendor/coss/p-card-5.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-card-6': makeLazy(() => import('../os-vendor/coss/p-card-6.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-card-7': makeLazy(() => import('../os-vendor/coss/p-card-7.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center"><m.default /></div> }))),
  'coss:p-dialog-1': makeLazy(() => import('../os-vendor/coss/p-dialog-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-dialog-2': makeLazy(() => import('../os-vendor/coss/p-dialog-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-dialog-3': makeLazy(() => import('../os-vendor/coss/p-dialog-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-dialog-5': makeLazy(() => import('../os-vendor/coss/p-dialog-5.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-dialog-6': makeLazy(() => import('../os-vendor/coss/p-dialog-6.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-1': makeLazy(() => import('../os-vendor/coss/p-drawer-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-10': makeLazy(() => import('../os-vendor/coss/p-drawer-10.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-11': makeLazy(() => import('../os-vendor/coss/p-drawer-11.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-14': makeLazy(() => import('../os-vendor/coss/p-drawer-14.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-2': makeLazy(() => import('../os-vendor/coss/p-drawer-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-3': makeLazy(() => import('../os-vendor/coss/p-drawer-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-4': makeLazy(() => import('../os-vendor/coss/p-drawer-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-5': makeLazy(() => import('../os-vendor/coss/p-drawer-5.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-6': makeLazy(() => import('../os-vendor/coss/p-drawer-6.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-7': makeLazy(() => import('../os-vendor/coss/p-drawer-7.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-8': makeLazy(() => import('../os-vendor/coss/p-drawer-8.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-drawer-9': makeLazy(() => import('../os-vendor/coss/p-drawer-9.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-1': makeLazy(() => import('../os-vendor/coss/p-menu-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-2': makeLazy(() => import('../os-vendor/coss/p-menu-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-3': makeLazy(() => import('../os-vendor/coss/p-menu-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-4': makeLazy(() => import('../os-vendor/coss/p-menu-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-5': makeLazy(() => import('../os-vendor/coss/p-menu-5.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-6': makeLazy(() => import('../os-vendor/coss/p-menu-6.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-7': makeLazy(() => import('../os-vendor/coss/p-menu-7.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-8': makeLazy(() => import('../os-vendor/coss/p-menu-8.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-menu-9': makeLazy(() => import('../os-vendor/coss/p-menu-9.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-popover-1': makeLazy(() => import('../os-vendor/coss/p-popover-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-popover-2': makeLazy(() => import('../os-vendor/coss/p-popover-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-popover-3': makeLazy(() => import('../os-vendor/coss/p-popover-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-sheet-1': makeLazy(() => import('../os-vendor/coss/p-sheet-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-sheet-2': makeLazy(() => import('../os-vendor/coss/p-sheet-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-sheet-3': makeLazy(() => import('../os-vendor/coss/p-sheet-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-1': makeLazy(() => import('../os-vendor/coss/p-toggle-group-1.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-2': makeLazy(() => import('../os-vendor/coss/p-toggle-group-2.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-3': makeLazy(() => import('../os-vendor/coss/p-toggle-group-3.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-4': makeLazy(() => import('../os-vendor/coss/p-toggle-group-4.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-5': makeLazy(() => import('../os-vendor/coss/p-toggle-group-5.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-6': makeLazy(() => import('../os-vendor/coss/p-toggle-group-6.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-7': makeLazy(() => import('../os-vendor/coss/p-toggle-group-7.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-8': makeLazy(() => import('../os-vendor/coss/p-toggle-group-8.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'coss:p-toggle-group-9': makeLazy(() => import('../os-vendor/coss/p-toggle-group-9.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.default /></div> }))),
  'cult-ui:color-picker': makeLazy(() => import('../os-vendor/cult-ui/color-picker.tsx').then(m => ({ default: () => <div className="scale-90 origin-center"><m.ColorPicker color="#38bdf8" onChange={() => {}} /></div> }))),
  'cult-ui:halo-button': makeLazy(() => import('../os-vendor/cult-ui/halo-button.tsx').then(m => ({ default: () => <div className="flex items-center gap-2"><m.HaloButton>Get Started</m.HaloButton><m.HaloButton variant="outline">Docs</m.HaloButton></div> }))),
  'cult-ui:halo-input': makeLazy(() => import('../os-vendor/cult-ui/halo-input.tsx').then(m => ({ default: () => <div className="w-56"><m.HaloInput placeholder="Enter email..." /></div> }))),
  'cult-ui:halo-notification': makeLazy(() => import('../os-vendor/cult-ui/halo-notification.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.HaloPolishedToastSurface title="Deployed" description="All 1,200+ components are live." /></div> }))),
  'cult-ui:halo-progress': makeLazy(() => import('../os-vendor/cult-ui/halo-progress.tsx').then(m => ({ default: () => <div className="w-56"><m.HaloProgress label="Build progress" value={74} showValue /></div> }))),
  'cult-ui:halo-segmented': makeLazy(() => import('../os-vendor/cult-ui/halo-segmented.tsx').then(m => ({ default: () => <m.HaloSegmented items={[{ value: 'day', label: 'Day' }, { value: 'wk', label: 'Week' }, { value: 'mo', label: 'Month' }]} defaultValue="wk" /> }))),
  'cult-ui:halo-switch': makeLazy(() => import('../os-vendor/cult-ui/halo-switch.tsx').then(m => ({ default: () => <label className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer"><m.HaloSwitch defaultChecked /> Live FX</label> }))),
  'cult-ui:halo-tabs': makeLazy(() => import('../os-vendor/cult-ui/halo-tabs.tsx').then(m => ({ default: () => <m.HaloTabs defaultValue="a" className="w-56"><m.HaloTabsList><m.HaloTabsTrigger value="a">Preview</m.HaloTabsTrigger><m.HaloTabsTrigger value="b">Code</m.HaloTabsTrigger></m.HaloTabsList></m.HaloTabs> }))),
  'cult-ui:halo-toggle-group': makeLazy(() => import('../os-vendor/cult-ui/halo-toggle-group.tsx').then(m => ({ default: () => <m.HaloToggleGroup items={[{ value: 'l', label: 'Left' }, { value: 'c', label: 'Center' }, { value: 'r', label: 'Right' }]} defaultValue="c" /> }))),
  'paceui:analytics-2': makeLazy(() => import('../os-vendor/paceui/analytics-2.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Analytics2 /></div> }))),
  'paceui:analytics-3': makeLazy(() => import('../os-vendor/paceui/analytics-3.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Analytics3 /></div> }))),
  'paceui:analytics-4': makeLazy(() => import('../os-vendor/paceui/analytics-4.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Analytics4 /></div> }))),
  'paceui:finance-1': makeLazy(() => import('../os-vendor/paceui/finance-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Finance1 /></div> }))),
  'paceui:health-1': makeLazy(() => import('../os-vendor/paceui/health-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Health1 /></div> }))),
  'paceui:notification-1': makeLazy(() => import('../os-vendor/paceui/notification-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Notification1 /></div> }))),
  'paceui:patient-insights-chart': makeLazy(() => import('../os-vendor/paceui/patient-insights-chart.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.PatientInsightsChart /></div> }))),
  'paceui:profile-1': makeLazy(() => import('../os-vendor/paceui/profile-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Profile1 /></div> }))),
  'paceui:project-3': makeLazy(() => import('../os-vendor/paceui/project-3.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.AppProject3 /></div> }))),
  'paceui:stat-card': makeLazy(() => import('../os-vendor/paceui/stat-card.tsx').then(m => ({ default: () => <div className="w-56"><m.StatCard title="Active Users" value="12,480" trendValue="+18.4%" direction="up" /></div> }))),
  'paceui:topbar-1': makeLazy(() => import('../os-vendor/paceui/topbar-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Topbar1 /></div> }))),
  'paceui:topbar-3': makeLazy(() => import('../os-vendor/paceui/topbar-3.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Topbar3 /></div> }))),
  'paceui:topbar-4': makeLazy(() => import('../os-vendor/paceui/topbar-4.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Topbar4 /></div> }))),
  'paceui:topbar-5': makeLazy(() => import('../os-vendor/paceui/topbar-5.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Topbar5 /></div> }))),
  'spectrumui:floatingnavbar': makeLazy(() => import('../os-vendor/spectrumui/floatingnavbar.tsx').then(m => ({ default: () => <div className="w-64 scale-75 origin-center"><m.default /></div> }))),
  'spectrumui:inputmodel': makeLazy(() => import('../os-vendor/spectrumui/inputmodel.tsx').then(m => ({ default: () => <div className="w-64 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'spectrumui:product-card': makeLazy(() => import('../os-vendor/spectrumui/product-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-75 origin-center"><m.default /></div> }))),
  'kokonutui:ai-composer': makeLazy(() => import('../os-vendor/kokonutui/ai-composer.tsx').then(m => ({ default: () => <div className="w-64 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  // --- Batch 25 (+56 coss select/combobox/slider!) ---
  'coss:p-combobox-1': makeLazy(() => import('../os-vendor/coss/p-combobox-1.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-10': makeLazy(() => import('../os-vendor/coss/p-combobox-10.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-11': makeLazy(() => import('../os-vendor/coss/p-combobox-11.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-12': makeLazy(() => import('../os-vendor/coss/p-combobox-12.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-13': makeLazy(() => import('../os-vendor/coss/p-combobox-13.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-14': makeLazy(() => import('../os-vendor/coss/p-combobox-14.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-15': makeLazy(() => import('../os-vendor/coss/p-combobox-15.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-16': makeLazy(() => import('../os-vendor/coss/p-combobox-16.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-17': makeLazy(() => import('../os-vendor/coss/p-combobox-17.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-18': makeLazy(() => import('../os-vendor/coss/p-combobox-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-19': makeLazy(() => import('../os-vendor/coss/p-combobox-19.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-2': makeLazy(() => import('../os-vendor/coss/p-combobox-2.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-20': makeLazy(() => import('../os-vendor/coss/p-combobox-20.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-3': makeLazy(() => import('../os-vendor/coss/p-combobox-3.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-4': makeLazy(() => import('../os-vendor/coss/p-combobox-4.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-5': makeLazy(() => import('../os-vendor/coss/p-combobox-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-6': makeLazy(() => import('../os-vendor/coss/p-combobox-6.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-7': makeLazy(() => import('../os-vendor/coss/p-combobox-7.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-8': makeLazy(() => import('../os-vendor/coss/p-combobox-8.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-combobox-9': makeLazy(() => import('../os-vendor/coss/p-combobox-9.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-1': makeLazy(() => import('../os-vendor/coss/p-select-1.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-10': makeLazy(() => import('../os-vendor/coss/p-select-10.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-11': makeLazy(() => import('../os-vendor/coss/p-select-11.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-12': makeLazy(() => import('../os-vendor/coss/p-select-12.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-13': makeLazy(() => import('../os-vendor/coss/p-select-13.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-14': makeLazy(() => import('../os-vendor/coss/p-select-14.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-15': makeLazy(() => import('../os-vendor/coss/p-select-15.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-16': makeLazy(() => import('../os-vendor/coss/p-select-16.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-17': makeLazy(() => import('../os-vendor/coss/p-select-17.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-18': makeLazy(() => import('../os-vendor/coss/p-select-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-19': makeLazy(() => import('../os-vendor/coss/p-select-19.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-2': makeLazy(() => import('../os-vendor/coss/p-select-2.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-20': makeLazy(() => import('../os-vendor/coss/p-select-20.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-21': makeLazy(() => import('../os-vendor/coss/p-select-21.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-22': makeLazy(() => import('../os-vendor/coss/p-select-22.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-23': makeLazy(() => import('../os-vendor/coss/p-select-23.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-24': makeLazy(() => import('../os-vendor/coss/p-select-24.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-3': makeLazy(() => import('../os-vendor/coss/p-select-3.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-4': makeLazy(() => import('../os-vendor/coss/p-select-4.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-5': makeLazy(() => import('../os-vendor/coss/p-select-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-6': makeLazy(() => import('../os-vendor/coss/p-select-6.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-7': makeLazy(() => import('../os-vendor/coss/p-select-7.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-8': makeLazy(() => import('../os-vendor/coss/p-select-8.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-select-9': makeLazy(() => import('../os-vendor/coss/p-select-9.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-10': makeLazy(() => import('../os-vendor/coss/p-slider-10.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-11': makeLazy(() => import('../os-vendor/coss/p-slider-11.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-14': makeLazy(() => import('../os-vendor/coss/p-slider-14.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-16': makeLazy(() => import('../os-vendor/coss/p-slider-16.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-18': makeLazy(() => import('../os-vendor/coss/p-slider-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-2': makeLazy(() => import('../os-vendor/coss/p-slider-2.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-20': makeLazy(() => import('../os-vendor/coss/p-slider-20.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-4': makeLazy(() => import('../os-vendor/coss/p-slider-4.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-5': makeLazy(() => import('../os-vendor/coss/p-slider-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-6': makeLazy(() => import('../os-vendor/coss/p-slider-6.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-7': makeLazy(() => import('../os-vendor/coss/p-slider-7.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-slider-9': makeLazy(() => import('../os-vendor/coss/p-slider-9.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  // --- Batch 26 (+43 final coss p-* + paceui widget = 975 upstream / 1,327 live!) ---
  'coss:p-checkbox-5': makeLazy(() => import('../os-vendor/coss/p-checkbox-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-1': makeLazy(() => import('../os-vendor/coss/p-field-1.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-10': makeLazy(() => import('../os-vendor/coss/p-field-10.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-11': makeLazy(() => import('../os-vendor/coss/p-field-11.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-12': makeLazy(() => import('../os-vendor/coss/p-field-12.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-15': makeLazy(() => import('../os-vendor/coss/p-field-15.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-16': makeLazy(() => import('../os-vendor/coss/p-field-16.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-18': makeLazy(() => import('../os-vendor/coss/p-field-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-2': makeLazy(() => import('../os-vendor/coss/p-field-2.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-3': makeLazy(() => import('../os-vendor/coss/p-field-3.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-4': makeLazy(() => import('../os-vendor/coss/p-field-4.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-5': makeLazy(() => import('../os-vendor/coss/p-field-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-6': makeLazy(() => import('../os-vendor/coss/p-field-6.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-8': makeLazy(() => import('../os-vendor/coss/p-field-8.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-field-9': makeLazy(() => import('../os-vendor/coss/p-field-9.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-form-1': makeLazy(() => import('../os-vendor/coss/p-form-1.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-1': makeLazy(() => import('../os-vendor/coss/p-group-1.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-11': makeLazy(() => import('../os-vendor/coss/p-group-11.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-13': makeLazy(() => import('../os-vendor/coss/p-group-13.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-15': makeLazy(() => import('../os-vendor/coss/p-group-15.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-18': makeLazy(() => import('../os-vendor/coss/p-group-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-19': makeLazy(() => import('../os-vendor/coss/p-group-19.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-23': makeLazy(() => import('../os-vendor/coss/p-group-23.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-3': makeLazy(() => import('../os-vendor/coss/p-group-3.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-4': makeLazy(() => import('../os-vendor/coss/p-group-4.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-5': makeLazy(() => import('../os-vendor/coss/p-group-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-group-6': makeLazy(() => import('../os-vendor/coss/p-group-6.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-10': makeLazy(() => import('../os-vendor/coss/p-input-10.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-18': makeLazy(() => import('../os-vendor/coss/p-input-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-8': makeLazy(() => import('../os-vendor/coss/p-input-8.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-group-12': makeLazy(() => import('../os-vendor/coss/p-input-group-12.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-group-17': makeLazy(() => import('../os-vendor/coss/p-input-group-17.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-group-18': makeLazy(() => import('../os-vendor/coss/p-input-group-18.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-group-19': makeLazy(() => import('../os-vendor/coss/p-input-group-19.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-input-group-7': makeLazy(() => import('../os-vendor/coss/p-input-group-7.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-switch-5': makeLazy(() => import('../os-vendor/coss/p-switch-5.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-textarea-11': makeLazy(() => import('../os-vendor/coss/p-textarea-11.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-textarea-12': makeLazy(() => import('../os-vendor/coss/p-textarea-12.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-textarea-6': makeLazy(() => import('../os-vendor/coss/p-textarea-6.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-toggle-7': makeLazy(() => import('../os-vendor/coss/p-toggle-7.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-tooltip-2': makeLazy(() => import('../os-vendor/coss/p-tooltip-2.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'coss:p-tooltip-3': makeLazy(() => import('../os-vendor/coss/p-tooltip-3.tsx').then(m => ({ default: () => <div className="w-56 p-2"><m.default /></div> }))),
  'paceui:free-dashboard-template-widget-1': makeLazy(() => import('../os-vendor/paceui/free-dashboard-template-widget-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center"><m.Widget1 /></div> }))),
  // --- Batch 27 (+30 coss Base UI primitives — 1,000+ UPSTREAM MILESTONE!) ---
  'coss:badge': makeLazy(() => import('../os-vendor/coss/badge.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.Badge>Live</m.Badge><m.Badge variant="secondary">Self-Hosted</m.Badge><m.Badge variant="outline">v2.8</m.Badge></div> }))),
  'coss:button': makeLazy(() => import('../os-vendor/coss/button.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.Button size="sm">Primary</m.Button><m.Button size="sm" variant="outline">Outline</m.Button></div> }))),
  'coss:card': makeLazy(() => import('../os-vendor/coss/card.tsx').then(m => ({ default: () => <m.Card className="w-56"><m.CardHeader><m.CardTitle className="text-xs">Card</m.CardTitle><m.CardDescription className="text-[11px]">Base UI primitive</m.CardDescription></m.CardHeader></m.Card> }))),
  'coss:chat-bubble': makeLazy(() => import('../os-vendor/coss/chat-bubble.tsx').then(m => ({ default: () => <div className="flex w-56 flex-col gap-1.5 text-xs"><m.ChatBubble align="start"><span>Ready to ship?</span></m.ChatBubble><m.ChatBubble align="end" variant="muted"><span>1,350+ live!</span></m.ChatBubble></div> }))),
  'coss:chat-message-layout': makeLazy(() => import('../os-vendor/coss/chat-message-layout.tsx').then(m => ({ default: () => <div className="w-56 text-xs"><m.ChatMessageLayout><m.ChatMessageContent>Hello from Base UI!</m.ChatMessageContent></m.ChatMessageLayout></div> }))),
  'coss:checkbox': makeLazy(() => import('../os-vendor/coss/checkbox.tsx').then(m => ({ default: () => <label className="flex items-center gap-2 text-xs text-slate-200"><m.Checkbox defaultChecked /> Enable live preview</label> }))),
  'coss:checkbox-group': makeLazy(() => import('../os-vendor/coss/checkbox-group.tsx').then(m => ({ default: () => <m.CheckboxGroup className="text-xs text-slate-200"><span className="text-[11px] text-slate-400">Checkbox Group</span></m.CheckboxGroup> }))),
  'coss:collapsible': makeLazy(() => import('../os-vendor/coss/collapsible.tsx').then(m => ({ default: () => <m.Collapsible defaultOpen className="w-56 text-xs"><m.CollapsibleTrigger className="cursor-pointer font-semibold text-sky-300 bg-transparent border-0">Toggle Details</m.CollapsibleTrigger><m.CollapsiblePanel className="mt-1 text-slate-400">Smooth collapsible panel.</m.CollapsiblePanel></m.Collapsible> }))),
  'coss:fieldset': makeLazy(() => import('../os-vendor/coss/fieldset.tsx').then(m => ({ default: () => <m.Fieldset className="w-52"><m.FieldsetLegend className="text-xs font-semibold text-slate-200">Workspace Settings</m.FieldsetLegend><p className="m-0 text-[11px] text-slate-400">Grouped accessible fields</p></m.Fieldset> }))),
  'coss:form': makeLazy(() => import('../os-vendor/coss/form.tsx').then(m => ({ default: () => <m.Form className="w-52 text-xs text-slate-300"><span>Validated Base UI Form</span></m.Form> }))),
  'coss:group': makeLazy(() => import('../os-vendor/coss/group.tsx').then(m => ({ default: () => <m.Group><m.GroupText className="text-xs px-2">https://</m.GroupText><m.GroupSeparator /><m.GroupText className="text-xs px-2">animations</m.GroupText></m.Group> }))),
  'coss:input': makeLazy(() => import('../os-vendor/coss/input.tsx').then(m => ({ default: () => <div className="w-52"><m.Input placeholder="Type anything..." /></div> }))),
  'coss:label': makeLazy(() => import('../os-vendor/coss/label.tsx').then(m => ({ default: () => <m.Label className="text-xs text-slate-200">Email Address</m.Label> }))),
  'coss:meter': makeLazy(() => import('../os-vendor/coss/meter.tsx').then(m => ({ default: () => <div className="w-52"><m.Meter value={68}><div className="flex justify-between text-xs"><m.MeterLabel>Storage</m.MeterLabel><m.MeterValue /></div><m.MeterTrack><m.MeterIndicator /></m.MeterTrack></m.Meter></div> }))),
  'coss:number-field': makeLazy(() => import('../os-vendor/coss/number-field.tsx').then(m => ({ default: () => <div className="w-36"><m.NumberField defaultValue={12}><m.NumberFieldGroup><m.NumberFieldDecrement /><m.NumberFieldInput /><m.NumberFieldIncrement /></m.NumberFieldGroup></m.NumberField></div> }))),
  'coss:otp-field': makeLazy(() => import('../os-vendor/coss/otp-field.tsx').then(m => ({ default: () => <m.OTPField length={4}><m.OTPFieldInput /><m.OTPFieldInput /><m.OTPFieldSeparator /><m.OTPFieldInput /><m.OTPFieldInput /></m.OTPField> }))),
  'coss:pagination': makeLazy(() => import('../os-vendor/coss/pagination.tsx').then(m => ({ default: () => <m.Pagination><m.PaginationContent><m.PaginationItem><m.PaginationPrevious href="#" /></m.PaginationItem><m.PaginationItem><m.PaginationLink href="#" isActive>1</m.PaginationLink></m.PaginationItem><m.PaginationItem><m.PaginationLink href="#">2</m.PaginationLink></m.PaginationItem><m.PaginationItem><m.PaginationNext href="#" /></m.PaginationItem></m.PaginationContent></m.Pagination> }))),
  'coss:breadcrumb': makeLazy(() => import('../os-vendor/coss/breadcrumb.tsx').then(m => ({ default: () => <m.Breadcrumb><m.BreadcrumbList><m.BreadcrumbItem><m.BreadcrumbLink href="#">Home</m.BreadcrumbLink></m.BreadcrumbItem><m.BreadcrumbSeparator /><m.BreadcrumbItem><m.BreadcrumbPage>UI</m.BreadcrumbPage></m.BreadcrumbItem></m.BreadcrumbList></m.Breadcrumb> }))),
  'coss:progress': makeLazy(() => import('../os-vendor/coss/progress.tsx').then(m => ({ default: () => <div className="w-52"><m.Progress value={76}><div className="flex justify-between text-xs"><m.ProgressLabel>Sync</m.ProgressLabel><m.ProgressValue /></div><m.ProgressTrack><m.ProgressIndicator /></m.ProgressTrack></m.Progress></div> }))),
  'coss:radio-group': makeLazy(() => import('../os-vendor/coss/radio-group.tsx').then(m => ({ default: () => <m.RadioGroup defaultValue="a" className="flex gap-3 text-xs text-slate-200"><label className="flex items-center gap-1.5"><m.Radio value="a" /> Option A</label><label className="flex items-center gap-1.5"><m.Radio value="b" /> Option B</label></m.RadioGroup> }))),
  'coss:separator': makeLazy(() => import('../os-vendor/coss/separator.tsx').then(m => ({ default: () => <div className="w-52 flex flex-col gap-2 text-xs text-slate-300"><span>Above</span><m.Separator /><span>Below</span></div> }))),
  'coss:slider': makeLazy(() => import('../os-vendor/coss/slider.tsx').then(m => ({ default: () => <div className="w-52"><m.Slider defaultValue={55}><div className="flex justify-between text-xs text-slate-300"><span>Volume</span><m.SliderValue /></div></m.Slider></div> }))),
  'coss:switch': makeLazy(() => import('../os-vendor/coss/switch.tsx').then(m => ({ default: () => <label className="flex items-center gap-2 text-xs text-slate-200"><m.Switch defaultChecked /> Auto-save</label> }))),
  'coss:table': makeLazy(() => import('../os-vendor/coss/table.tsx').then(m => ({ default: () => <div className="w-56 text-[11px]"><m.Table><m.TableHeader><m.TableRow><m.TableHead>Item</m.TableHead><m.TableHead>Status</m.TableHead></m.TableRow></m.TableHeader><m.TableBody><m.TableRow><m.TableCell>Shader</m.TableCell><m.TableCell>Live</m.TableCell></m.TableRow><m.TableRow><m.TableCell>Chart</m.TableCell><m.TableCell>Live</m.TableCell></m.TableRow></m.TableBody></m.Table></div> }))),
  'coss:textarea': makeLazy(() => import('../os-vendor/coss/textarea.tsx').then(m => ({ default: () => <div className="w-56"><m.Textarea placeholder="Write feedback..." rows={2} /></div> }))),
  'coss:toggle': makeLazy(() => import('../os-vendor/coss/toggle.tsx').then(m => ({ default: () => <m.Toggle defaultPressed size="sm">Bold</m.Toggle> }))),
  'coss:toggle-group': makeLazy(() => import('../os-vendor/coss/toggle-group.tsx').then(m => ({ default: () => <m.ToggleGroup defaultValue={['left']}><m.ToggleGroupItem value="left">L</m.ToggleGroupItem><m.ToggleGroupItem value="center">C</m.ToggleGroupItem><m.ToggleGroupItem value="right">R</m.ToggleGroupItem></m.ToggleGroup> }))),
  'coss:toolbar': makeLazy(() => import('../os-vendor/coss/toolbar.tsx').then(m => ({ default: () => <m.Toolbar><m.ToolbarButton>Edit</m.ToolbarButton><m.ToolbarSeparator /><m.ToolbarButton>Share</m.ToolbarButton></m.Toolbar> }))),
  'coss:accordion': makeLazy(() => import('../os-vendor/coss/accordion.tsx').then(m => ({ default: () => <m.Accordion defaultValue={['1']} className="w-56 text-xs"><m.AccordionItem value="1"><m.AccordionTrigger>Self-Hosted?</m.AccordionTrigger><m.AccordionPanel>100% inside your repo.</m.AccordionPanel></m.AccordionItem></m.Accordion> }))),
  'coss:avatar': makeLazy(() => import('../os-vendor/coss/avatar.tsx').then(m => ({ default: () => <m.AvatarGroup><m.Avatar><m.AvatarFallback>SA</m.AvatarFallback></m.Avatar><m.Avatar><m.AvatarFallback>UI</m.AvatarFallback></m.Avatar></m.AvatarGroup> }))),
  // --- Blank-fix wave: cult-ui pixel/gradient headings + container-text-flip ---
  'cult-ui:gradient-heading': makeLazy(() => import('../os-vendor/cult-ui/gradient-heading.tsx').then(m => ({ default: () => <m.GradientHeading variant="light" size="sm" weight="bold">Gradient Heading</m.GradientHeading> }))),
  'cult-ui:pixel-heading-word': makeLazy(() => import('../os-vendor/cult-ui/pixel-heading-word.tsx').then(m => ({ default: () => <m.PixelHeading as="h2" className="text-2xl text-slate-100 cursor-pointer" showLabel>Hover Pixel</m.PixelHeading> }))),
  'cult-ui:pixel-heading-character': makeLazy(() => import('../os-vendor/cult-ui/pixel-heading-character.tsx').then(m => ({ default: () => <m.PixelHeading as="h2" className="text-2xl text-sky-200 cursor-pointer">Pixel Morph</m.PixelHeading> }))),
  'cult-ui:pixel-paragraph-words': makeLazy(() => import('../os-vendor/cult-ui/pixel-paragraph-words.tsx').then(m => ({ default: () => <m.PixelParagraph text="Build animated interfaces with live pixel word accents." pixelWords={['animated', 'pixel']} font="square" className="text-sm text-slate-200 text-center max-w-[240px]" /> }))),
  'cult-ui:pixel-paragraph-words-inverse': makeLazy(() => import('../os-vendor/cult-ui/pixel-paragraph-words-inverse.tsx').then(m => ({ default: () => <m.PixelParagraphInverse text="Pixel style text with crisp modern escape words." plainWords={['crisp', 'modern']} pixelFont="square" plainFont="sans" className="text-sm text-sky-200 text-center max-w-[240px]" /> }))),
  'aceternity:container-text-flip': makeLazy(() => import('../os-vendor/aceternity/container-text-flip.tsx').then(m => ({ default: () => <m.ContainerTextFlip words={['better', 'modern', 'smooth', 'live']} className="text-2xl md:text-2xl px-4" /> }))),
  // --- Batch 28 (+32 intentui + bundui + motion-primitives + tailark + cult-ui!) ---
  'bundui:countdown': makeLazy(() => import('../os-vendor/bundui/countdown.tsx').then(m => ({ default: () => <div className="text-sky-300 font-bold"><m.Countdown targetDate={new Date(Date.now() + 86400000 * 3)} /></div> }))),
  'bundui:marquee-effect': makeLazy(() => import('../os-vendor/bundui/marquee-effect.tsx').then(m => ({ default: () => <div className="w-60 overflow-hidden"><m.MarqueeEffect gap={16} speed={40}>{['Motion', 'Shaders', 'React Uis', 'Live FX'].map(t => <span key={t} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-sky-300 whitespace-nowrap">{t}</span>)}</m.MarqueeEffect></div> }))),
  'bundui:sliding-number': makeLazy(() => import('../os-vendor/bundui/sliding-number.tsx').then(m => ({ default: () => <div className="text-2xl font-bold text-sky-300"><m.SlidingNumber value={1407} /></div> }))),
  'motion-primitives:infinite-slider': makeLazy(() => import('../os-vendor/motion-primitives/infinite-slider.tsx').then(m => ({ default: () => <div className="w-60 overflow-hidden"><m.InfiniteSlider gap={12}>{['UI', 'FX', 'SVG', '3D'].map(t => <span key={t} className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100">{t}</span>)}</m.InfiniteSlider></div> }))),
  'motion-primitives:sliding-number': makeLazy(() => import('../os-vendor/motion-primitives/sliding-number.tsx').then(m => ({ default: () => <div className="text-2xl font-bold text-emerald-300"><m.SlidingNumber value={2026} /></div> }))),
  'tailark:infinite-slider': makeLazy(() => import('../os-vendor/tailark/infinite-slider.tsx').then(m => ({ default: () => <div className="w-60 overflow-hidden"><m.InfiniteSlider gap={12}>{['Vite', 'React', 'Tailwind', 'Motion'].map(t => <span key={t} className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-purple-300">{t}</span>)}</m.InfiniteSlider></div> }))),
  'cult-ui:side-panel': makeLazy(() => import('../os-vendor/cult-ui/side-panel.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.SidePanel panelOpen={false} handlePanelOpen={() => {}} renderButton={open => <button type="button" onClick={open} className="rounded-lg bg-sky-400 px-3 py-1.5 text-xs font-bold text-slate-950 border-0 cursor-pointer">Open Side Panel</button>}><span>Panel Content</span></m.SidePanel></div> }))),
  'cult-ui:sortable-list': makeLazy(() => import('../os-vendor/cult-ui/sortable-list.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'intentui:avatar': makeLazy(() => import('../os-vendor/intentui/avatar.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.Avatar initials="SA" className="size-9" /><m.Avatar initials="RU" className="size-9" /></div> }))),
  'intentui:badge': makeLazy(() => import('../os-vendor/intentui/badge.tsx').then(m => ({ default: () => <div className="flex gap-1.5"><m.Badge intent="primary">Primary</m.Badge><m.Badge intent="success">Live</m.Badge><m.Badge intent="warning">Beta</m.Badge></div> }))),
  'intentui:button': makeLazy(() => import('../os-vendor/intentui/button.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.Button intent="primary" size="sm">Primary</m.Button><m.Button intent="outline" size="sm">Outline</m.Button></div> }))),
  'intentui:button-group': makeLazy(() => import('../os-vendor/intentui/button-group.tsx').then(m => ({ default: () => <m.ButtonGroup><m.ButtonGroupText>Action</m.ButtonGroupText><m.ButtonGroupText>Share</m.ButtonGroupText></m.ButtonGroup> }))),
  'intentui:card': makeLazy(() => import('../os-vendor/intentui/card.tsx').then(m => ({ default: () => <m.Card className="w-56 p-3"><m.CardHeader><m.CardTitle className="text-xs">Intent Card</m.CardTitle><m.CardDescription className="text-[11px]">React Aria powered</m.CardDescription></m.CardHeader></m.Card> }))),
  'intentui:color-swatch': makeLazy(() => import('../os-vendor/intentui/color-swatch.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.ColorSwatch color="#38bdf8" /><m.ColorSwatch color="#a855f7" /><m.ColorSwatch color="#34d399" /><m.ColorSwatch color="#fbbf24" /></div> }))),
  'intentui:color-swatch-picker': makeLazy(() => import('../os-vendor/intentui/color-swatch-picker.tsx').then(m => ({ default: () => <m.ColorSwatchPicker className="flex gap-2">{['#38bdf8','#a855f7','#34d399','#f43f5e'].map(c => <m.ColorSwatchPickerItem key={c} color={c} />)}</m.ColorSwatchPicker> }))),
  'intentui:container': makeLazy(() => import('../os-vendor/intentui/container.tsx').then(m => ({ default: () => <m.Container className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-xs text-slate-200">Responsive Container</m.Container> }))),
  'intentui:description-list': makeLazy(() => import('../os-vendor/intentui/description-list.tsx').then(m => ({ default: () => <m.DescriptionList className="w-56 text-xs"><m.DescriptionTerm>Status</m.DescriptionTerm><m.DescriptionDetails>Self-Hosted Live</m.DescriptionDetails></m.DescriptionList> }))),
  'intentui:disclosure-group': makeLazy(() => import('../os-vendor/intentui/disclosure-group.tsx').then(m => ({ default: () => <m.DisclosureGroup className="w-56 text-xs"><m.Disclosure id="1"><m.DisclosureTrigger>Features</m.DisclosureTrigger></m.Disclosure></m.DisclosureGroup> }))),
  'intentui:drop-zone': makeLazy(() => import('../os-vendor/intentui/drop-zone.tsx').then(m => ({ default: () => <m.DropZone className="w-56 h-24 text-xs text-slate-300">Drop files here</m.DropZone> }))),
  'intentui:heading': makeLazy(() => import('../os-vendor/intentui/heading.tsx').then(m => ({ default: () => <m.Heading level={2} className="text-lg text-slate-100">Intent Heading</m.Heading> }))),
  'intentui:input': makeLazy(() => import('../os-vendor/intentui/input.tsx').then(m => ({ default: () => <div className="w-52"><m.Input placeholder="Type here..." /></div> }))),
  'intentui:keyboard': makeLazy(() => import('../os-vendor/intentui/keyboard.tsx').then(m => ({ default: () => <div className="flex gap-1.5 text-xs"><m.Keyboard>Ctrl</m.Keyboard><m.Keyboard>Shift</m.Keyboard><m.Keyboard>K</m.Keyboard></div> }))),
  'intentui:link': makeLazy(() => import('../os-vendor/intentui/link.tsx').then(m => ({ default: () => <m.Link href="#" className="text-xs text-sky-400">Accessible Intent Link →</m.Link> }))),
  'intentui:loader': makeLazy(() => import('../os-vendor/intentui/loader.tsx').then(m => ({ default: () => <div className="flex items-center gap-4 text-sky-400"><m.Loader variant="ring" /><m.Loader variant="spin" /><m.Loader variant="bars" /></div> }))),
  'intentui:meter': makeLazy(() => import('../os-vendor/intentui/meter.tsx').then(m => ({ default: () => <div className="w-52"><m.Meter value={72}><m.MeterHeader><span className="text-xs">Bandwidth</span><m.MeterValue /></m.MeterHeader><m.MeterTrack /></m.Meter></div> }))),
  'intentui:progress-bar': makeLazy(() => import('../os-vendor/intentui/progress-bar.tsx').then(m => ({ default: () => <div className="w-52"><m.ProgressBar value={68}><m.ProgressBarHeader><span className="text-xs">Uploading</span><m.ProgressBarValue /></m.ProgressBarHeader><m.ProgressBarTrack /></m.ProgressBar></div> }))),
  'intentui:progress-circle': makeLazy(() => import('../os-vendor/intentui/progress-circle.tsx').then(m => ({ default: () => <m.ProgressCircle value={76} className="size-10 text-sky-400" /> }))),
  'intentui:separator': makeLazy(() => import('../os-vendor/intentui/separator.tsx').then(m => ({ default: () => <div className="w-48 flex flex-col gap-2 text-xs text-slate-300"><span>Top</span><m.Separator /><span>Bottom</span></div> }))),
  'intentui:skeleton': makeLazy(() => import('../os-vendor/intentui/skeleton.tsx').then(m => ({ default: () => <div className="flex w-48 flex-col gap-2"><m.Skeleton className="h-4 w-3/4" /><m.Skeleton className="h-3 w-full" /></div> }))),
  'intentui:switch': makeLazy(() => import('../os-vendor/intentui/switch.tsx').then(m => ({ default: () => <m.SwitchField><m.Switch defaultSelected className="text-xs text-slate-200">Notifications</m.Switch></m.SwitchField> }))),
  'intentui:textarea': makeLazy(() => import('../os-vendor/intentui/textarea.tsx').then(m => ({ default: () => <div className="w-52"><m.Textarea placeholder="Write notes..." rows={2} /></div> }))),
  'intentui:toggle': makeLazy(() => import('../os-vendor/intentui/toggle.tsx').then(m => ({ default: () => <m.Toggle defaultSelected size="sm">Star</m.Toggle> }))),
  // --- Batch 29 (+14 intentui wave 2!) ---
  'intentui:checkbox': makeLazy(() => import('../os-vendor/intentui/checkbox.tsx').then(m => ({ default: () => <m.CheckboxField><m.Checkbox defaultSelected className="text-xs text-slate-200">Accept terms</m.Checkbox></m.CheckboxField> }))),
  'intentui:field': makeLazy(() => import('../os-vendor/intentui/field.tsx').then(m => ({ default: () => <m.FieldGroup className="w-52"><m.Label>Project name</m.Label><m.Description>Shown in your workspace</m.Description></m.FieldGroup> }))),
  'intentui:leaderboard': makeLazy(() => import('../os-vendor/intentui/leaderboard.tsx').then(m => ({ default: () => <m.Leaderboard className="w-56"><m.LeaderboardHeader><m.LeaderboardTitle className="text-xs">Top Sources</m.LeaderboardTitle></m.LeaderboardHeader></m.Leaderboard> }))),
  'intentui:native-select': makeLazy(() => import('../os-vendor/intentui/native-select.tsx').then(m => ({ default: () => <m.NativeSelect className="w-48 text-xs"><m.NativeSelectContent><option>Option A</option><option>Option B</option></m.NativeSelectContent></m.NativeSelect> }))),
  'intentui:note': makeLazy(() => import('../os-vendor/intentui/note.tsx').then(m => ({ default: () => <m.Note intent="info" className="w-60 text-xs">100% self-hosted live component.</m.Note> }))),
  'intentui:progress-list': makeLazy(() => import('../os-vendor/intentui/progress-list.tsx').then(m => ({ default: () => <m.ProgressList className="w-60 text-[10px]"><m.ProgressListItem id="1">Build</m.ProgressListItem><m.ProgressListItem id="2">Test</m.ProgressListItem><m.ProgressListItem id="3">Live</m.ProgressListItem></m.ProgressList> }))),
  'intentui:radio': makeLazy(() => import('../os-vendor/intentui/radio.tsx').then(m => ({ default: () => <m.RadioGroup defaultValue="a" className="flex gap-3 text-xs text-slate-200"><m.RadioField><m.Radio value="a">One</m.Radio></m.RadioField><m.RadioField><m.Radio value="b">Two</m.Radio></m.RadioField></m.RadioGroup> }))),
  'intentui:scroll-area': makeLazy(() => import('../os-vendor/intentui/scroll-area.tsx').then(m => ({ default: () => <m.ScrollArea className="h-24 w-52 rounded-lg border border-slate-700 bg-slate-900 p-2 text-xs text-slate-300"><div>Scroll line 1</div><div>Scroll line 2</div><div>Scroll line 3</div><div>Scroll line 4</div><div>Scroll line 5</div></m.ScrollArea> }))),
  'intentui:slider': makeLazy(() => import('../os-vendor/intentui/slider.tsx').then(m => ({ default: () => <div className="w-52"><m.Slider defaultValue={60}><span className="text-xs text-slate-200">Opacity</span><m.SliderOutput /></m.Slider></div> }))),
  'intentui:tabs': makeLazy(() => import('../os-vendor/intentui/tabs.tsx').then(m => ({ default: () => <m.Tabs className="w-56"><m.TabList><m.Tab id="a">Preview</m.Tab><m.Tab id="b">Code</m.Tab></m.TabList></m.Tabs> }))),
  'intentui:tag-group': makeLazy(() => import('../os-vendor/intentui/tag-group.tsx').then(m => ({ default: () => <m.TagGroup aria-label="Tags"><m.TagList className="flex gap-1.5"><m.Tag>React</m.Tag><m.Tag>Motion</m.Tag><m.Tag>UI</m.Tag></m.TagList></m.TagGroup> }))),
  'intentui:toggle-group': makeLazy(() => import('../os-vendor/intentui/toggle-group.tsx').then(m => ({ default: () => <m.ToggleGroup><m.ToggleGroupItem id="l">L</m.ToggleGroupItem><m.ToggleGroupItem id="c">C</m.ToggleGroupItem><m.ToggleGroupItem id="r">R</m.ToggleGroupItem></m.ToggleGroup> }))),
  'intentui:tooltip': makeLazy(() => import('../os-vendor/intentui/tooltip.tsx').then(m => ({ default: () => <m.TooltipTrigger><button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-100 cursor-pointer">Hover me</button><m.Tooltip>Live tooltip</m.Tooltip></m.TooltipTrigger> }))),
  'intentui:color-slider': makeLazy(() => import('../os-vendor/intentui/color-slider.tsx').then(m => ({ default: () => <div className="w-52"><m.ColorSlider channel="hue" defaultValue="hsl(200, 100%, 50%)"><m.ColorSliderOutput className="text-xs text-slate-300" /><m.ColorSliderTrack /></m.ColorSlider></div> }))),
  // --- Batch 30 (+29 hextaui!) ---
  'hextaui:alert': makeLazy(() => import('../os-vendor/hextaui/alert.tsx').then(m => ({ default: () => <m.Alert className="w-56 text-xs"><m.AlertTitle>Heads up</m.AlertTitle><m.AlertDescription>HextaUI live alert.</m.AlertDescription></m.Alert> }))),
  'hextaui:aspect-ratio': makeLazy(() => import('../os-vendor/hextaui/aspect-ratio.tsx').then(m => ({ default: () => <div className="w-40"><m.AspectRatio ratio={16 / 9} className="rounded-lg bg-gradient-to-br from-sky-500/30 to-purple-500/30 border border-slate-700 flex items-center justify-center text-xs text-slate-200">16:9</m.AspectRatio></div> }))),
  'hextaui:avatar': makeLazy(() => import('../os-vendor/hextaui/avatar.tsx').then(m => ({ default: () => <m.Avatar className="size-10"><m.AvatarFallback>HX</m.AvatarFallback></m.Avatar> }))),
  'hextaui:badge': makeLazy(() => import('../os-vendor/hextaui/badge.tsx').then(m => ({ default: () => <div className="flex gap-1.5"><m.Badge>Default</m.Badge><m.Badge variant="success">Live</m.Badge><m.Badge appearance="outline">Outline</m.Badge></div> }))),
  'hextaui:breadcrumb': makeLazy(() => import('../os-vendor/hextaui/breadcrumb.tsx').then(m => ({ default: () => <m.Breadcrumb><m.BreadcrumbList><m.BreadcrumbItem><m.BreadcrumbLink href="#">Home</m.BreadcrumbLink></m.BreadcrumbItem><m.BreadcrumbSeparator /><m.BreadcrumbItem><m.BreadcrumbPage>UI</m.BreadcrumbPage></m.BreadcrumbItem></m.BreadcrumbList></m.Breadcrumb> }))),
  'hextaui:bubble': makeLazy(() => import('../os-vendor/hextaui/bubble.tsx').then(m => ({ default: () => <m.Bubble className="text-xs px-3 py-2">Live HextaUI bubble!</m.Bubble> }))),
  'hextaui:button-group': makeLazy(() => import('../os-vendor/hextaui/button-group.tsx').then(m => ({ default: () => <m.ButtonGroup><span className="px-2.5 py-1 text-xs text-slate-200">Left</span><span className="px-2.5 py-1 text-xs text-slate-200">Right</span></m.ButtonGroup> }))),
  'hextaui:card': makeLazy(() => import('../os-vendor/hextaui/card.tsx').then(m => ({ default: () => <m.Card size="sm" className="w-52"><m.CardHeader><m.CardTitle>Hexta Card</m.CardTitle><m.CardDescription>Zero external deps</m.CardDescription></m.CardHeader></m.Card> }))),
  'hextaui:checkbox': makeLazy(() => import('../os-vendor/hextaui/checkbox.tsx').then(m => ({ default: () => <label className="flex items-center gap-2 text-xs text-slate-200"><m.Checkbox defaultChecked /> Subscribe</label> }))),
  'hextaui:collapsible': makeLazy(() => import('../os-vendor/hextaui/collapsible.tsx').then(m => ({ default: () => <m.Collapsible defaultOpen className="w-52 text-xs"><m.CollapsibleTrigger className="bg-transparent border-0 text-sky-300 font-semibold cursor-pointer">Toggle</m.CollapsibleTrigger><m.CollapsibleContent className="text-slate-400 mt-1">Collapsible panel</m.CollapsibleContent></m.Collapsible> }))),
  'hextaui:empty': makeLazy(() => import('../os-vendor/hextaui/empty.tsx').then(m => ({ default: () => <m.Empty className="w-56 p-3"><m.EmptyHeader><m.EmptyTitle className="text-xs">No items</m.EmptyTitle><m.EmptyDescription className="text-[11px]">Add your first component.</m.EmptyDescription></m.EmptyHeader></m.Empty> }))),
  'hextaui:field': makeLazy(() => import('../os-vendor/hextaui/field.tsx').then(m => ({ default: () => <m.Field className="w-52"><m.FieldLabel>Username</m.FieldLabel><m.FieldDescription>Public handle</m.FieldDescription></m.Field> }))),
  'hextaui:input': makeLazy(() => import('../os-vendor/hextaui/input.tsx').then(m => ({ default: () => <div className="w-52"><m.Input placeholder="Search HextaUI..." /></div> }))),
  'hextaui:label': makeLazy(() => import('../os-vendor/hextaui/label.tsx').then(m => ({ default: () => <m.Label className="text-xs text-slate-200">Display Name</m.Label> }))),
  'hextaui:marker': makeLazy(() => import('../os-vendor/hextaui/marker.tsx').then(m => ({ default: () => <div className="flex gap-2 items-center"><m.Marker /><span className="text-xs text-slate-300">Active marker</span></div> }))),
  'hextaui:number-flow': makeLazy(() => import('../os-vendor/hextaui/number-flow.tsx').then(m => ({ default: () => <div className="text-2xl font-bold text-sky-300"><m.NumberFlow value={1439} /></div> }))),
  'hextaui:progress': makeLazy(() => import('../os-vendor/hextaui/progress.tsx').then(m => ({ default: () => <div className="w-52"><m.Progress value={74}><m.ProgressTrack><m.ProgressIndicator /></m.ProgressTrack></m.Progress></div> }))),
  'hextaui:radio-group': makeLazy(() => import('../os-vendor/hextaui/radio-group.tsx').then(m => ({ default: () => <m.RadioGroup defaultValue="a" className="flex gap-3 text-xs text-slate-200"><label className="flex items-center gap-1.5"><m.RadioGroupItem value="a" /> A</label><label className="flex items-center gap-1.5"><m.RadioGroupItem value="b" /> B</label></m.RadioGroup> }))),
  'hextaui:scroll-area': makeLazy(() => import('../os-vendor/hextaui/scroll-area.tsx').then(m => ({ default: () => <m.ScrollArea className="h-20 w-52 rounded border border-slate-700 bg-slate-900 p-2 text-xs text-slate-300"><div>Item 1</div><div>Item 2</div><div>Item 3</div><div>Item 4</div><div>Item 5</div></m.ScrollArea> }))),
  'hextaui:separator': makeLazy(() => import('../os-vendor/hextaui/separator.tsx').then(m => ({ default: () => <div className="w-48 flex flex-col gap-2 text-xs text-slate-300"><span>Above</span><m.Separator /><span>Below</span></div> }))),
  'hextaui:skeleton': makeLazy(() => import('../os-vendor/hextaui/skeleton.tsx').then(m => ({ default: () => <div className="flex w-48 flex-col gap-2"><m.Skeleton className="h-4 w-2/3" /><m.Skeleton className="h-3 w-full" /></div> }))),
  'hextaui:slider': makeLazy(() => import('../os-vendor/hextaui/slider.tsx').then(m => ({ default: () => <div className="w-52"><m.Slider defaultValue={[62]} /></div> }))),
  'hextaui:switch': makeLazy(() => import('../os-vendor/hextaui/switch.tsx').then(m => ({ default: () => <label className="flex items-center gap-2 text-xs text-slate-200"><m.Switch defaultChecked /> Live FX</label> }))),
  'hextaui:table': makeLazy(() => import('../os-vendor/hextaui/table.tsx').then(m => ({ default: () => <div className="w-56 text-[11px]"><m.Table><m.TableHeader><m.TableRow><m.TableHead>Key</m.TableHead><m.TableHead>State</m.TableHead></m.TableRow></m.TableHeader><m.TableBody><m.TableRow><m.TableCell>Hexta</m.TableCell><m.TableCell>Live</m.TableCell></m.TableRow></m.TableBody></m.Table></div> }))),
  'hextaui:tabs': makeLazy(() => import('../os-vendor/hextaui/tabs.tsx').then(m => ({ default: () => <m.Tabs defaultValue="1" className="w-52"><m.TabsList><m.TabsTrigger value="1">Live</m.TabsTrigger><m.TabsTrigger value="2">Code</m.TabsTrigger></m.TabsList></m.Tabs> }))),
  'hextaui:textarea': makeLazy(() => import('../os-vendor/hextaui/textarea.tsx').then(m => ({ default: () => <div className="w-52"><m.Textarea placeholder="Write message..." rows={2} /></div> }))),
  'hextaui:toggle': makeLazy(() => import('../os-vendor/hextaui/toggle.tsx').then(m => ({ default: () => <m.Toggle defaultPressed size="sm">Pin</m.Toggle> }))),
  'hextaui:toggle-group': makeLazy(() => import('../os-vendor/hextaui/toggle-group.tsx').then(m => ({ default: () => <m.ToggleGroup defaultValue={['a']}><m.ToggleGroupItem value="a">A</m.ToggleGroupItem><m.ToggleGroupItem value="b">B</m.ToggleGroupItem></m.ToggleGroup> }))),
  'hextaui:item': makeLazy(() => import('../os-vendor/hextaui/item.tsx').then(m => ({ default: () => <m.Item className="w-52"><m.ItemContent><m.ItemTitle className="text-xs">List Item</m.ItemTitle><m.ItemDescription className="text-[11px]">HextaUI primitive</m.ItemDescription></m.ItemContent></m.Item> }))),
  // --- Batch 31 (+14 hextaui overlays/menus/trees!) ---
  'hextaui:accordion': makeLazy(() => import('../os-vendor/hextaui/accordion.tsx').then(m => ({ default: () => <m.Accordion defaultValue={['1']} className="w-56 text-xs"><m.AccordionItem value="1"><m.AccordionTrigger>HextaUI?</m.AccordionTrigger><m.AccordionContent>Accessible Base UI accordion.</m.AccordionContent></m.AccordionItem></m.Accordion> }))),
  'hextaui:alert-dialog': makeLazy(() => import('../os-vendor/hextaui/alert-dialog.tsx').then(m => ({ default: () => <m.AlertDialog><m.AlertDialogTrigger className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Alert Dialog</m.AlertDialogTrigger><m.AlertDialogContent><m.AlertDialogHeader><m.AlertDialogTitle>Are you sure?</m.AlertDialogTitle><m.AlertDialogDescription>Confirm this action.</m.AlertDialogDescription></m.AlertDialogHeader><m.AlertDialogFooter><m.AlertDialogCancel>Cancel</m.AlertDialogCancel><m.AlertDialogAction>Continue</m.AlertDialogAction></m.AlertDialogFooter></m.AlertDialogContent></m.AlertDialog> }))),
  'hextaui:dialog': makeLazy(() => import('../os-vendor/hextaui/dialog.tsx').then(m => ({ default: () => <m.Dialog><m.DialogTrigger className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Dialog</m.DialogTrigger><m.DialogContent><m.DialogHeader><m.DialogTitle>Live Dialog</m.DialogTitle><m.DialogDescription>HextaUI modal overlay.</m.DialogDescription></m.DialogHeader></m.DialogContent></m.Dialog> }))),
  'hextaui:drawer': makeLazy(() => import('../os-vendor/hextaui/drawer.tsx').then(m => ({ default: () => <m.Drawer><m.DrawerTrigger className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Drawer</m.DrawerTrigger><m.DrawerContent><m.DrawerHeader><m.DrawerTitle>Live Drawer</m.DrawerTitle></m.DrawerHeader></m.DrawerContent></m.Drawer> }))),
  'hextaui:hover-card': makeLazy(() => import('../os-vendor/hextaui/hover-card.tsx').then(m => ({ default: () => <m.HoverCard><m.HoverCardTrigger className="text-xs text-sky-400 underline cursor-pointer">Hover preview</m.HoverCardTrigger><m.HoverCardContent className="text-xs">Rich preview card</m.HoverCardContent></m.HoverCard> }))),
  'hextaui:input-group': makeLazy(() => import('../os-vendor/hextaui/input-group.tsx').then(m => ({ default: () => <m.InputGroup className="w-56"><m.InputGroupAddon><m.InputGroupText>https://</m.InputGroupText></m.InputGroupAddon><m.InputGroupInput placeholder="example.com" /></m.InputGroup> }))),
  'hextaui:native-select': makeLazy(() => import('../os-vendor/hextaui/native-select.tsx').then(m => ({ default: () => <m.NativeSelect className="w-48 text-xs"><option>Starter</option><option>Pro</option></m.NativeSelect> }))),
  'hextaui:popover': makeLazy(() => import('../os-vendor/hextaui/popover.tsx').then(m => ({ default: () => <m.Popover><m.PopoverTrigger className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Popover</m.PopoverTrigger><m.PopoverContent className="text-xs">Popover content</m.PopoverContent></m.Popover> }))),
  'hextaui:select': makeLazy(() => import('../os-vendor/hextaui/select.tsx').then(m => ({ default: () => <m.Select defaultValue="react"><m.SelectTrigger className="w-44"><m.SelectValue placeholder="Framework" /></m.SelectTrigger><m.SelectContent><m.SelectItem value="react">React</m.SelectItem><m.SelectItem value="vite">Vite</m.SelectItem></m.SelectContent></m.Select> }))),
  'hextaui:sheet': makeLazy(() => import('../os-vendor/hextaui/sheet.tsx').then(m => ({ default: () => <m.Sheet><m.SheetTrigger className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Sheet</m.SheetTrigger><m.SheetContent><m.SheetHeader><m.SheetTitle>Side Sheet</m.SheetTitle></m.SheetHeader></m.SheetContent></m.Sheet> }))),
  'hextaui:tooltip': makeLazy(() => import('../os-vendor/hextaui/tooltip.tsx').then(m => ({ default: () => <m.TooltipProvider><m.Tooltip><m.TooltipTrigger className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-100 cursor-pointer">Hover tip</m.TooltipTrigger><m.TooltipContent>Live Tooltip</m.TooltipContent></m.Tooltip></m.TooltipProvider> }))),
  'hextaui:tree': makeLazy(() => import('../os-vendor/hextaui/tree.tsx').then(m => ({ default: () => <m.Tree defaultExpandedValues={['src']} className="w-52 text-xs text-slate-200"><m.TreeItem value="src"><m.TreeItemLabel>src</m.TreeItemLabel><m.TreeGroup><m.TreeItem value="app"><m.TreeItemLabel>App.jsx</m.TreeItemLabel></m.TreeItem></m.TreeGroup></m.TreeItem></m.Tree> }))),
  'hextaui:context-menu': makeLazy(() => import('../os-vendor/hextaui/context-menu.tsx').then(m => ({ default: () => <m.ContextMenu><m.ContextMenuTrigger className="flex h-16 w-48 items-center justify-center rounded-lg border border-dashed border-slate-600 text-xs text-slate-300">Right-click area</m.ContextMenuTrigger><m.ContextMenuContent><m.ContextMenuItem>Copy</m.ContextMenuItem></m.ContextMenuContent></m.ContextMenu> }))),
  'hextaui:menubar': makeLazy(() => import('../os-vendor/hextaui/menubar.tsx').then(m => ({ default: () => <m.Menubar><m.MenubarMenu><m.MenubarTrigger className="text-xs">File</m.MenubarTrigger><m.MenubarContent><m.MenubarItem>New</m.MenubarItem></m.MenubarContent></m.MenubarMenu></m.Menubar> }))),
  // --- Batch 32 (+18 smoothui + final coss Base UI primitives!) ---
  'smoothui:fold-stack': makeLazy(() => import('../os-vendor/smoothui/fold-stack.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.FoldToastStack items={[{ id: '1', title: 'Deployed', description: 'Live on GitHub Pages.' }, { id: '2', title: 'Synced', description: '1,470 live items ready.' }]} /></div> }))),
  'smoothui:hero-header': makeLazy(() => import('../os-vendor/smoothui/hero-header.tsx').then(m => ({ default: () => <div className="w-64 max-h-36 overflow-hidden scale-75 origin-center"><m.HeroHeader /></div> }))),
  'smoothui:newsletter-form': makeLazy(() => import('../os-vendor/smoothui/newsletter-form.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.NewsletterForm /></div> }))),
  'smoothui:smoothui-logo': makeLazy(() => import('../os-vendor/smoothui/smoothui-logo.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2 text-slate-100"><m.SmoothUILogo /></div> }))),
  'smoothui:split-activity': makeLazy(() => import('../os-vendor/smoothui/split-activity.tsx').then(m => ({ default: () => <div className="flex items-center justify-center p-2"><m.SplitActivity /></div> }))),
  'smoothui:timer-ruler': makeLazy(() => import('../os-vendor/smoothui/timer-ruler.tsx').then(m => ({ default: () => <div className="w-60 scale-90 origin-center"><m.IslandTimerRuler initialMinutes={15} /></div> }))),
  'coss:alert-dialog': makeLazy(() => import('../os-vendor/coss/alert-dialog.tsx').then(m => ({ default: () => <m.AlertDialog><m.AlertDialogTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" />}>Alert Dialog</m.AlertDialogTrigger><m.AlertDialogPopup><m.AlertDialogHeader><m.AlertDialogTitle>Confirm?</m.AlertDialogTitle><m.AlertDialogDescription>Proceed with update.</m.AlertDialogDescription></m.AlertDialogHeader><m.AlertDialogFooter><m.AlertDialogClose>Cancel</m.AlertDialogClose></m.AlertDialogFooter></m.AlertDialogPopup></m.AlertDialog> }))),
  'coss:dialog': makeLazy(() => import('../os-vendor/coss/dialog.tsx').then(m => ({ default: () => <m.Dialog><m.DialogTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" />}>Open Dialog</m.DialogTrigger><m.DialogPopup><m.DialogHeader><m.DialogTitle>Live Dialog</m.DialogTitle><m.DialogDescription>Base UI dialog primitive.</m.DialogDescription></m.DialogHeader></m.DialogPopup></m.Dialog> }))),
  'coss:drawer': makeLazy(() => import('../os-vendor/coss/drawer.tsx').then(m => ({ default: () => <m.Drawer><m.DrawerTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" />}>Open Drawer</m.DrawerTrigger><m.DrawerPopup><m.DrawerHeader><m.DrawerTitle>Base UI Drawer</m.DrawerTitle></m.DrawerHeader></m.DrawerPopup></m.Drawer> }))),
  'coss:field': makeLazy(() => import('../os-vendor/coss/field.tsx').then(m => ({ default: () => <m.Field className="w-52"><m.FieldLabel>Display Name</m.FieldLabel><m.FieldDescription>Shown on profile</m.FieldDescription></m.Field> }))),
  'coss:popover': makeLazy(() => import('../os-vendor/coss/popover.tsx').then(m => ({ default: () => <m.Popover><m.PopoverTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" />}>Popover</m.PopoverTrigger><m.PopoverPopup><p className="m-0 text-xs">Base UI popover content.</p></m.PopoverPopup></m.Popover> }))),
  'coss:preview-card': makeLazy(() => import('../os-vendor/coss/preview-card.tsx').then(m => ({ default: () => <m.PreviewCard><m.PreviewCardTrigger render={<a href="#" className="text-xs text-sky-400 underline" />}>Hover preview</m.PreviewCardTrigger><m.PreviewCardPopup className="text-xs p-2">Preview details</m.PreviewCardPopup></m.PreviewCard> }))),
  'coss:scroll-area': makeLazy(() => import('../os-vendor/coss/scroll-area.tsx').then(m => ({ default: () => <m.ScrollArea className="h-20 w-52 rounded border border-slate-700 bg-slate-900 p-2 text-xs text-slate-300"><div>Line 1</div><div>Line 2</div><div>Line 3</div><div>Line 4</div><div>Line 5</div></m.ScrollArea> }))),
  'coss:select': makeLazy(() => import('../os-vendor/coss/select.tsx').then(m => ({ default: () => <m.Select defaultValue="a"><m.SelectTrigger className="w-44"><m.SelectValue placeholder="Choose" /></m.SelectTrigger><m.SelectPopup><m.SelectItem value="a">Alpha</m.SelectItem><m.SelectItem value="b">Beta</m.SelectItem></m.SelectPopup></m.Select> }))),
  'coss:sheet': makeLazy(() => import('../os-vendor/coss/sheet.tsx').then(m => ({ default: () => <m.Sheet><m.SheetTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" />}>Open Sheet</m.SheetTrigger><m.SheetPopup><m.SheetHeader><m.SheetTitle>Side Sheet</m.SheetTitle></m.SheetHeader></m.SheetPopup></m.Sheet> }))),
  'coss:tooltip': makeLazy(() => import('../os-vendor/coss/tooltip.tsx').then(m => ({ default: () => <m.TooltipProvider><m.Tooltip><m.TooltipTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-100 cursor-pointer" />}>Hover me</m.TooltipTrigger><m.TooltipPopup>Tooltip tip!</m.TooltipPopup></m.Tooltip></m.TooltipProvider> }))),
  'coss:menu': makeLazy(() => import('../os-vendor/coss/menu.tsx').then(m => ({ default: () => <m.Menu><m.MenuTrigger render={<button type="button" className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer" />}>Menu</m.MenuTrigger><m.MenuPopup><m.MenuItem>Duplicate</m.MenuItem><m.MenuItem>Export</m.MenuItem></m.MenuPopup></m.Menu> }))),
  'coss:context-menu': makeLazy(() => import('../os-vendor/coss/context-menu.tsx').then(m => ({ default: () => <m.ContextMenu><m.ContextMenuTrigger className="flex h-16 w-48 items-center justify-center rounded-lg border border-dashed border-slate-600 text-xs text-slate-300">Right-click area</m.ContextMenuTrigger><m.ContextMenuPopup><m.ContextMenuItem>Copy</m.ContextMenuItem></m.ContextMenuPopup></m.ContextMenu> }))),
  // --- Batch 33 (+37 recovered bundui + kibo-ui — 1,500+ LIVE MILESTONE!) ---
  'bundui:accordion-collapsible': makeLazy(() => import('../os-vendor/bundui/accordion-collapsible.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:accordion-default': makeLazy(() => import('../os-vendor/bundui/accordion-default.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-danger': makeLazy(() => import('../os-vendor/bundui/alert-danger.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-default': makeLazy(() => import('../os-vendor/bundui/alert-default.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-success': makeLazy(() => import('../os-vendor/bundui/alert-success.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-warning': makeLazy(() => import('../os-vendor/bundui/alert-warning.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-with-action-button': makeLazy(() => import('../os-vendor/bundui/alert-with-action-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-with-dismiss': makeLazy(() => import('../os-vendor/bundui/alert-with-dismiss.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-with-icon': makeLazy(() => import('../os-vendor/bundui/alert-with-icon.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:alert-with-title': makeLazy(() => import('../os-vendor/bundui/alert-with-title.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:animated-gradient-text': makeLazy(() => import('../os-vendor/bundui/animated-gradient-text.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:avatar-fallback-only': makeLazy(() => import('../os-vendor/bundui/avatar-fallback-only.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-default': makeLazy(() => import('../os-vendor/bundui/badge-default.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-destructive': makeLazy(() => import('../os-vendor/bundui/badge-destructive.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-indicator': makeLazy(() => import('../os-vendor/bundui/badge-indicator.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-outline': makeLazy(() => import('../os-vendor/bundui/badge-outline.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-secondary': makeLazy(() => import('../os-vendor/bundui/badge-secondary.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-with-dismiss': makeLazy(() => import('../os-vendor/bundui/badge-with-dismiss.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:badge-with-icon': makeLazy(() => import('../os-vendor/bundui/badge-with-icon.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:banners-01': makeLazy(() => import('../os-vendor/bundui/banners-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:banners-02': makeLazy(() => import('../os-vendor/bundui/banners-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-default': makeLazy(() => import('../os-vendor/bundui/button-default.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-destructive': makeLazy(() => import('../os-vendor/bundui/button-destructive.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-disabled': makeLazy(() => import('../os-vendor/bundui/button-disabled.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-ghost': makeLazy(() => import('../os-vendor/bundui/button-ghost.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-icon-sizes': makeLazy(() => import('../os-vendor/bundui/button-icon-sizes.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-link': makeLazy(() => import('../os-vendor/bundui/button-link.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-loading': makeLazy(() => import('../os-vendor/bundui/button-loading.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-loading-with-icon': makeLazy(() => import('../os-vendor/bundui/button-loading-with-icon.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-only-icon': makeLazy(() => import('../os-vendor/bundui/button-only-icon.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'kibo-ui:announcement': makeLazy(() => import('../os-vendor/kibo-ui/announcement.tsx').then(m => ({ default: () => <m.Announcement><m.AnnouncementTag>New</m.AnnouncementTag><m.AnnouncementTitle>1,500+ Live Components!</m.AnnouncementTitle></m.Announcement> }))),
  'kibo-ui:avatar-stack': makeLazy(() => import('../os-vendor/kibo-ui/avatar-stack.tsx').then(m => ({ default: () => <m.AvatarStack><span className="size-8 rounded-full bg-sky-500/30 border border-sky-400 flex items-center justify-center text-[10px] font-bold">SA</span><span className="size-8 rounded-full bg-purple-500/30 border border-purple-400 flex items-center justify-center text-[10px] font-bold">UI</span><span className="size-8 rounded-full bg-emerald-500/30 border border-emerald-400 flex items-center justify-center text-[10px] font-bold">FX</span></m.AvatarStack> }))),
  'kibo-ui:pill': makeLazy(() => import('../os-vendor/kibo-ui/pill.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.Pill><m.PillIndicator variant="success" pulse /> Live</m.Pill><m.Pill>Kibo UI</m.Pill></div> }))),
  'kibo-ui:status': makeLazy(() => import('../os-vendor/kibo-ui/status.tsx').then(m => ({ default: () => <div className="flex gap-2"><m.Status status="online"><m.StatusIndicator /><m.StatusLabel>Online</m.StatusLabel></m.Status><m.Status status="maintenance"><m.StatusIndicator /><m.StatusLabel>Syncing</m.StatusLabel></m.Status></div> }))),
  'kibo-ui:ticker': makeLazy(() => import('../os-vendor/kibo-ui/ticker.tsx').then(m => ({ default: () => <m.Ticker><m.TickerSymbol symbol="UI" /><m.TickerPrice price={1510} /><m.TickerPriceChange change={40} /></m.Ticker> }))),
  'kibo-ui:snippet': makeLazy(() => import('../os-vendor/kibo-ui/snippet.tsx').then(m => ({ default: () => <m.Snippet value="npx" className="w-56"><m.SnippetHeader><m.SnippetTabsList><m.SnippetTabsTrigger value="npx">npm</m.SnippetTabsTrigger></m.SnippetTabsList><m.SnippetCopyButton value="npm run build" /></m.SnippetHeader><m.SnippetTabsContent value="npx">npm run build</m.SnippetTabsContent></m.Snippet> }))),
  'kibo-ui:cursor': makeLazy(() => import('../os-vendor/kibo-ui/cursor.tsx').then(m => ({ default: () => <m.Cursor><m.CursorPointer /><m.CursorBody><m.CursorName>Kibo</m.CursorName><m.CursorMessage>Live preview!</m.CursorMessage></m.CursorBody></m.Cursor> }))),
  // --- Batch 34 (+51 remaining clean recovered bundui!) ---
  'bundui:button-outline': makeLazy(() => import('../os-vendor/bundui/button-outline.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-secondary': makeLazy(() => import('../os-vendor/bundui/button-secondary.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-sizes': makeLazy(() => import('../os-vendor/bundui/button-sizes.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:button-with-icon': makeLazy(() => import('../os-vendor/bundui/button-with-icon.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-colored': makeLazy(() => import('../os-vendor/bundui/card-colored.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-default': makeLazy(() => import('../os-vendor/bundui/card-default.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-with-action': makeLazy(() => import('../os-vendor/bundui/card-with-action.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-with-footer': makeLazy(() => import('../os-vendor/bundui/card-with-footer.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-with-header': makeLazy(() => import('../os-vendor/bundui/card-with-header.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-with-header-description': makeLazy(() => import('../os-vendor/bundui/card-with-header-description.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:card-with-header-icon': makeLazy(() => import('../os-vendor/bundui/card-with-header-icon.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:checkbox': makeLazy(() => import('../os-vendor/bundui/checkbox.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:checkout-forms-01': makeLazy(() => import('../os-vendor/bundui/checkout-forms-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cookie-consent-01': makeLazy(() => import('../os-vendor/bundui/cookie-consent-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cookie-consent-03': makeLazy(() => import('../os-vendor/bundui/cookie-consent-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cta-sections-01': makeLazy(() => import('../os-vendor/bundui/cta-sections-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cta-sections-04': makeLazy(() => import('../os-vendor/bundui/cta-sections-04.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:dialog': makeLazy(() => import('../os-vendor/bundui/dialog.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:drawer': makeLazy(() => import('../os-vendor/bundui/drawer.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:dropdown-menu': makeLazy(() => import('../os-vendor/bundui/dropdown-menu.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:feature-sections': makeLazy(() => import('../os-vendor/bundui/feature-sections.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:input': makeLazy(() => import('../os-vendor/bundui/input.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:newsletter-sections': makeLazy(() => import('../os-vendor/bundui/newsletter-sections.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:order-summaries-02': makeLazy(() => import('../os-vendor/bundui/order-summaries-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:popover': makeLazy(() => import('../os-vendor/bundui/popover.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:pricing-sections-03': makeLazy(() => import('../os-vendor/bundui/pricing-sections-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-details': makeLazy(() => import('../os-vendor/bundui/product-details.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:progress': makeLazy(() => import('../os-vendor/bundui/progress.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:promo-sections-01': makeLazy(() => import('../os-vendor/bundui/promo-sections-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:promotional-01': makeLazy(() => import('../os-vendor/bundui/promotional-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:promotional-02': makeLazy(() => import('../os-vendor/bundui/promotional-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:property-list-02': makeLazy(() => import('../os-vendor/bundui/property-list-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:select-01': makeLazy(() => import('../os-vendor/bundui/select-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:select-02': makeLazy(() => import('../os-vendor/bundui/select-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:select-03': makeLazy(() => import('../os-vendor/bundui/select-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:select-04': makeLazy(() => import('../os-vendor/bundui/select-04.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:select-05': makeLazy(() => import('../os-vendor/bundui/select-05.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:sheet': makeLazy(() => import('../os-vendor/bundui/sheet.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:skeleton': makeLazy(() => import('../os-vendor/bundui/skeleton.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:slider': makeLazy(() => import('../os-vendor/bundui/slider.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stat-cards-01': makeLazy(() => import('../os-vendor/bundui/stat-cards-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stat-cards-02': makeLazy(() => import('../os-vendor/bundui/stat-cards-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stat-cards-03': makeLazy(() => import('../os-vendor/bundui/stat-cards-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stat-cards-04': makeLazy(() => import('../os-vendor/bundui/stat-cards-04.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stat-cards-07': makeLazy(() => import('../os-vendor/bundui/stat-cards-07.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stats-section-01': makeLazy(() => import('../os-vendor/bundui/stats-section-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stats-section-02': makeLazy(() => import('../os-vendor/bundui/stats-section-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:switch': makeLazy(() => import('../os-vendor/bundui/switch.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:tabs': makeLazy(() => import('../os-vendor/bundui/tabs.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:toggle-group': makeLazy(() => import('../os-vendor/bundui/toggle-group.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:tooltip': makeLazy(() => import('../os-vendor/bundui/tooltip.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'smoothui:ai-loader': makeLazy(() => import('../os-vendor/smoothui/ai-loader.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Thinking…" showElapsed /></div> }))),
  'smoothui:animated-tags': makeLazy(() => import('../os-vendor/smoothui/animated-tags.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:aurora-curtain': makeLazy(() => import('../os-vendor/smoothui/aurora-curtain.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="relative h-32 w-56 rounded-xl overflow-hidden flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white">Aurora Curtain</span></m.default></div> }))),
  'smoothui:backplate-composer': makeLazy(() => import('../os-vendor/smoothui/backplate-composer.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:border-beam': makeLazy(() => import('../os-vendor/smoothui/border-beam.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="relative h-24 w-52 rounded-xl bg-slate-900/90 border border-slate-700/60 flex items-center justify-center"><span className="text-xs font-semibold text-slate-200">Border Beam</span></m.default></div> }))),
  'smoothui:breakpoint-indicator': makeLazy(() => import('../os-vendor/smoothui/breakpoint-indicator.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default fixed={false} enabled /></div> }))),
  'smoothui:button-copy': makeLazy(() => import('../os-vendor/smoothui/button-copy.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:cloth-drape': makeLazy(() => import('../os-vendor/smoothui/cloth-drape.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-32 w-56 flex items-center justify-center"><m.default /></div></div> }))),
  'smoothui:count-badge': makeLazy(() => import('../os-vendor/smoothui/count-badge.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default variant="count" count={7} ping><span className="inline-flex h-9 w-24 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-100">Inbox</span></m.default></div> }))),
  'smoothui:cta-1': makeLazy(() => import('../os-vendor/smoothui/cta-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:cta-3': makeLazy(() => import('../os-vendor/smoothui/cta-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:digit-roll': makeLazy(() => import('../os-vendor/smoothui/digit-roll.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default defaultValue={42} /></div> }))),
  'smoothui:dot-current': makeLazy(() => import('../os-vendor/smoothui/dot-current.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="relative h-32 w-56 rounded-xl overflow-hidden flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white">Dot Current</span></m.default></div> }))),
  'smoothui:drawing-cursor': makeLazy(() => import('../os-vendor/smoothui/drawing-cursor.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="relative h-32 w-56 rounded-xl border border-slate-700/60 bg-slate-900/80 overflow-hidden flex items-center justify-center"><span className="text-xs text-slate-300 pointer-events-none">Draw Here</span></m.default></div> }))),
  'smoothui:duration-picker': makeLazy(() => import('../os-vendor/smoothui/duration-picker.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default defaultValue={125} /></div> }))),
  'smoothui:exposure-slider': makeLazy(() => import('../os-vendor/smoothui/exposure-slider.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:features-1': makeLazy(() => import('../os-vendor/smoothui/features-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:features-2': makeLazy(() => import('../os-vendor/smoothui/features-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:grid-loader': makeLazy(() => import('../os-vendor/smoothui/grid-loader.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:header-5': makeLazy(() => import('../os-vendor/smoothui/header-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:header-6': makeLazy(() => import('../os-vendor/smoothui/header-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:input': makeLazy(() => import('../os-vendor/smoothui/input.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default placeholder="Type something..." /></div> }))),
  'smoothui:latch-key': makeLazy(() => import('../os-vendor/smoothui/latch-key.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default>Latch</m.default></div> }))),
  'smoothui:magnetic-field': makeLazy(() => import('../os-vendor/smoothui/magnetic-field.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="relative h-32 w-56 rounded-xl bg-slate-900/80 border border-slate-700/60 overflow-hidden flex items-center justify-center"><span className="text-xs font-semibold text-sky-300">Hover Field</span></m.default></div> }))),
  'smoothui:morph-toggle': makeLazy(() => import('../os-vendor/smoothui/morph-toggle.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:motion-loader': makeLazy(() => import('../os-vendor/smoothui/motion-loader.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:music-toggle': makeLazy(() => import('../os-vendor/smoothui/music-toggle.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:number-field': makeLazy(() => import('../os-vendor/smoothui/number-field.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Quantity" defaultValue={5} /></div> }))),
  'smoothui:number-flow': makeLazy(() => import('../os-vendor/smoothui/number-flow.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:otp-field': makeLazy(() => import('../os-vendor/smoothui/otp-field.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Verify code" /></div> }))),
  'smoothui:page-preloader': makeLazy(() => import('../os-vendor/smoothui/page-preloader.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl border border-slate-700/60"><m.default container /></div></div> }))),
  'smoothui:particle-atlas': makeLazy(() => import('../os-vendor/smoothui/particle-atlas.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl bg-slate-950"><m.default /></div></div> }))),
  'smoothui:pixel-flow-field': makeLazy(() => import('../os-vendor/smoothui/pixel-flow-field.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="relative h-32 w-56 rounded-xl overflow-hidden flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white">Pixel Flow</span></m.default></div> }))),
  'smoothui:rocker-switch': makeLazy(() => import('../os-vendor/smoothui/rocker-switch.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:scramble-hover': makeLazy(() => import('../os-vendor/smoothui/scramble-hover.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="text-lg font-bold text-sky-300">Hover to Scramble</m.default></div> }))),
  'smoothui:scrubber': makeLazy(() => import('../os-vendor/smoothui/scrubber.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:smooth-button': makeLazy(() => import('../os-vendor/smoothui/smooth-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default>Smooth Action</m.default></div> }))),
  'smoothui:spin-bloom': makeLazy(() => import('../os-vendor/smoothui/spin-bloom.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-32 w-56 flex items-center justify-center"><m.default /></div></div> }))),
  'smoothui:squircle': makeLazy(() => import('../os-vendor/smoothui/squircle.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="h-24 w-44 bg-gradient-to-br from-sky-500/30 to-indigo-500/30 border border-sky-400/40 flex items-center justify-center text-xs font-bold text-white">Squircle</m.default></div> }))),
  'smoothui:textarea': makeLazy(() => import('../os-vendor/smoothui/textarea.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default placeholder="Write a message..." rows={3} /></div> }))),
  'smoothui:theme-toggle': makeLazy(() => import('../os-vendor/smoothui/theme-toggle.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:typewriter-text': makeLazy(() => import('../os-vendor/smoothui/typewriter-text.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default loop className="text-sm font-semibold text-sky-300">Smooth animated text…</m.default></div> }))),
  'smoothui:unlock-face-id': makeLazy(() => import('../os-vendor/smoothui/unlock-face-id.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'animate-ui:backgrounds-bubble': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-bubble.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.BubbleBackground interactive className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white drop-shadow">Bubble Background</span></div> }))),
  'animate-ui:backgrounds-fireworks': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-fireworks.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.FireworksBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white/90 pointer-events-none">Fireworks</span></div> }))),
  'animate-ui:backgrounds-glyph': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-glyph.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.GlyphBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-sky-200 pointer-events-none">Glyph Field</span></div> }))),
  'animate-ui:backgrounds-gradient': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-gradient.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.GradientBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white drop-shadow">Gradient</span></div> }))),
  'animate-ui:backgrounds-gravity-stars': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-gravity-stars.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.GravityStarsBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-sky-200 pointer-events-none">Gravity Stars</span></div> }))),
  'animate-ui:backgrounds-hexagon': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-hexagon.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.HexagonBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white/90 pointer-events-none">Hexagon Grid</span></div> }))),
  'animate-ui:backgrounds-hole': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-hole.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.HoleBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white/90 pointer-events-none">Hole Vortex</span></div> }))),
  'animate-ui:backgrounds-stars': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-stars.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.StarsBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-white/90 pointer-events-none">Starfield</span></div> }))),
  'animate-ui:backgrounds-topography': makeLazy(() => import('../os-vendor/animate-ui/backgrounds-topography.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl bg-slate-950"><m.TopographyBackground className="absolute inset-0" /><span className="relative z-10 flex h-full items-center justify-center text-xs font-bold text-sky-200 pointer-events-none">Topography</span></div> }))),
  'animate-ui:buttons-flip': makeLazy(() => import('../os-vendor/animate-ui/buttons-flip.tsx').then(m => ({ default: () => <m.FlipButton from="top"><m.FlipButtonFront className="bg-sky-500 text-slate-950 font-semibold px-4 text-xs">Hover to Flip</m.FlipButtonFront><m.FlipButtonBack className="bg-indigo-500 text-white font-semibold px-4 text-xs">Flipped!</m.FlipButtonBack></m.FlipButton> }))),
  'animate-ui:buttons-liquid': makeLazy(() => import('../os-vendor/animate-ui/buttons-liquid.tsx').then(m => ({ default: () => <m.LiquidButton className="px-5 py-2.5 rounded-lg border border-sky-400/50 text-xs font-bold text-sky-200">Liquid Hover</m.LiquidButton> }))),
  'animate-ui:buttons-theme-toggler': makeLazy(() => import('../os-vendor/animate-ui/buttons-theme-toggler.tsx').then(m => ({ default: () => <AnimateUiThemeDemo ThemeTogglerButton={m.ThemeTogglerButton} /> }))),
  'smoothui:agent-avatar': makeLazy(() => import('../os-vendor/smoothui/agent-avatar.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default seed="react-uis-agent" size={72} animated /></div> }))),
  'smoothui:ai-artifact': makeLazy(() => import('../os-vendor/smoothui/ai-artifact.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="Card.tsx" defaultPane="preview" preview={<div className="p-2 text-xs text-sky-300 font-semibold">Live Component Preview</div>} code={<pre className="p-2 text-[10px] text-slate-300">{`export const Card = () => <div />;`}</pre>} copyText="export const Card = () => <div />;" /></div> }))),
  'smoothui:ai-citation': makeLazy(() => import('../os-vendor/smoothui/ai-citation.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label={1} title="Motion Docs" url="#docs" description="Spring physics and layout transitions." /></div> }))),
  'smoothui:ai-context-meter': makeLazy(() => import('../os-vendor/smoothui/ai-context-meter.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default used={68400} limit={128000} breakdown={[{ label: "System", tokens: 12400 }, { label: "History", tokens: 56000 }]} /></div> }))),
  'smoothui:ai-message': makeLazy(() => import('../os-vendor/smoothui/ai-message.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default copyText="Live self-hosted UI component ready!">All animations run locally with zero external redirects.</m.default></div> }))),
  'smoothui:ai-response': makeLazy(() => import('../os-vendor/smoothui/ai-response.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default text="Built 1,600+ live components [1] with local assets [2]." isStreaming citations={[{ id: "c1", index: 1, title: "Gallery" }, { id: "c2", index: 2, title: "Assets" }]} /></div> }))),
  'smoothui:ai-sources': makeLazy(() => import('../os-vendor/smoothui/ai-sources.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default defaultOpen label="Sources" sources={[{ id: "s1", title: "Motion Guide", url: "#motion", snippet: "Spring presets" }, { id: "s2", title: "Tailwind v4", url: "#tw", snippet: "Utility theme" }]} /></div> }))),
  'smoothui:ai-tool-call': makeLazy(() => import('../os-vendor/smoothui/ai-tool-call.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default name="search_ui" status="done" summary="3 hits" defaultOpen args={<span className="text-[10px]">{"{ q: \"beam\" }"}</span>} result={<span className="text-[10px] text-emerald-300">border-beam, animated-beam</span>} /></div> }))),
  'smoothui:ambient-fader': makeLazy(() => import('../os-vendor/smoothui/ambient-fader.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default src={sample5} alt="Studio ambient" label="Glow" defaultValue={78} /></div> }))),
  'smoothui:animated-avatar-group': makeLazy(() => import('../os-vendor/smoothui/animated-avatar-group.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default size={34} avatars={[{ src: sample3, alt: "Ava" }, { src: sample4, alt: "Leo" }, { src: sample5, alt: "Mia" }, { src: sample6, alt: "Kai" }]} /></div> }))),
  'smoothui:animated-list': makeLazy(() => import('../os-vendor/smoothui/animated-list.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default maxVisible={3} items={[{ id: "1", content: <div className="px-2.5 py-1.5 text-xs">Build passed</div> }, { id: "2", content: <div className="px-2.5 py-1.5 text-xs">3,605 mirrored</div> }, { id: "3", content: <div className="px-2.5 py-1.5 text-xs">Zero redirects</div> }]} /></div> }))),
  'smoothui:animated-stepper': makeLazy(() => import('../os-vendor/smoothui/animated-stepper.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default defaultStep={1} steps={[{ label: "Pick" }, { label: "Tune" }, { label: "Ship" }]} /></div> }))),
  'smoothui:bokeh-flight': makeLazy(() => import('../os-vendor/smoothui/bokeh-flight.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default images={[sample3, sample4, sample5, sample6]} /></div></div> }))),
  'smoothui:card-swipe-deck': makeLazy(() => import('../os-vendor/smoothui/card-swipe-deck.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-36 w-52"><m.default items={[{ id: "a", content: <div className="p-4 text-xs font-bold text-slate-100">Swipe Left or Right</div> }, { id: "b", content: <div className="p-4 text-xs font-bold text-sky-300">Next Card</div> }]} /></div></div> }))),
  'smoothui:clip-corners-button': makeLazy(() => import('../os-vendor/smoothui/clip-corners-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default>Clip Corners</m.default></div> }))),
  'smoothui:code-block': makeLazy(() => import('../os-vendor/smoothui/code-block.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default code={`const glow = true;\nexport default glow;`} /></div> }))),
  'smoothui:dot-morph-button': makeLazy(() => import('../os-vendor/smoothui/dot-morph-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Explore" /></div> }))),
  'smoothui:expandable-cards': makeLazy(() => import('../os-vendor/smoothui/expandable-cards.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default cards={[{ id: 1, title: "Motion", content: "Fluid springs.", image: sample3 }, { id: 2, title: "Shaders", content: "WebGL FX.", image: sample4 }]} /></div> }))),
  'smoothui:file-tree': makeLazy(() => import('../os-vendor/smoothui/file-tree.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default defaultExpanded={["src"]} items={[{ id: "src", name: "src", type: "folder", children: [{ id: "app", name: "App.jsx", type: "file" }, { id: "css", name: "styles.css", type: "file" }] }, { id: "pkg", name: "package.json", type: "file" }]} /></div> }))),
  'smoothui:float-input': makeLazy(() => import('../os-vendor/smoothui/float-input.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Email address" /></div> }))),
  'smoothui:folder-reveal': makeLazy(() => import('../os-vendor/smoothui/folder-reveal.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Assets" size={140} items={[{ id: "f1", content: <div className="p-2 text-[10px]">Cards</div> }, { id: "f2", content: <div className="p-2 text-[10px]">Charts</div> }, { id: "f3", content: <div className="p-2 text-[10px]">Shaders</div> }]} /></div> }))),
  'smoothui:glass-card': makeLazy(() => import('../os-vendor/smoothui/glass-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default interactive className="p-4 text-center"><span className="text-xs font-bold text-white">Glass Card</span></m.default></div> }))),
  'smoothui:hold-ring-button': makeLazy(() => import('../os-vendor/smoothui/hold-ring-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default icon={<span className="text-xs font-bold">●</span>} onHoldComplete={() => {}}>Hold</m.default></div> }))),
  'smoothui:hover-expand': makeLazy(() => import('../os-vendor/smoothui/hover-expand.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-32 w-56"><m.default items={[{ id: "1", title: "Alpha", image: sample3 }, { id: "2", title: "Beta", image: sample4 }, { id: "3", title: "Gamma", image: sample5 }]} /></div></div> }))),
  'smoothui:interactive-image-selector': makeLazy(() => import('../os-vendor/smoothui/interactive-image-selector.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default images={[{ id: 1, src: sample3, alt: "One" }, { id: 2, src: sample4, alt: "Two" }, { id: 3, src: sample5, alt: "Three" }]} /></div> }))),
  'smoothui:lenticular-print': makeLazy(() => import('../os-vendor/smoothui/lenticular-print.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="w-52"><m.default first={sample3} second={sample4} label="Shift view" /></div></div> }))),
  'smoothui:switchboard-card': makeLazy(() => import('../os-vendor/smoothui/switchboard-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="Live Status" subtitle="All nodes online" randomLights columns={12} rows={4} /></div> }))),
  'smoothui:text-morph': makeLazy(() => import('../os-vendor/smoothui/text-morph.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTextMorphDemo Comp={m.default} /></div> }))),
  'smoothui:animated-file-upload': makeLazy(() => import('../os-vendor/smoothui/animated-file-upload.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default onFilesSelected={() => {}} /></div> }))),
  'smoothui:aperture-blur-transition': makeLazy(() => import('../os-vendor/smoothui/aperture-blur-transition.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={m.default} label="Aperture" /></div> }))),
  'smoothui:auth-form': makeLazy(() => import('../os-vendor/smoothui/auth-form.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default mode="signin" /></div> }))),
  'smoothui:chroma-blur-transition': makeLazy(() => import('../os-vendor/smoothui/chroma-blur-transition.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={m.default} label="Chroma" /></div> }))),
  'smoothui:cursor-image-trail': makeLazy(() => import('../os-vendor/smoothui/cursor-image-trail.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default images={[{ src: sample3, alt: "One" }, { src: sample4, alt: "Two" }, { src: sample5, alt: "Three" }]} className="relative h-28 w-52 rounded-xl border border-slate-700/60 bg-slate-900/70 flex items-center justify-center"><span className="text-xs font-semibold text-slate-300">Move Cursor</span></m.default></div> }))),
  'smoothui:faq-1': makeLazy(() => import('../os-vendor/smoothui/faq-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:floating-navbar': makeLazy(() => import('../os-vendor/smoothui/floating-navbar.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default blur position="top" items={[{ id: "home", label: "Home", href: "#home" }, { id: "work", label: "UI", href: "#ui" }, { id: "docs", label: "Docs", href: "#docs" }]} /></div> }))),
  'smoothui:hover-image-list': makeLazy(() => import('../os-vendor/smoothui/hover-image-list.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default items={[{ id: "1", title: "Motion", image: sample3, alt: "Motion" }, { id: "2", title: "Shaders", image: sample4, alt: "Shaders" }]} /></div> }))),
  'smoothui:liquid-grip': makeLazy(() => import('../os-vendor/smoothui/liquid-grip.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Notes" placeholder="Drag bottom edge..." /></div> }))),
  'smoothui:mac-terminal': makeLazy(() => import('../os-vendor/smoothui/mac-terminal.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="zsh" autoPlay loop lines={[{ id: "1", type: "command", text: "npm run build" }, { id: "2", type: "output", text: "✓ 2,400+ live components" }]} /></div> }))),
  'smoothui:magnetic-button': makeLazy(() => import('../os-vendor/smoothui/magnetic-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default>Magnetic</m.default></div> }))),
  'smoothui:mail-pocket': makeLazy(() => import('../os-vendor/smoothui/mail-pocket.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default src={sample3} aria-label="Mail Pocket" /></div> }))),
  'smoothui:meter': makeLazy(() => import('../os-vendor/smoothui/meter.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default value={72} label="Storage" /></div> }))),
  'smoothui:notched-option': makeLazy(() => import('../os-vendor/smoothui/notched-option.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Pro Plan" description="All modules" price="$19" defaultChecked /></div> }))),
  'smoothui:orbital-image-wheel': makeLazy(() => import('../os-vendor/smoothui/orbital-image-wheel.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-36 w-52 flex items-center justify-center"><m.default autoRotate radius={52} items={[{ id: "1", src: sample3, alt: "1" }, { id: "2", src: sample4, alt: "2" }, { id: "3", src: sample5, alt: "3" }, { id: "4", src: sample6, alt: "4" }]} /></div></div> }))),
  'smoothui:perforated-pass': makeLazy(() => import('../os-vendor/smoothui/perforated-pass.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="Design Conf" date="Dec 25" seat="A12" venue="Main Hall" code="UI-2026" /></div> }))),
  'smoothui:product-card': makeLazy(() => import('../os-vendor/smoothui/product-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="Studio Pack" price={49} image={sample3} /></div> }))),
  'smoothui:progress': makeLazy(() => import('../os-vendor/smoothui/progress.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default value={68} label="Build" /></div> }))),
  'smoothui:rolling-text': makeLazy(() => import('../os-vendor/smoothui/rolling-text.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default text="ANIMATED" className="text-xl font-extrabold text-sky-300" /></div> }))),
  'smoothui:scroll-image-reveal': makeLazy(() => import('../os-vendor/smoothui/scroll-image-reveal.tsx').then(m => ({ default: () => <div className="w-52 h-28 overflow-hidden rounded-xl"><m.default src={sample4} alt="Reveal demo" className="h-28 w-52" /></div> }))),
  'smoothui:scrub-value': makeLazy(() => import('../os-vendor/smoothui/scrub-value.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Opacity" defaultValue={64} min={0} max={100} /></div> }))),
  'smoothui:sdf-blob-transition': makeLazy(() => import('../os-vendor/smoothui/sdf-blob-transition.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={m.default} label="SDF Blob" /></div> }))),
  'smoothui:shader-reveal-transition': makeLazy(() => import('../os-vendor/smoothui/shader-reveal-transition.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={m.default} label="Shader" /></div> }))),
  'smoothui:shutter-print': makeLazy(() => import('../os-vendor/smoothui/shutter-print.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default src={sample3} back="Captured" aria-label="Shutter Print" /></div> }))),
  'smoothui:slide-vault': makeLazy(() => import('../os-vendor/smoothui/slide-vault.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default src={sample4} back="Unlocked" aria-label="Slide Vault" /></div> }))),
  'smoothui:social-hover-card': makeLazy(() => import('../os-vendor/smoothui/social-hover-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default profile={{ id: "u1", name: "Alex Rivera", handle: "@arivera", avatar: sample3, bio: "Building smooth UIs.", verified: true }} /></div> }))),
  'smoothui:stats-1': makeLazy(() => import('../os-vendor/smoothui/stats-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:stats-2': makeLazy(() => import('../os-vendor/smoothui/stats-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:switch': makeLazy(() => import('../os-vendor/smoothui/switch.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default aria-label="Enable motion" defaultChecked /></div> }))),
  'smoothui:toggle': makeLazy(() => import('../os-vendor/smoothui/toggle.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default aria-label="Pin item">Pin</m.default></div> }))),
  'smoothui:tooltip': makeLazy(() => import('../os-vendor/smoothui/tooltip.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default content="Self-hosted live tooltip!"><span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-600 text-xs font-semibold text-slate-100 cursor-pointer">Hover Me</span></m.default></div> }))),
  'smoothui:transfer-dial': makeLazy(() => import('../os-vendor/smoothui/transfer-dial.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Syncing" progress={74} transferred="18.4 MB" speed="4.2 MB/s" /></div> }))),
  'smoothui:arcade-pixel': makeLazy(() => import('../os-vendor/smoothui/arcade-pixel.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default text="LIVE UI" animate="marquee" /></div> }))),
  'smoothui:blur-out-up': makeLazy(() => import('../os-vendor/smoothui/blur-out-up.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Blur Out Up</m.default></div> }))),
  'smoothui:book': makeLazy(() => import('../os-vendor/smoothui/book.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="Motion Craft" width={140} /></div> }))),
  'smoothui:bottom-up-letters': makeLazy(() => import('../os-vendor/smoothui/bottom-up-letters.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Bottom Up</m.default></div> }))),
  'smoothui:depth-parallax-words': makeLazy(() => import('../os-vendor/smoothui/depth-parallax-words.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Depth Parallax</m.default></div> }))),
  'smoothui:emboss-surface': makeLazy(() => import('../os-vendor/smoothui/emboss-surface.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="rounded-xl px-5 py-3 text-xs font-bold text-slate-200">Emboss Surface</m.default></div> }))),
  'smoothui:fade-through': makeLazy(() => import('../os-vendor/smoothui/fade-through.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Design', 'Animate', 'Ship']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:focus-blur-resolve': makeLazy(() => import('../os-vendor/smoothui/focus-blur-resolve.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Focus Resolve</m.default></div> }))),
  'smoothui:gravity-letters': makeLazy(() => import('../os-vendor/smoothui/gravity-letters.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default text="GRAVITY" className="text-xl font-black text-sky-300" /></div> }))),
  'smoothui:kinetic-center-build': makeLazy(() => import('../os-vendor/smoothui/kinetic-center-build.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Build', 'Motion', 'Live']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:kinetic-type-scroll': makeLazy(() => import('../os-vendor/smoothui/kinetic-type-scroll.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default words={["Fluid", "Kinetic", "Type"]} /></div> }))),
  'smoothui:line-by-line-slide': makeLazy(() => import('../os-vendor/smoothui/line-by-line-slide.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} lines={['Smooth motion', 'Zero redirects']} className="text-sm font-bold text-sky-200" /></div> }))),
  'smoothui:mask-reveal-up': makeLazy(() => import('../os-vendor/smoothui/mask-reveal-up.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} lines={['Mask Reveal', 'Upward Entry']} className="text-sm font-bold text-sky-200" /></div> }))),
  'smoothui:micro-scale-fade': makeLazy(() => import('../os-vendor/smoothui/micro-scale-fade.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Micro Scale</m.default></div> }))),
  'smoothui:per-character-rise': makeLazy(() => import('../os-vendor/smoothui/per-character-rise.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Character Rise</m.default></div> }))),
  'smoothui:per-word-crossfade': makeLazy(() => import('../os-vendor/smoothui/per-word-crossfade.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Word Crossfade</m.default></div> }))),
  'smoothui:perspective-text-3d': makeLazy(() => import('../os-vendor/smoothui/perspective-text-3d.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default className="text-xl font-extrabold text-sky-200 tracking-tight">Perspective 3D</m.default></div> }))),
  'smoothui:pixel-brush-canvas': makeLazy(() => import('../os-vendor/smoothui/pixel-brush-canvas.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'smoothui:prism-beam': makeLazy(() => import('../os-vendor/smoothui/prism-beam.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default glow className="relative h-24 w-48 rounded-xl bg-slate-900/90 flex items-center justify-center"><span className="text-xs font-bold text-white">Prism Beam</span></m.default></div> }))),
  'smoothui:ransom-note': makeLazy(() => import('../os-vendor/smoothui/ransom-note.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default text="MOTION" className="text-lg font-bold" /></div> }))),
  'smoothui:reveal-text': makeLazy(() => import('../os-vendor/smoothui/reveal-text.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Reveal Text</m.default></div> }))),
  'smoothui:scale-down-fade': makeLazy(() => import('../os-vendor/smoothui/scale-down-fade.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Scale Fade</m.default></div> }))),
  'smoothui:scroll-reveal-paragraph': makeLazy(() => import('../os-vendor/smoothui/scroll-reveal-paragraph.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default paragraph="Smooth animations compiled directly into your browser with zero external redirects." /></div> }))),
  'smoothui:shared-axis-x': makeLazy(() => import('../os-vendor/smoothui/shared-axis-x.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Slide X', 'Next Step', 'Complete']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:shared-axis-y': makeLazy(() => import('../os-vendor/smoothui/shared-axis-y.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Slide Y', 'Layered UI', 'Fluid']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:shared-axis-z': makeLazy(() => import('../os-vendor/smoothui/shared-axis-z.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Zoom Z', 'Depth FX', 'Crisp']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:shimmer-sweep': makeLazy(() => import('../os-vendor/smoothui/shimmer-sweep.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Shimmer Sweep</m.default></div> }))),
  'smoothui:short-slide-down': makeLazy(() => import('../os-vendor/smoothui/short-slide-down.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Drop In', 'Smooth', 'Ready']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:short-slide-right': makeLazy(() => import('../os-vendor/smoothui/short-slide-right.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default phrases={['Glide Right', 'Fast UI', 'Clean']} interval={1900} className="text-xl font-extrabold text-sky-200 tracking-tight" /></div> }))),
  'smoothui:soft-blur-in': makeLazy(() => import('../os-vendor/smoothui/soft-blur-in.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Soft Blur In</m.default></div> }))),
  'smoothui:spring-scale-in': makeLazy(() => import('../os-vendor/smoothui/spring-scale-in.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Spring Scale</m.default></div> }))),
  'smoothui:stagger-from-center': makeLazy(() => import('../os-vendor/smoothui/stagger-from-center.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">From Center</m.default></div> }))),
  'smoothui:stagger-from-edges': makeLazy(() => import('../os-vendor/smoothui/stagger-from-edges.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">From Edges</m.default></div> }))),
  'smoothui:top-down-letters': makeLazy(() => import('../os-vendor/smoothui/top-down-letters.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default triggerOnView={false} className="text-xl font-extrabold text-sky-200 tracking-tight">Top Down</m.default></div> }))),
  'smoothui:apricot-veil': makeLazy(() => import('../os-vendor/smoothui/apricot-veil.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Apricot Veil</span></m.default></div> }))),
  'smoothui:ceramic-tide': makeLazy(() => import('../os-vendor/smoothui/ceramic-tide.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Ceramic Tide</span></m.default></div> }))),
  'smoothui:chroma-vault': makeLazy(() => import('../os-vendor/smoothui/chroma-vault.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Chroma Vault</span></m.default></div> }))),
  'smoothui:ember-coast': makeLazy(() => import('../os-vendor/smoothui/ember-coast.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Ember Coast</span></m.default></div> }))),
  'smoothui:ion-tunnel': makeLazy(() => import('../os-vendor/smoothui/ion-tunnel.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Ion Tunnel</span></m.default></div> }))),
  'smoothui:iris-folds': makeLazy(() => import('../os-vendor/smoothui/iris-folds.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Iris Folds</span></m.default></div> }))),
  'smoothui:lagoon-floor': makeLazy(() => import('../os-vendor/smoothui/lagoon-floor.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Lagoon Floor</span></m.default></div> }))),
  'smoothui:lunar-transit': makeLazy(() => import('../os-vendor/smoothui/lunar-transit.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Lunar Transit</span></m.default></div> }))),
  'smoothui:mist-pines': makeLazy(() => import('../os-vendor/smoothui/mist-pines.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Mist Pines</span></m.default></div> }))),
  'smoothui:paper-fans': makeLazy(() => import('../os-vendor/smoothui/paper-fans.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Paper Fans</span></m.default></div> }))),
  'smoothui:peak-halo': makeLazy(() => import('../os-vendor/smoothui/peak-halo.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Peak Halo</span></m.default></div> }))),
  'smoothui:pixel-delta': makeLazy(() => import('../os-vendor/smoothui/pixel-delta.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Pixel Delta</span></m.default></div> }))),
  'smoothui:porcelain-hills': makeLazy(() => import('../os-vendor/smoothui/porcelain-hills.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Porcelain Hills</span></m.default></div> }))),
  'smoothui:pulse-seed': makeLazy(() => import('../os-vendor/smoothui/pulse-seed.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Pulse Seed</span></m.default></div> }))),
  'smoothui:radar-terrain': makeLazy(() => import('../os-vendor/smoothui/radar-terrain.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Radar Terrain</span></m.default></div> }))),
  'smoothui:raster-swell': makeLazy(() => import('../os-vendor/smoothui/raster-swell.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Raster Swell</span></m.default></div> }))),
  'smoothui:signal-dunes': makeLazy(() => import('../os-vendor/smoothui/signal-dunes.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Signal Dunes</span></m.default></div> }))),
  'smoothui:silk-loom': makeLazy(() => import('../os-vendor/smoothui/silk-loom.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Silk Loom</span></m.default></div> }))),
  'smoothui:solar-blinds': makeLazy(() => import('../os-vendor/smoothui/solar-blinds.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Solar Blinds</span></m.default></div> }))),
  'smoothui:velvet-orbit': makeLazy(() => import('../os-vendor/smoothui/velvet-orbit.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Velvet Orbit</span></m.default></div> }))),
  'smoothui:window-light': makeLazy(() => import('../os-vendor/smoothui/window-light.tsx').then(m => ({ default: () => <div className="relative h-36 w-60 overflow-hidden rounded-xl"><m.default className="relative h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Window Light</span></m.default></div> }))),
  'smoothui:ai-approval': makeLazy(() => import('../os-vendor/smoothui/ai-approval.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default question="Deploy release v2.4?" options={[{ id: "yes", label: "Approve", detail: "Ship live" }, { id: "no", label: "Reject", destructive: true }]} /></div> }))),
  'smoothui:ai-branch': makeLazy(() => import('../os-vendor/smoothui/ai-branch.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.AIBranch defaultBranch={0}><m.AIBranchMessages><div className="p-2 text-xs text-slate-200">Option A: Spring physics</div><div className="p-2 text-xs text-sky-300">Option B: GLSL shader</div></m.AIBranchMessages><m.AIBranchSelector from="assistant"><m.AIBranchPrevious /><m.AIBranchPage /><m.AIBranchNext /></m.AIBranchSelector></m.AIBranch></div> }))),
  'smoothui:ai-conversation': makeLazy(() => import('../os-vendor/smoothui/ai-conversation.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default contentKey="1"><div className="flex flex-col gap-1.5 text-xs"><div className="rounded-lg bg-slate-800 px-2.5 py-1.5">Show live shaders</div><div className="rounded-lg bg-sky-500/20 px-2.5 py-1.5 text-sky-200">21 GLSL shaders ready!</div></div></m.default></div> }))),
  'smoothui:ai-diff': makeLazy(() => import('../os-vendor/smoothui/ai-diff.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default title="Card.tsx" lines={[{ kind: "context", number: 1, content: "const live = true;" }, { kind: "removed", number: 2, content: "const ext = true;" }, { kind: "added", number: 2, content: "const ext = false;" }]} /></div> }))),
  'smoothui:ai-reasoning': makeLazy(() => import('../os-vendor/smoothui/ai-reasoning.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default defaultOpen><p className="text-[11px] text-slate-300 m-0">Scanned local registry, resolved all shims, verified clean Vite build.</p></m.default></div> }))),
  'smoothui:ai-suggestions': makeLazy(() => import('../os-vendor/smoothui/ai-suggestions.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Try next" suggestions={[{ id: "1", label: "WebGL shaders" }, { id: "2", label: "Animated icons" }]} /></div> }))),
  'smoothui:ai-task-list': makeLazy(() => import('../os-vendor/smoothui/ai-task-list.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default label="Build" tasks={[{ id: "t1", label: "Mirror files", status: "done" }, { id: "t2", label: "Compile shaders", status: "running" }, { id: "t3", label: "Push live", status: "pending" }]} /></div> }))),
  'smoothui:preview-trail': makeLazy(() => import('../os-vendor/smoothui/preview-trail.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default href="#preview" detail="Self-hosted" previews={[sample3, sample4, sample5]}>Hover Preview</m.default></div> }))),
  'smoothui:reviews-carousel': makeLazy(() => import('../os-vendor/smoothui/reviews-carousel.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default height="160px" reviews={[{ id: 1, author: "Ava", title: "Super smooth", body: "Zero redirects, all live." }, { id: 2, author: "Leo", title: "Great kit", body: "2,500+ ready to use." }]} /></div> }))),
  'smoothui:scrollable-card-stack': makeLazy(() => import('../os-vendor/smoothui/scrollable-card-stack.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default cardHeight={130} items={[{ id: "1", name: "Ava", handle: "@ava", href: "#1", avatar: sample3, image: sample4 }, { id: "2", name: "Leo", handle: "@leo", href: "#2", avatar: sample5, image: sample6 }]} /></div> }))),
  'smoothui:slider': makeLazy(() => import('../os-vendor/smoothui/slider.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default aria-label="Opacity" defaultValue={65} min={0} max={100} /></div> }))),
  'smoothui:svg-draw-on-scroll': makeLazy(() => import('../os-vendor/smoothui/svg-draw-on-scroll.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default viewBox="0 0 120 60" path="M10 45 Q 60 5 110 45" /></div> }))),
  'smoothui:time-machine-stack': makeLazy(() => import('../os-vendor/smoothui/time-machine-stack.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-36 w-52"><m.default items={[{ id: "1", content: <div className="p-3 text-xs font-bold text-slate-100">Layer 1 · Live</div> }, { id: "2", content: <div className="p-3 text-xs font-bold text-sky-300">Layer 2 · Motion</div> }, { id: "3", content: <div className="p-3 text-xs font-bold text-indigo-300">Layer 3 · Shader</div> }]} /></div></div> }))),
  'smoothui:wallet-card': makeLazy(() => import('../os-vendor/smoothui/wallet-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default accounts={[{ id: "main", label: "Studio", balance: 4820, currency: "USD", last4: "4242", expiry: "08/29", holder: "Alex Rivera", gradient: "from-sky-500 to-indigo-600" }, { id: "sav", label: "Reserve", balance: 12450, currency: "USD", last4: "8819", gradient: "from-emerald-500 to-teal-600" }]} /></div> }))),
  'smoothui:colour-window': makeLazy(() => import('../os-vendor/smoothui/colour-window.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample3} alt="Colour Window" className="h-full w-full" /></div></div> }))),
  'smoothui:contact-cursor': makeLazy(() => import('../os-vendor/smoothui/contact-cursor.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample4} alt="Contact Cursor" className="h-full w-full" /></div></div> }))),
  'smoothui:focus-cursor': makeLazy(() => import('../os-vendor/smoothui/focus-cursor.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample5} alt="Focus Cursor" className="h-full w-full" /></div></div> }))),
  'smoothui:prism-cursor': makeLazy(() => import('../os-vendor/smoothui/prism-cursor.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample6} alt="Prism Cursor" className="h-full w-full" /></div></div> }))),
  'smoothui:rain-cursor': makeLazy(() => import('../os-vendor/smoothui/rain-cursor.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample3} alt="Rain Cursor" className="h-full w-full" /></div></div> }))),
  'smoothui:reed-cursor': makeLazy(() => import('../os-vendor/smoothui/reed-cursor.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample4} alt="Reed Cursor" className="h-full w-full" /></div></div> }))),
  'bundui:blog-sections-01': makeLazy(() => import('../os-vendor/bundui/blog-sections-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:blog-sections-02': makeLazy(() => import('../os-vendor/bundui/blog-sections-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:circle-path': makeLazy(() => import('../os-vendor/bundui/circle-path.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:combobox': makeLazy(() => import('../os-vendor/bundui/combobox.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:command': makeLazy(() => import('../os-vendor/bundui/command.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cookie-consent-02': makeLazy(() => import('../os-vendor/bundui/cookie-consent-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cta-sections-02': makeLazy(() => import('../os-vendor/bundui/cta-sections-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:cta-sections-03': makeLazy(() => import('../os-vendor/bundui/cta-sections-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:footers': makeLazy(() => import('../os-vendor/bundui/footers.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:hero-sections-05': makeLazy(() => import('../os-vendor/bundui/hero-sections-05.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:modal-dialogs-03': makeLazy(() => import('../os-vendor/bundui/modal-dialogs-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-cards-01': makeLazy(() => import('../os-vendor/bundui/product-cards-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-cards-02': makeLazy(() => import('../os-vendor/bundui/product-cards-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-cards-03': makeLazy(() => import('../os-vendor/bundui/product-cards-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-cards-04': makeLazy(() => import('../os-vendor/bundui/product-cards-04.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-cards-05': makeLazy(() => import('../os-vendor/bundui/product-cards-05.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-cards-06': makeLazy(() => import('../os-vendor/bundui/product-cards-06.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-list-01': makeLazy(() => import('../os-vendor/bundui/product-list-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-list-02': makeLazy(() => import('../os-vendor/bundui/product-list-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:product-list-03': makeLazy(() => import('../os-vendor/bundui/product-list-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:property-detail': makeLazy(() => import('../os-vendor/bundui/property-detail.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:property-filters': makeLazy(() => import('../os-vendor/bundui/property-filters.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:property-list-01': makeLazy(() => import('../os-vendor/bundui/property-list-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:sidebar': makeLazy(() => import('../os-vendor/bundui/sidebar.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:stat-cards-05': makeLazy(() => import('../os-vendor/bundui/stat-cards-05.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:team-sections-01': makeLazy(() => import('../os-vendor/bundui/team-sections-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:team-sections-02': makeLazy(() => import('../os-vendor/bundui/team-sections-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'kibo-ui:banner': makeLazy(() => import('../os-vendor/kibo-ui/banner.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Banner inset className="rounded-lg"><m.BannerTitle className="text-xs">Release v2.5 live — zero redirects!</m.BannerTitle></m.Banner></div> }))),
  'kibo-ui:combobox': makeLazy(() => import('../os-vendor/kibo-ui/combobox.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Combobox data={[{ label: "Motion", value: "motion" }, { label: "Shaders", value: "shaders" }, { label: "Charts", value: "charts" }]} type="component"><m.ComboboxTrigger className="w-44 text-xs" /><m.ComboboxContent><m.ComboboxInput placeholder="Search..." /><m.ComboboxEmpty /><m.ComboboxList><m.ComboboxGroup><m.ComboboxItem value="motion">Motion</m.ComboboxItem><m.ComboboxItem value="shaders">Shaders</m.ComboboxItem></m.ComboboxGroup></m.ComboboxList></m.ComboboxContent></m.Combobox></div> }))),
  'kibo-ui:comparison': makeLazy(() => import('../os-vendor/kibo-ui/comparison.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Comparison className="h-28 w-52 rounded-lg overflow-hidden border border-slate-700"><m.ComparisonItem position="left"><img src={sample3} alt="Before" className="h-full w-full object-cover" /></m.ComparisonItem><m.ComparisonItem position="right"><img src={sample4} alt="After" className="h-full w-full object-cover" /></m.ComparisonItem><m.ComparisonHandle /></m.Comparison></div> }))),
  'kibo-ui:contribution-graph': makeLazy(() => import('../os-vendor/kibo-ui/contribution-graph.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ContributionGraph data={Array.from({ length: 56 }, (_, i) => ({ date: new Date(Date.now() - (55 - i) * 86400000).toISOString().slice(0, 10), count: i % 5, level: i % 5 }))}><m.ContributionGraphCalendar>{({ activity, dayIndex, weekIndex }) => <m.ContributionGraphBlock activity={activity} dayIndex={dayIndex} weekIndex={weekIndex} />}</m.ContributionGraphCalendar></m.ContributionGraph></div> }))),
  'kibo-ui:deck': makeLazy(() => import('../os-vendor/kibo-ui/deck.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="h-28 w-44"><m.Deck><m.DeckCards>{["Card 1 · Live", "Card 2 · Drag", "Card 3 · Ship"].map((t, i) => <m.DeckItem key={i} className="rounded-xl border border-slate-700 bg-slate-900 p-4 text-xs font-bold text-sky-300 flex items-center justify-center">{t}</m.DeckItem>)}</m.DeckCards><m.DeckEmpty /></m.Deck></div></div> }))),
  'kibo-ui:rating': makeLazy(() => import('../os-vendor/kibo-ui/rating.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Rating defaultValue={4}>{Array.from({ length: 5 }).map((_, i) => <m.RatingButton key={i} />)}</m.Rating></div> }))),
  'kibo-ui:relative-time': makeLazy(() => import('../os-vendor/kibo-ui/relative-time.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.RelativeTime className="text-xs font-mono text-sky-300"><m.RelativeTimeZone zone="UTC"><m.RelativeTimeZoneLabel /><m.RelativeTimeZoneDisplay /></m.RelativeTimeZone></m.RelativeTime></div> }))),
  'kibo-ui:tags': makeLazy(() => import('../os-vendor/kibo-ui/tags.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Tags><m.TagsTrigger className="w-44 text-xs"><m.TagsValue>Motion</m.TagsValue><m.TagsValue>UI</m.TagsValue></m.TagsTrigger></m.Tags></div> }))),
  'kibo-ui:theme-switcher': makeLazy(() => import('../os-vendor/kibo-ui/theme-switcher.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ThemeSwitcher defaultValue="dark" /></div> }))),
  'kibo-ui:tree': makeLazy(() => import('../os-vendor/kibo-ui/tree.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.TreeProvider defaultExpandedIds={["src"]}><m.TreeView><m.TreeNode nodeId="src"><m.TreeNodeTrigger><m.TreeIcon hasChildren /><m.TreeLabel>src</m.TreeLabel></m.TreeNodeTrigger><m.TreeNodeContent hasChildren><m.TreeNode level={1} nodeId="app"><m.TreeNodeTrigger><m.TreeIcon /><m.TreeLabel>App.jsx</m.TreeLabel></m.TreeNodeTrigger></m.TreeNode></m.TreeNodeContent></m.TreeNode></m.TreeView></m.TreeProvider></div> }))),
  'bundui:avatar-avatar-group': makeLazy(() => import('../os-vendor/bundui/avatar-avatar-group.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:avatar-default': makeLazy(() => import('../os-vendor/bundui/avatar-default.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:avatar-sizes': makeLazy(() => import('../os-vendor/bundui/avatar-sizes.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:avatar-with-status-indicator': makeLazy(() => import('../os-vendor/bundui/avatar-with-status-indicator.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:banners-03': makeLazy(() => import('../os-vendor/bundui/banners-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:category-filters': makeLazy(() => import('../os-vendor/bundui/category-filters.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:category-previews-01': makeLazy(() => import('../os-vendor/bundui/category-previews-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:category-previews-02': makeLazy(() => import('../os-vendor/bundui/category-previews-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:data-table-01': makeLazy(() => import('../os-vendor/bundui/data-table-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:divider-01': makeLazy(() => import('../os-vendor/bundui/divider-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:divider-02': makeLazy(() => import('../os-vendor/bundui/divider-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:divider-03': makeLazy(() => import('../os-vendor/bundui/divider-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:form-layouts-02': makeLazy(() => import('../os-vendor/bundui/form-layouts-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:hero-sections-01': makeLazy(() => import('../os-vendor/bundui/hero-sections-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:hero-sections-04': makeLazy(() => import('../os-vendor/bundui/hero-sections-04.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:promo-sections-02': makeLazy(() => import('../os-vendor/bundui/promo-sections-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:radio-group': makeLazy(() => import('../os-vendor/bundui/radio-group.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:tables': makeLazy(() => import('../os-vendor/bundui/tables.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'diceui:angle-slider': makeLazy(() => import('../os-vendor/diceui/angle-slider.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.AngleSlider defaultValue={[135]} size={46}><m.AngleSliderTrack><m.AngleSliderRange /></m.AngleSliderTrack><m.AngleSliderThumb /><m.AngleSliderValue /></m.AngleSlider></div> }))),
  'diceui:avatar-group': makeLazy(() => import('../os-vendor/diceui/avatar-group.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.AvatarGroup size={32}>{["A","B","C","D","E"].map(x => <div key={x} className="size-8 rounded-full bg-sky-500/30 border border-sky-400/50 flex items-center justify-center text-xs font-bold text-white">{x}</div>)}</m.AvatarGroup></div> }))),
  'diceui:badge-overflow': makeLazy(() => import('../os-vendor/diceui/badge-overflow.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.BadgeOverflow items={["Motion", "React", "Shaders", "Charts", "Icons", "CSS"]} renderBadge={(item) => <span className="rounded-full bg-sky-500/20 border border-sky-400/40 px-2 py-0.5 text-[10px] font-semibold text-sky-200">{item}</span>} /></div> }))),
  'diceui:banner': makeLazy(() => import('../os-vendor/diceui/banner.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Banner className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2"><m.BannerContent><m.BannerTitle className="text-xs font-bold text-sky-200">Dice UI Live</m.BannerTitle><m.BannerDescription className="text-[10px] text-slate-300">Zero external redirects.</m.BannerDescription></m.BannerContent></m.Banner></div> }))),
  'diceui:circular-progress': makeLazy(() => import('../os-vendor/diceui/circular-progress.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.CircularProgress value={76} size={64}><m.CircularProgressIndicator><m.CircularProgressTrack /><m.CircularProgressRange /></m.CircularProgressIndicator><m.CircularProgressValueText className="text-xs font-bold text-sky-300" /></m.CircularProgress></div> }))),
  'diceui:color-swatch': makeLazy(() => import('../os-vendor/diceui/color-swatch.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="flex gap-2">{["#38bdf8","#818cf8","#34d399","#fb923c","#f472b6"].map(c => <m.ColorSwatch key={c} color={c} className="size-7 rounded-lg" />)}</div></div> }))),
  'diceui:compare-slider': makeLazy(() => import('../os-vendor/diceui/compare-slider.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.CompareSlider className="h-28 w-52 rounded-lg overflow-hidden border border-slate-700" defaultValue={50}><m.CompareSliderBefore><img src={sample3} alt="Before" className="h-full w-full object-cover" /></m.CompareSliderBefore><m.CompareSliderAfter><img src={sample4} alt="After" className="h-full w-full object-cover" /></m.CompareSliderAfter><m.CompareSliderHandle /></m.CompareSlider></div> }))),
  'diceui:editable': makeLazy(() => import('../os-vendor/diceui/editable.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Editable defaultValue="Click to edit me"><m.EditableArea><m.EditablePreview className="text-xs font-semibold text-sky-200 px-2 py-1 rounded border border-slate-700" /><m.EditableInput className="text-xs px-2 py-1 rounded border border-sky-400 bg-slate-900 text-white" /></m.EditableArea></m.Editable></div> }))),
  'diceui:fps': makeLazy(() => import('../os-vendor/diceui/fps.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Fps strategy="absolute" position="top-left" label="FPS" className="static rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-mono text-emerald-300" /></div> }))),
  'diceui:gauge': makeLazy(() => import('../os-vendor/diceui/gauge.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Gauge value={82} size={88}><m.GaugeIndicator><m.GaugeTrack /><m.GaugeRange /></m.GaugeIndicator><m.GaugeValueText className="text-sm font-bold text-sky-300" /><m.GaugeLabel className="text-[10px] text-slate-400">Score</m.GaugeLabel></m.Gauge></div> }))),
  'diceui:marquee': makeLazy(() => import('../os-vendor/diceui/marquee.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Marquee className="w-52"><m.MarqueeContent>{["Live","Fast","Open","Self-Hosted"].map(w => <m.MarqueeItem key={w}><span className="rounded-md bg-slate-800 border border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-sky-200">{w}</span></m.MarqueeItem>)}</m.MarqueeContent></m.Marquee></div> }))),
  'diceui:masonry': makeLazy(() => import('../os-vendor/diceui/masonry.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Masonry columnCount={3} gap={6} className="w-52">{[36,52,28,44,32,48].map((h,i) => <m.MasonryItem key={i}><div style={{ height: h }} className="flex items-center justify-center rounded-md bg-sky-500/20 border border-sky-400/30 text-[10px] font-mono text-sky-200">{h}px</div></m.MasonryItem>)}</m.Masonry></div> }))),
  'diceui:rating': makeLazy(() => import('../os-vendor/diceui/rating.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Rating defaultValue={4}>{[1,2,3,4,5].map(i => <m.RatingItem key={i} />)}</m.Rating></div> }))),
  'diceui:segmented-input': makeLazy(() => import('../os-vendor/diceui/segmented-input.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.SegmentedInput className="flex gap-1"><m.SegmentedInputItem placeholder="A" className="w-9 h-9 text-center text-xs" /><m.SegmentedInputItem placeholder="B" className="w-9 h-9 text-center text-xs" /><m.SegmentedInputItem placeholder="C" className="w-9 h-9 text-center text-xs" /></m.SegmentedInput></div> }))),
  'diceui:stat': makeLazy(() => import('../os-vendor/diceui/stat.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Stat className="w-48 rounded-lg border border-slate-700 bg-slate-900 p-3"><m.StatLabel className="text-[10px] text-slate-400">Live Components</m.StatLabel><m.StatValue className="text-xl font-bold text-sky-300">2,595</m.StatValue><m.StatTrend trend="up" className="text-[10px]">+19 Dice UI</m.StatTrend></m.Stat></div> }))),
  'diceui:status': makeLazy(() => import('../os-vendor/diceui/status.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="flex gap-2"><m.Status variant="success"><m.StatusIndicator /><m.StatusLabel>Online</m.StatusLabel></m.Status><m.Status variant="warning"><m.StatusIndicator /><m.StatusLabel>Sync</m.StatusLabel></m.Status></div></div> }))),
  'diceui:stepper': makeLazy(() => import('../os-vendor/diceui/stepper.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Stepper defaultValue="2" className="w-52"><m.StepperList>{["1","2","3"].map(v => <m.StepperItem key={v} value={v}><m.StepperTrigger><m.StepperIndicator /></m.StepperTrigger></m.StepperItem>)}</m.StepperList></m.Stepper></div> }))),
  'diceui:swap': makeLazy(() => import('../os-vendor/diceui/swap.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Swap className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950"><m.SwapOn>Active ✓</m.SwapOn><m.SwapOff>Click to Swap</m.SwapOff></m.Swap></div> }))),
  'diceui:timeline': makeLazy(() => import('../os-vendor/diceui/timeline.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Timeline className="w-48 text-xs">{["Mirror","Compile","Ship"].map((t,i) => <m.TimelineItem key={t} id={String(i)}><m.TimelineDot /><m.TimelineContent><m.TimelineHeader><m.TimelineTitle className="text-[11px]">{t}</m.TimelineTitle></m.TimelineHeader></m.TimelineContent></m.TimelineItem>)}</m.Timeline></div> }))),
  'diceui:action-bar': makeLazy(() => import('../os-vendor/diceui/action-bar.tsx').then(m => ({ default: function ActionBarPreview() { const [host, setHost] = useState(null); return <div ref={setHost} className="relative flex h-20 w-60 items-center justify-center overflow-hidden rounded-lg border border-slate-800/70 bg-slate-950/60 scale-90 origin-center">{host && <m.ActionBar open portalContainer={host} sideOffset={16} className="absolute rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 flex items-center gap-2"><m.ActionBarSelection className="text-[11px] text-sky-300">2 selected</m.ActionBarSelection><m.ActionBarGroup><m.ActionBarItem className="text-[11px]">Export</m.ActionBarItem></m.ActionBarGroup></m.ActionBar>}</div>; } }))),
  'diceui:color-picker': makeLazy(() => import('../os-vendor/diceui/color-picker.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ColorPicker defaultValue="#38bdf8" className="w-44"><m.ColorPickerArea className="h-20 w-full rounded-lg border border-slate-700" /><m.ColorPickerHueSlider className="mt-2" /></m.ColorPicker></div> }))),
  'diceui:cropper': makeLazy(() => import('../os-vendor/diceui/cropper.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Cropper image={sample3} className="h-28 w-44 rounded-lg overflow-hidden border border-slate-700"><m.CropperImage /><m.CropperArea /></m.Cropper></div> }))),
  'diceui:file-upload': makeLazy(() => import('../os-vendor/diceui/file-upload.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.FileUpload className="w-48"><m.FileUploadDropzone className="rounded-lg border border-dashed border-slate-600 p-3 text-center text-[11px] text-slate-300">Drop files here</m.FileUploadDropzone></m.FileUpload></div> }))),
  'diceui:hitbox': makeLazy(() => import('../os-vendor/diceui/hitbox.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Hitbox size="lg"><button type="button" className="rounded-lg bg-sky-500/20 border border-sky-400/40 px-3 py-1.5 text-xs font-semibold text-sky-200">Expanded Hit Area</button></m.Hitbox></div> }))),
  'diceui:key-value': makeLazy(() => import('../os-vendor/diceui/key-value.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.KeyValue defaultValue={[{ key: "LIVE", value: "2614" }]} className="w-48"><m.KeyValueList><m.KeyValueItem><m.KeyValueKeyInput className="text-[11px]" /><m.KeyValueValueInput className="text-[11px]" /></m.KeyValueItem></m.KeyValueList></m.KeyValue></div> }))),
  'diceui:pending': makeLazy(() => import('../os-vendor/diceui/pending.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Pending isPending><button type="button" className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-bold text-slate-950">Saving…</button></m.Pending></div> }))),
  'diceui:phone-input': makeLazy(() => import('../os-vendor/diceui/phone-input.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.PhoneInput defaultValue="+14155552671" className="w-48"><m.PhoneInputCountrySelect className="text-xs" /><m.PhoneInputField className="text-xs" /></m.PhoneInput></div> }))),
  'diceui:responsive-dialog': makeLazy(() => import('../os-vendor/diceui/responsive-dialog.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ResponsiveDialog><m.ResponsiveDialogTrigger className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950">Open Dialog</m.ResponsiveDialogTrigger><m.ResponsiveDialogContent><m.ResponsiveDialogHeader><m.ResponsiveDialogTitle>Responsive Dialog</m.ResponsiveDialogTitle><m.ResponsiveDialogDescription>Adapts on mobile & desktop.</m.ResponsiveDialogDescription></m.ResponsiveDialogHeader></m.ResponsiveDialogContent></m.ResponsiveDialog></div> }))),
  'diceui:scroll-spy': makeLazy(() => import('../os-vendor/diceui/scroll-spy.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ScrollSpy defaultValue="s1" className="w-48"><m.ScrollSpyNav className="flex gap-2 text-[11px]"><m.ScrollSpyLink value="s1">Overview</m.ScrollSpyLink><m.ScrollSpyLink value="s2">Code</m.ScrollSpyLink></m.ScrollSpyNav><m.ScrollSpyViewport className="mt-1 h-16 overflow-auto rounded border border-slate-700 p-2 text-[10px]"><m.ScrollSpySection value="s1">Overview section</m.ScrollSpySection><m.ScrollSpySection value="s2">Code section</m.ScrollSpySection></m.ScrollSpyViewport></m.ScrollSpy></div> }))),
  'diceui:scroller': makeLazy(() => import('../os-vendor/diceui/scroller.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Scroller className="h-24 w-48 rounded-lg border border-slate-700 p-2 text-[11px] text-slate-300">{Array.from({ length: 8 }, (_, i) => <div key={i} className="py-1 border-b border-slate-800">Scroll row #{i + 1}</div>)}</m.Scroller></div> }))),
  'diceui:speed-dial': makeLazy(() => import('../os-vendor/diceui/speed-dial.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.SpeedDial><m.SpeedDialTrigger className="rounded-full bg-sky-500 size-10 text-slate-950 font-bold">+</m.SpeedDialTrigger><m.SpeedDialContent><m.SpeedDialItem><m.SpeedDialAction>Copy</m.SpeedDialAction></m.SpeedDialItem></m.SpeedDialContent></m.SpeedDial></div> }))),
  'diceui:stack': makeLazy(() => import('../os-vendor/diceui/stack.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Stack className="w-44 h-24">{["Layer 1","Layer 2","Layer 3"].map((t,i) => <m.StackItem key={i} className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-[11px] text-sky-200">{t}</m.StackItem>)}</m.Stack></div> }))),
  'diceui:time-picker': makeLazy(() => import('../os-vendor/diceui/time-picker.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.TimePicker className="w-48"><m.TimePickerInputGroup><m.TimePickerInput className="text-xs" /><m.TimePickerTrigger /></m.TimePickerInputGroup></m.TimePicker></div> }))),
  'bundui:pricing-sections-01': makeLazy(() => import('../os-vendor/bundui/pricing-sections-01.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:pricing-sections-02': makeLazy(() => import('../os-vendor/bundui/pricing-sections-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:testimonials-02': makeLazy(() => import('../os-vendor/bundui/testimonials-02.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'bundui:testimonials-03': makeLazy(() => import('../os-vendor/bundui/testimonials-03.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center"><m.default /></div> }))),
  'smoothui:ascii-render': makeLazy(() => import('../os-vendor/smoothui/ascii-render.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default source={{ src: sample3, type: "image" }} alt="ASCII render" className="h-full w-full" /></div></div> }))),
  'smoothui:current-card': makeLazy(() => import('../os-vendor/smoothui/current-card.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default first={{ src: sample3, alt: "First" }} second={{ src: sample4, alt: "Second" }} /></div> }))),
  'smoothui:dither-image': makeLazy(() => import('../os-vendor/smoothui/dither-image.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample5} alt="Dither image" className="h-full w-full" /></div></div> }))),
  'smoothui:glyph-bloom': makeLazy(() => import('../os-vendor/smoothui/glyph-bloom.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default src={sample4} alt="Glyph bloom" printed className="h-full w-full" /></div></div> }))),
  'smoothui:refracted-compare': makeLazy(() => import('../os-vendor/smoothui/refracted-compare.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default first={sample3} second={sample4} description="Compare pair" className="h-full w-full" /></div></div> }))),
  'smoothui:refraction-controls': makeLazy(() => import('../os-vendor/smoothui/refraction-controls.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="relative h-32 w-56 overflow-hidden rounded-xl"><m.default background={sample6} className="h-full w-full" /></div></div> }))),
  'diceui:direction-provider': makeLazy(() => import('../os-vendor/diceui/direction-provider.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.DirectionProvider dir="rtl"><div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-sky-300">RTL Direction Context ✓</div></m.DirectionProvider></div> }))),
  'diceui:client-only': makeLazy(() => import('../os-vendor/diceui/client-only.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ClientOnly><span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">Mounted Client-Only ✓</span></m.ClientOnly></div> }))),
  'diceui:presence': makeLazy(() => import('../os-vendor/diceui/presence.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.Presence present><div className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300">Presence Active ✓</div></m.Presence></div> }))),
  'diceui:portal': makeLazy(() => import('../os-vendor/diceui/portal.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="rounded-lg border border-indigo-500/40 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300">Portal Ready ✓</div></div> }))),
  'diceui:skip-nav': makeLazy(() => import('../os-vendor/diceui/skip-nav.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><div className="flex flex-col items-center gap-1"><m.SkipNav className="static opacity-100 rounded bg-sky-500 px-3 py-1 text-xs font-bold text-slate-950">Skip to main content</m.SkipNav><span className="text-[10px] text-slate-400">Accessible focus link</span></div></div> }))),
  'coss:p-avatar-2': makeLazy(() => import('../os-vendor/coss/p-avatar-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-button-18': makeLazy(() => import('../os-vendor/coss/p-button-18.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-checkbox-1': makeLazy(() => import('../os-vendor/coss/p-checkbox-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-1': makeLazy(() => import('../os-vendor/coss/p-radio-group-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-10': makeLazy(() => import('../os-vendor/coss/p-radio-group-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-2': makeLazy(() => import('../os-vendor/coss/p-radio-group-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-3': makeLazy(() => import('../os-vendor/coss/p-radio-group-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-4': makeLazy(() => import('../os-vendor/coss/p-radio-group-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-1': makeLazy(() => import('../os-vendor/coss/p-slider-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-17': makeLazy(() => import('../os-vendor/coss/p-slider-17.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-3': makeLazy(() => import('../os-vendor/coss/p-slider-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-8': makeLazy(() => import('../os-vendor/coss/p-slider-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-spinner-1': makeLazy(() => import('../os-vendor/coss/p-spinner-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-switch-1': makeLazy(() => import('../os-vendor/coss/p-switch-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-switch-2': makeLazy(() => import('../os-vendor/coss/p-switch-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-switch-6': makeLazy(() => import('../os-vendor/coss/p-switch-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-table-1': makeLazy(() => import('../os-vendor/coss/p-table-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-table-5': makeLazy(() => import('../os-vendor/coss/p-table-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-table-7': makeLazy(() => import('../os-vendor/coss/p-table-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-1': makeLazy(() => import('../os-vendor/coss/p-toggle-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-2': makeLazy(() => import('../os-vendor/coss/p-toggle-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-3': makeLazy(() => import('../os-vendor/coss/p-toggle-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-4': makeLazy(() => import('../os-vendor/coss/p-toggle-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-5': makeLazy(() => import('../os-vendor/coss/p-toggle-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-6': makeLazy(() => import('../os-vendor/coss/p-toggle-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'cult-ui:texture-button': makeLazy(() => import('../os-vendor/cult-ui/texture-button.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.TextureButton>Texture Button</m.TextureButton></div> }))),
  'spectrumui:alertdemo': makeLazy(() => import('../os-vendor/spectrumui/alertdemo.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'spectrumui:alertfour': makeLazy(() => import('../os-vendor/spectrumui/alertfour.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'spectrumui:demoevent': makeLazy(() => import('../os-vendor/spectrumui/demoevent.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'spectrumui:skeleton-demo': makeLazy(() => import('../os-vendor/spectrumui/skeleton-demo.tsx').then(m => ({ default: () => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-1': makeLazy(() => import('../os-vendor/coss/p-autocomplete-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-10': makeLazy(() => import('../os-vendor/coss/p-autocomplete-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-11': makeLazy(() => import('../os-vendor/coss/p-autocomplete-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-12': makeLazy(() => import('../os-vendor/coss/p-autocomplete-12.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-13': makeLazy(() => import('../os-vendor/coss/p-autocomplete-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-14': makeLazy(() => import('../os-vendor/coss/p-autocomplete-14.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-15': makeLazy(() => import('../os-vendor/coss/p-autocomplete-15.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-2': makeLazy(() => import('../os-vendor/coss/p-autocomplete-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-3': makeLazy(() => import('../os-vendor/coss/p-autocomplete-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-4': makeLazy(() => import('../os-vendor/coss/p-autocomplete-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-5': makeLazy(() => import('../os-vendor/coss/p-autocomplete-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-6': makeLazy(() => import('../os-vendor/coss/p-autocomplete-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-7': makeLazy(() => import('../os-vendor/coss/p-autocomplete-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-8': makeLazy(() => import('../os-vendor/coss/p-autocomplete-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-autocomplete-9': makeLazy(() => import('../os-vendor/coss/p-autocomplete-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-button-40': makeLazy(() => import('../os-vendor/coss/p-button-40.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-1': makeLazy(() => import('../os-vendor/coss/p-calendar-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-11': makeLazy(() => import('../os-vendor/coss/p-calendar-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-15': makeLazy(() => import('../os-vendor/coss/p-calendar-15.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-16': makeLazy(() => import('../os-vendor/coss/p-calendar-16.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-17': makeLazy(() => import('../os-vendor/coss/p-calendar-17.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-18': makeLazy(() => import('../os-vendor/coss/p-calendar-18.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-19': makeLazy(() => import('../os-vendor/coss/p-calendar-19.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-2': makeLazy(() => import('../os-vendor/coss/p-calendar-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-20': makeLazy(() => import('../os-vendor/coss/p-calendar-20.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-25': makeLazy(() => import('../os-vendor/coss/p-calendar-25.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-4': makeLazy(() => import('../os-vendor/coss/p-calendar-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-7': makeLazy(() => import('../os-vendor/coss/p-calendar-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-8': makeLazy(() => import('../os-vendor/coss/p-calendar-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-9': makeLazy(() => import('../os-vendor/coss/p-calendar-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-1': makeLazy(() => import('../os-vendor/coss/p-date-picker-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-4': makeLazy(() => import('../os-vendor/coss/p-date-picker-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-5': makeLazy(() => import('../os-vendor/coss/p-date-picker-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-6': makeLazy(() => import('../os-vendor/coss/p-date-picker-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-7': makeLazy(() => import('../os-vendor/coss/p-date-picker-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-8': makeLazy(() => import('../os-vendor/coss/p-date-picker-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-field-17': makeLazy(() => import('../os-vendor/coss/p-field-17.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-field-7': makeLazy(() => import('../os-vendor/coss/p-field-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-group-14': makeLazy(() => import('../os-vendor/coss/p-group-14.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-group-22': makeLazy(() => import('../os-vendor/coss/p-group-22.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-input-group-6': makeLazy(() => import('../os-vendor/coss/p-input-group-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-1': makeLazy(() => import('../os-vendor/coss/p-number-field-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-11': makeLazy(() => import('../os-vendor/coss/p-number-field-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-2': makeLazy(() => import('../os-vendor/coss/p-number-field-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-3': makeLazy(() => import('../os-vendor/coss/p-number-field-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-4': makeLazy(() => import('../os-vendor/coss/p-number-field-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-5': makeLazy(() => import('../os-vendor/coss/p-number-field-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-6': makeLazy(() => import('../os-vendor/coss/p-number-field-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-7': makeLazy(() => import('../os-vendor/coss/p-number-field-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-8': makeLazy(() => import('../os-vendor/coss/p-number-field-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-number-field-9': makeLazy(() => import('../os-vendor/coss/p-number-field-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-12': makeLazy(() => import('../os-vendor/coss/p-slider-12.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-13': makeLazy(() => import('../os-vendor/coss/p-slider-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-19': makeLazy(() => import('../os-vendor/coss/p-slider-19.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-22': makeLazy(() => import('../os-vendor/coss/p-slider-22.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-1': makeLazy(() => import('../os-vendor/coss/p-toast-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-10': makeLazy(() => import('../os-vendor/coss/p-toast-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-11': makeLazy(() => import('../os-vendor/coss/p-toast-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-12': makeLazy(() => import('../os-vendor/coss/p-toast-12.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-13': makeLazy(() => import('../os-vendor/coss/p-toast-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-2': makeLazy(() => import('../os-vendor/coss/p-toast-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-3': makeLazy(() => import('../os-vendor/coss/p-toast-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-4': makeLazy(() => import('../os-vendor/coss/p-toast-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-5': makeLazy(() => import('../os-vendor/coss/p-toast-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-6': makeLazy(() => import('../os-vendor/coss/p-toast-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-8': makeLazy(() => import('../os-vendor/coss/p-toast-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toast-9': makeLazy(() => import('../os-vendor/coss/p-toast-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-toggle-8': makeLazy(() => import('../os-vendor/coss/p-toggle-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-1': makeLazy(() => import('../os-vendor/coss/p-composer-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-10': makeLazy(() => import('../os-vendor/coss/p-composer-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-11': makeLazy(() => import('../os-vendor/coss/p-composer-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-2': makeLazy(() => import('../os-vendor/coss/p-composer-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-3': makeLazy(() => import('../os-vendor/coss/p-composer-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-4': makeLazy(() => import('../os-vendor/coss/p-composer-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-5': makeLazy(() => import('../os-vendor/coss/p-composer-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-6': makeLazy(() => import('../os-vendor/coss/p-composer-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-7': makeLazy(() => import('../os-vendor/coss/p-composer-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-8': makeLazy(() => import('../os-vendor/coss/p-composer-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-composer-9': makeLazy(() => import('../os-vendor/coss/p-composer-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:active-bar-dashboard': makeLazy(() => import('../os-vendor/paceui/active-bar-dashboard.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:area-interactive': makeLazy(() => import('../os-vendor/paceui/area-interactive.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:bar-chart-interactive': makeLazy(() => import('../os-vendor/paceui/bar-chart-interactive.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:features-1': makeLazy(() => import('../os-vendor/paceui/features-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:line-chart-interactive': makeLazy(() => import('../os-vendor/paceui/line-chart-interactive.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:analytics-1': makeLazy(() => import('../os-vendor/paceui/analytics-1.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:api-traffic': makeLazy(() => import('../os-vendor/paceui/api-traffic.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:channel-sales': makeLazy(() => import('../os-vendor/paceui/channel-sales.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:income-chart': makeLazy(() => import('../os-vendor/paceui/income-chart.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:patient-summary-chart': makeLazy(() => import('../os-vendor/paceui/patient-summary-chart.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'paceui:stat-4': makeLazy(() => import('../os-vendor/paceui/stat-4.tsx').then(m => ({ default: () => <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-1': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-2': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-3': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-4': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-5': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-6': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-breadcrumb-7': makeLazy(() => import('../os-vendor/coss/p-breadcrumb-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-button-31': makeLazy(() => import('../os-vendor/coss/p-button-31.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-button-35': makeLazy(() => import('../os-vendor/coss/p-button-35.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-button-36': makeLazy(() => import('../os-vendor/coss/p-button-36.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-card-10': makeLazy(() => import('../os-vendor/coss/p-card-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-card-8': makeLazy(() => import('../os-vendor/coss/p-card-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-card-9': makeLazy(() => import('../os-vendor/coss/p-card-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-checkbox-group-1': makeLazy(() => import('../os-vendor/coss/p-checkbox-group-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-checkbox-group-2': makeLazy(() => import('../os-vendor/coss/p-checkbox-group-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-checkbox-group-3': makeLazy(() => import('../os-vendor/coss/p-checkbox-group-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-checkbox-group-4': makeLazy(() => import('../os-vendor/coss/p-checkbox-group-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-checkbox-group-5': makeLazy(() => import('../os-vendor/coss/p-checkbox-group-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-command-1': makeLazy(() => import('../os-vendor/coss/p-command-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-1': makeLazy(() => import('../os-vendor/coss/p-context-menu-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-2': makeLazy(() => import('../os-vendor/coss/p-context-menu-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-3': makeLazy(() => import('../os-vendor/coss/p-context-menu-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-4': makeLazy(() => import('../os-vendor/coss/p-context-menu-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-5': makeLazy(() => import('../os-vendor/coss/p-context-menu-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-6': makeLazy(() => import('../os-vendor/coss/p-context-menu-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-7': makeLazy(() => import('../os-vendor/coss/p-context-menu-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-context-menu-8': makeLazy(() => import('../os-vendor/coss/p-context-menu-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-drawer-15': makeLazy(() => import('../os-vendor/coss/p-drawer-15.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-field-13': makeLazy(() => import('../os-vendor/coss/p-field-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-field-14': makeLazy(() => import('../os-vendor/coss/p-field-14.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-fieldset-1': makeLazy(() => import('../os-vendor/coss/p-fieldset-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-frame-1': makeLazy(() => import('../os-vendor/coss/p-frame-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-frame-3': makeLazy(() => import('../os-vendor/coss/p-frame-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-frame-4': makeLazy(() => import('../os-vendor/coss/p-frame-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-input-11': makeLazy(() => import('../os-vendor/coss/p-input-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-input-group-11': makeLazy(() => import('../os-vendor/coss/p-input-group-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-input-group-27': makeLazy(() => import('../os-vendor/coss/p-input-group-27.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-kbd-1': makeLazy(() => import('../os-vendor/coss/p-kbd-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-navigation-1': makeLazy(() => import('../os-vendor/coss/p-navigation-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-navigation-2': makeLazy(() => import('../os-vendor/coss/p-navigation-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-navigation-3': makeLazy(() => import('../os-vendor/coss/p-navigation-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-1': makeLazy(() => import('../os-vendor/coss/p-otp-field-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-10': makeLazy(() => import('../os-vendor/coss/p-otp-field-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-2': makeLazy(() => import('../os-vendor/coss/p-otp-field-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-3': makeLazy(() => import('../os-vendor/coss/p-otp-field-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-4': makeLazy(() => import('../os-vendor/coss/p-otp-field-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-6': makeLazy(() => import('../os-vendor/coss/p-otp-field-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-7': makeLazy(() => import('../os-vendor/coss/p-otp-field-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-8': makeLazy(() => import('../os-vendor/coss/p-otp-field-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-otp-field-9': makeLazy(() => import('../os-vendor/coss/p-otp-field-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-pagination-1': makeLazy(() => import('../os-vendor/coss/p-pagination-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-pagination-2': makeLazy(() => import('../os-vendor/coss/p-pagination-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-pagination-3': makeLazy(() => import('../os-vendor/coss/p-pagination-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-popover-4': makeLazy(() => import('../os-vendor/coss/p-popover-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-5': makeLazy(() => import('../os-vendor/coss/p-radio-group-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-6': makeLazy(() => import('../os-vendor/coss/p-radio-group-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-7': makeLazy(() => import('../os-vendor/coss/p-radio-group-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-8': makeLazy(() => import('../os-vendor/coss/p-radio-group-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-radio-group-9': makeLazy(() => import('../os-vendor/coss/p-radio-group-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-15': makeLazy(() => import('../os-vendor/coss/p-slider-15.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-21': makeLazy(() => import('../os-vendor/coss/p-slider-21.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-slider-23': makeLazy(() => import('../os-vendor/coss/p-slider-23.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-switch-7': makeLazy(() => import('../os-vendor/coss/p-switch-7.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-switch-8': makeLazy(() => import('../os-vendor/coss/p-switch-8.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-switch-9': makeLazy(() => import('../os-vendor/coss/p-switch-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-table-2': makeLazy(() => import('../os-vendor/coss/p-table-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-alert-dialog-1': makeLazy(() => import('../os-vendor/coss/p-alert-dialog-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-alert-dialog-2': makeLazy(() => import('../os-vendor/coss/p-alert-dialog-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-10': makeLazy(() => import('../os-vendor/coss/p-calendar-10.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-12': makeLazy(() => import('../os-vendor/coss/p-calendar-12.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-13': makeLazy(() => import('../os-vendor/coss/p-calendar-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-14': makeLazy(() => import('../os-vendor/coss/p-calendar-14.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-21': makeLazy(() => import('../os-vendor/coss/p-calendar-21.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-22': makeLazy(() => import('../os-vendor/coss/p-calendar-22.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-23': makeLazy(() => import('../os-vendor/coss/p-calendar-23.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-24': makeLazy(() => import('../os-vendor/coss/p-calendar-24.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-3': makeLazy(() => import('../os-vendor/coss/p-calendar-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-5': makeLazy(() => import('../os-vendor/coss/p-calendar-5.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-calendar-6': makeLazy(() => import('../os-vendor/coss/p-calendar-6.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-card-11': makeLazy(() => import('../os-vendor/coss/p-card-11.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-collapsible-1': makeLazy(() => import('../os-vendor/coss/p-collapsible-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-command-2': makeLazy(() => import('../os-vendor/coss/p-command-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-2': makeLazy(() => import('../os-vendor/coss/p-date-picker-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-3': makeLazy(() => import('../os-vendor/coss/p-date-picker-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-date-picker-9': makeLazy(() => import('../os-vendor/coss/p-date-picker-9.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-dialog-4': makeLazy(() => import('../os-vendor/coss/p-dialog-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-drawer-12': makeLazy(() => import('../os-vendor/coss/p-drawer-12.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-drawer-13': makeLazy(() => import('../os-vendor/coss/p-drawer-13.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-empty-1': makeLazy(() => import('../os-vendor/coss/p-empty-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-frame-2': makeLazy(() => import('../os-vendor/coss/p-frame-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-meter-1': makeLazy(() => import('../os-vendor/coss/p-meter-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-meter-2': makeLazy(() => import('../os-vendor/coss/p-meter-2.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-meter-3': makeLazy(() => import('../os-vendor/coss/p-meter-3.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-meter-4': makeLazy(() => import('../os-vendor/coss/p-meter-4.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'coss:p-preview-card-1': makeLazy(() => import('../os-vendor/coss/p-preview-card-1.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'spectrumui:accordion-demo': makeLazy(() => import('../os-vendor/spectrumui/accordion-demo.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'spectrumui:loading-button-usage': makeLazy(() => import('../os-vendor/spectrumui/loading-button-usage.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.default /></div> }))),
  'cult-ui:halo-field': makeLazy(() => import('../os-vendor/cult-ui/halo-field.tsx').then(m => ({ default: () => <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center"><m.HaloField><m.HaloFieldContent><m.HaloFieldTitle>Halo Field</m.HaloFieldTitle><m.HaloFieldDescription>Interactive container field.</m.HaloFieldDescription></m.HaloFieldContent></m.HaloField></div> }))),
  'cult-ui:cutout-card': makeLazy(() => import('../os-vendor/cult-ui/cutout-card.tsx').then(m => ({ default: () => <div className="w-56 h-32 overflow-hidden scale-90 origin-center"><m.CutoutCard className="w-56 h-32"><m.CutoutCardMedia className="h-32 w-full"><m.CutoutCardImage src={sample3} alt="Cutout" className="h-32 w-full object-cover" /></m.CutoutCardMedia></m.CutoutCard></div> }))),
  'smoothui:area-chart': makeLazy(() => import('../components/smoothui/area-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.AreaChart data={SUI_DATA} xDataKey="label" height={120} className="w-full"><m.Area dataKey="v" /></m.AreaChart></div> }))),
  'smoothui:bar-chart': makeLazy(() => Promise.all([import('../components/smoothui/bar-chart/index.tsx'), import('../components/smoothui/bar-chart/bar.tsx')]).then(([m, b]) => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.BarChart data={SUI_DATA} height={120} className="w-full"><b.Bar dataKey="v" /></m.BarChart></div> }))),
  'smoothui:line-chart': makeLazy(() => import('../components/smoothui/line-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.LineChart data={SUI_DATA} xDataKey="label" height={120} className="w-full"><m.Line dataKey="v" /></m.LineChart></div> }))),
  'smoothui:scatter-chart': makeLazy(() => import('../components/smoothui/scatter-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ScatterChart data={SUI_DATA} xDataKey="label" height={120} className="w-full"><m.Scatter dataKey="v" /></m.ScatterChart></div> }))),
  'smoothui:sparkline': makeLazy(() => import('../components/smoothui/sparkline/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.LineSparkline data={[24,42,35,64,58,82,76,94]} height={64} className="w-full" /></div> }))),
  'smoothui:candlestick-chart': makeLazy(() => import('../components/smoothui/candlestick-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.CandlestickChart data={SUI_DATA} xDataKey="label" height={120} className="w-full"><m.Candlestick openKey="o" highKey="h" lowKey="l" closeKey="c" /></m.CandlestickChart></div> }))),
  'smoothui:box-plot-chart': makeLazy(() => import('../components/smoothui/box-plot-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.BoxPlotChart data={SUI_DATA} height={120} className="w-full" /></div> }))),
  'smoothui:waterfall-chart': makeLazy(() => import('../components/smoothui/waterfall-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.WaterfallChart data={[{ label: "Start", value: 40 }, { label: "Rev", value: 30 }, { label: "Cost", value: -15 }, { label: "Net", value: 55 }]} height={120} className="w-full" /></div> }))),
  'smoothui:composed-chart': makeLazy(() => Promise.all([import('../components/smoothui/composed-chart/index.tsx'), import('../components/smoothui/line-chart/index.tsx'), import('../components/smoothui/area-chart/index.tsx')]).then(([m, l, a]) => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.ComposedChart data={SUI_DATA} xDataKey="label" height={120} className="w-full"><a.Area dataKey="v" /><l.Line dataKey="c" /></m.ComposedChart></div> }))),
  'smoothui:particle-line': makeLazy(() => Promise.all([import('../components/smoothui/line-chart/index.tsx'), import('../components/smoothui/particle-line/index.tsx')]).then(([l, p]) => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><l.LineChart data={SUI_DATA} xDataKey="label" height={120} className="w-full"><p.ParticleLine dataKey="v" /></l.LineChart></div> }))),
  'smoothui:profit-loss-line': makeLazy(() => Promise.all([import('../components/smoothui/line-chart/index.tsx'), import('../components/smoothui/profit-loss-line/index.tsx')]).then(([l, p]) => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><l.LineChart data={[{ label: "Q1", v: -12 }, { label: "Q2", v: 18 }, { label: "Q3", v: -5 }, { label: "Q4", v: 34 }]} xDataKey="label" height={120} className="w-full"><p.ProfitLossLine dataKey="v" /></l.LineChart></div> }))),
  'smoothui:live-line-chart': makeLazy(() => import('../components/smoothui/live-line-chart/index.tsx').then(m => ({ default: () => <div className="w-60 h-36 overflow-hidden scale-90 origin-center flex items-center justify-center"><m.LiveLineChart data={SUI_DATA.map((d, i) => ({ x: i, y: d.v }))} height={120} className="w-full" /></div> }))),
};

const ANIMATE_ICON_MODULES = import.meta.glob('../os-vendor/animate-ui-icons/*.tsx');
for (const [filePath, loader] of Object.entries(ANIMATE_ICON_MODULES)) {
  const iconName = filePath.split('/').pop().replace(/\.tsx$/, '');
  OS_LIVE_DEMOS[`animate-ui:${iconName}`] = makeLazy(() =>
    loader().then((m) => {
      const Comp = Object.entries(m).find(([k, v]) => typeof v === 'function' && k !== 'default')?.[1] || m.default;
      const label = iconName.replace(/^icons-(?:lucide|hugeicons)-/, '');
      return {
        default: () => (
          <div className="flex flex-col items-center justify-center gap-2 text-sky-300">
            {Comp ? <Comp size={44} /> : null}
            <span className="text-[11px] font-medium text-slate-400">{label}</span>
          </div>
        ),
      };
    })
  );
}

const PACEUI_CHART_MODULES = import.meta.glob('../os-vendor/paceui-charts/*.tsx');
for (const [filePath, loader] of Object.entries(PACEUI_CHART_MODULES)) {
  const chartName = filePath.split('/').pop().replace(/\.tsx$/, '');
  OS_LIVE_DEMOS[`paceui:${chartName}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => (
        <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center flex items-center justify-center">
          <m.default />
        </div>
      ),
    }))
  );
}

// --- Batch 57: 27 pure zero-dep tailark brand SVG logos + core-response-stream + coss:p-autocomplete-16 + spectrumui:sidebar-navbar ---
const TAILARK_LOGO_MODULES = import.meta.glob('../os-vendor/tailark-logos/*.tsx');
for (const [filePath, loader] of Object.entries(TAILARK_LOGO_MODULES)) {
  const logoName = filePath.split('/').pop().replace(/\.tsx$/, '');
  const label = logoName.replace(/^core-/, '').replace(/-/g, ' ');
  OS_LIVE_DEMOS[`tailark:${logoName}`] = makeLazy(() =>
    loader().then((m) => {
      const entries = Object.entries(m).filter(([, v]) => typeof v === 'function');
      const Pick =
        m.default ||
        entries.find(([k]) => /Dark$/i.test(k))?.[1] ||
        entries[0]?.[1];
      return {
        default: () => (
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-700/60 bg-slate-900/70 px-5 py-4 text-slate-100">
            {Pick ? <Pick className="h-9 w-auto max-w-[140px]" /> : null}
            <span className="text-[11px] font-medium capitalize text-slate-400">{label}</span>
          </div>
        ),
      };
    })
  );
}

OS_LIVE_DEMOS['tailark:core-response-stream'] = makeLazy(() =>
  import('../os-vendor/tailark/response-stream.tsx').then((m) => ({
    default: () => (
      <div className="w-60 rounded-lg border border-slate-700 bg-slate-900 p-3 text-xs leading-relaxed text-sky-200">
        <m.ResponseStream
          textStream="Streaming live self-hosted UI responses right inside your browser with zero external APIs."
          mode="typewriter"
          speed={28}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['coss:p-autocomplete-16'] = makeLazy(() =>
  import('../os-vendor/coss/p-autocomplete-16.tsx').then((m) => ({
    default: () => (
      <div className="w-60 max-h-44 overflow-hidden scale-90 origin-center flex items-center justify-center">
        <m.default />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:sidebar-navbar'] = makeLazy(() =>
  import('../os-vendor/spectrumui/sidenav.tsx').then((m) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.72] origin-center rounded-lg border border-slate-700 bg-slate-950">
        <m.default />
      </div>
    ),
  }))
);

// --- Batch 58 + Batch 59 (+67: 17 smoothui widgets + 23 spectrumui empty states + 17 spectrumui footers + 10 spectrumui AI widgets) ---
const BATCH58_SMOOTHUI_GLOB = import.meta.glob('../os-vendor/smoothui/*.tsx');
const BATCH58_SMOOTHUI = {
  'alloy-surface': (C) => <C className="rounded-xl px-4 py-3 text-xs font-semibold text-slate-900">Alloy Surface</C>,
  'ascii-wake': (C) => <C className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-xs text-sky-300">ASCII Wake FX</C>,
  'contact-proof': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.72] origin-center"><C articleTitle="Motion Sheet" samples={[sample3, sample4, sample5]} /></div>,
  'content-skeleton': (C) => <div className="w-56"><C loading><div className="p-2 text-xs">Loaded content</div></C></div>,
  'dimension-frame': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.75] origin-center flex items-center justify-center"><C initialWidth={180} initialHeight={100} /></div>,
  'drift-pool': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C count={18} className="h-full w-full" /></div>,
  'filament-timer': (C) => <div className="scale-90 origin-center"><C running /></div>,
  'helpful-pulse': (C) => <div className="scale-90 origin-center"><C /></div>,
  'ink-studio': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.78] origin-center"><C /></div>,
  'marker-swipe': (C) => <C active preview={sample3} alt="Marker">Hover Marker</C>,
  'orb': (C) => <div className="flex items-center justify-center"><C size={112} /></div>,
  'pearl-press': (C) => <C>Pearl Press</C>,
  'ratio-frame': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.75] origin-center flex items-center justify-center"><C initial={{ width: 800, height: 600 }} /></div>,
  'reaction-picker': (C) => <div className="scale-90 origin-center"><C /></div>,
  'ripple-mesh': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C className="h-full w-full" /></div>,
  'stretch-stepper': (C) => <div className="scale-90 origin-center"><C defaultValue={4} /></div>,
  'width-switch': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.72] origin-center"><C><div className="rounded-lg bg-slate-800 p-3 text-xs text-sky-200">Responsive Preview</div></C></div>,
};
for (const [name, renderFn] of Object.entries(BATCH58_SMOOTHUI)) {
  const loader = BATCH58_SMOOTHUI_GLOB[`../os-vendor/smoothui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

const BATCH58_SPEC_GLOB = import.meta.glob('../os-vendor/spectrumui/*.tsx');
const BATCH58_SPEC_EMPTY = [
  'access-empty', 'activity-empty', 'api-key-empty', 'board-empty', 'cart-empty',
  'chart-empty', 'error-empty', 'filter-empty', 'inbox-empty', 'integration-empty',
  'locked-empty', 'maintenance-empty', 'not-found-empty', 'notification-empty',
  'offline-empty', 'project-empty', 'quota-empty', 'saved-empty', 'schedule-empty',
  'search-empty', 'table-empty', 'trash-empty', 'upload-empty'
];
for (const name of BATCH58_SPEC_EMPTY) {
  const loader = BATCH58_SPEC_GLOB[`../os-vendor/spectrumui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const Comp = m.default || Object.values(m).find((v) => typeof v === 'function');
      return {
        default: () => (
          <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center flex items-center justify-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
            {Comp ? <Comp /> : null}
          </div>
        ),
      };
    })
  );
}

const BATCH59_SPEC_FOOTERS = [
  'ask-docs-footer', 'careers-footer', 'link-search-footer', 'mega-sitemap-footer',
  'minimal-footer', 'neural-grid-footer', 'policy-footer',
  'region-picker-footer', 'release-feed-footer', 'sales-cta-footer',
  'service-status-footer', 'social-proof-footer', 'token-stream-footer',
  'trust-center-footer', 'waitlist-footer', 'wordmark-spotlight-footer'
];
for (const name of BATCH59_SPEC_FOOTERS) {
  const loader = BATCH58_SPEC_GLOB[`../os-vendor/spectrumui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const Comp = m.default || Object.values(m).find((v) => typeof v === 'function' && /Footer$/.test(v.name || ''));
      return {
        default: () => (
          <div className="w-64 max-h-44 overflow-hidden scale-[0.52] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-2">
            {Comp ? <Comp /> : null}
          </div>
        ),
      };
    })
  );
}

OS_LIVE_DEMOS['spectrumui:agent-steps'] = makeLazy(() =>
  import('../os-vendor/spectrumui/agent-steps.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.76] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.AgentSteps
          steps={[
            { id: '1', name: 'scan_registry', status: 'success', input: {}, output: '3,605 items', startedAt: 1000, completedAt: 1400 },
            { id: '2', name: 'compile_tsx', status: 'running', input: {}, startedAt: 1400 },
          ]}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:chat-empty-state'] = makeLazy(() =>
  import('../os-vendor/spectrumui/chat-empty-state.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.72] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.ChatEmptyState
          variant="Centered"
          prompts={[
            { id: 'p1', label: 'Build a shader hero', prompt: 'Create a WebGL aurora background' },
            { id: 'p2', label: 'Compare chart kits', prompt: 'Show D3 sparklines' },
          ]}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:citation-sources'] = makeLazy(() =>
  import('../os-vendor/spectrumui/citation-sources.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.CitationSources
          text="All live components run locally [1] with zero external demo redirects [2]."
          citations={[
            { id: 'c1', index: 1, title: 'Local Bundle', url: 'https://example.com/bundle', snippet: 'Self-hosted Vite build.' },
            { id: 'c2', index: 2, title: 'Clean Assets', url: 'https://example.com/assets', snippet: 'No CDN hotlinks.' },
          ]}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:message-actions'] = makeLazy(() =>
  import('../os-vendor/spectrumui/message-actions.tsx').then((m) => ({
    default: () => (
      <div className="w-60 rounded-xl border border-slate-700/60 bg-slate-950 p-3 flex items-center justify-center">
        <m.MessageActions content="Live self-hosted UI response." />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:model-selector'] = makeLazy(() =>
  import('../os-vendor/spectrumui/model-selector.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.82] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.ModelSelector
          models={[
            { id: 'fast', name: 'Motion Fast', description: '60fps spring UI', badge: 'Live' },
            { id: 'shader', name: 'Shader Pro', description: 'WebGL GLSL FX' },
          ]}
          value="fast"
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:prompt-composer'] = makeLazy(() =>
  import('../os-vendor/spectrumui/prompt-composer.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.78] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-2">
        <m.PromptComposer />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:reasoning-trace'] = makeLazy(() =>
  import('../os-vendor/spectrumui/reasoning-trace.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.82] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.ReasoningTrace
          defaultOpen
          status="complete"
          durationMs={840}
          steps={[
            { id: 'r1', content: 'Scanned mirrored local registry files.' },
            { id: 'r2', content: 'Compiled cleanly with zero external links.' },
          ]}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:streaming-text'] = makeLazy(() =>
  import('../os-vendor/spectrumui/streaming-text.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.82] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.StreamingText
          text="Zero external demo redirects — every live preview compiles straight into this bundle."
          streaming
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:tool-chips'] = makeLazy(() =>
  import('../os-vendor/spectrumui/tool-chips.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.85] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.ToolChips
          calls={[
            { id: 't1', name: 'vite_build', status: 'success' },
            { id: 't2', name: 'cdp_audit', status: 'running' },
          ]}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:usage-meter'] = makeLazy(() =>
  import('../os-vendor/spectrumui/usage-meter.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.85] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-3">
        <m.UsageMeter
          usage={{ promptTokens: 48200, completionTokens: 16400, contextWindow: 128000, estimatedCostUsd: 0.14 }}
        />
      </div>
    ),
  }))
);

// --- Batch 60 (+30: 20 smoothui interactive widgets + 10 cult-ui cards/illustrations/tabs) ---
const BATCH60_SMOOTHUI = {
  'accordion': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.82] origin-center"><C /></div>,
  'alert': (C) => <div className="w-60 scale-90 origin-center"><C title="Self-Hosted Live" variant="info">Zero external redirects.</C></div>,
  'assembly-loader': (C) => <div className="w-56 scale-90 origin-center"><C messages={['Mirroring', 'Compiling', 'Live']} /></div>,
  'avatar': (C) => <div className="flex gap-2 items-center"><C src={sample3} alt="Ava" fallback="AV" status="online" /><C fallback="RU" size="lg" /></div>,
  'badge': (C) => <div className="flex gap-2"><C variant="default">Live</C><C variant="success">OK</C></div>,
  'bow-slider': (C) => <div className="w-56 scale-90 origin-center"><C label="Tension" defaultValue={42} /></div>,
  'breadcrumb': (C) => <div className="scale-90 origin-center"><C items={[{ label: 'Gallery', href: '#' }, { label: 'UI' }, { label: 'Live' }]} /></div>,
  'certificate-stack': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.68] origin-center"><C /></div>,
  'corner-tabs': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.65] origin-center"><C items={[{ id: 'a', label: 'Motion', content: <div className="p-2 text-xs text-sky-200">Spring physics</div> }, { id: 'b', label: 'Shaders', content: <div className="p-2 text-xs text-purple-200">WebGL GLSL</div> }]} /></div>,
  'crystal-lettering': (C) => <C className="text-xl font-extrabold tracking-tight text-sky-200">Crystal FX</C>,
  'detent-picker': (C) => <div className="w-56 scale-90 origin-center"><C options={['Low', 'Mid', 'High', 'Max']} defaultValue={1} /></div>,
  'download-fold': (C) => <div className="scale-90 origin-center"><C preview /></div>,
  'empty': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.8] origin-center"><C title="No matches" description="Try another filter." /></div>,
  'fanned-prints': (C) => <div className="w-60 h-32 flex items-center justify-center"><C images={[{ src: sample3, alt: 'One' }, { src: sample4, alt: 'Two' }, { src: sample5, alt: 'Three' }]} /></div>,
  'flex-reel': (C) => <div className="w-64 h-36 overflow-hidden scale-[0.78] origin-center"><C images={[{ src: sample3, alt: '1' }, { src: sample4, alt: '2' }, { src: sample5, alt: '3' }, { src: sample6, alt: '4' }]} /></div>,
  'flow-hint': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.82] origin-center"><C items={[{ id: '1', label: 'Search', shortcut: 'K', icon: <span className="text-[10px]">⌘</span> }, { id: '2', label: 'Copy', shortcut: 'C', icon: <span className="text-[10px]">⎘</span> }]} /></div>,
  'focus-image': (C) => <div className="w-48 h-28 overflow-hidden rounded-xl"><C src={sample4} alt="Focus preview" className="h-full w-full object-cover" /></div>,
  'glow-hover-card': (C) => <div className="w-60 scale-90 origin-center"><C items={[{ id: '1', theme: { hue: 200, saturation: 90, lightness: 60 }, element: <div className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-xs font-semibold text-sky-200">Glow Card Live</div> }]} /></div>,
  'gooey-filter': (C) => <C><div className="flex gap-2"><span className="size-8 rounded-full bg-sky-400" /><span className="size-8 rounded-full bg-indigo-400" /></div></C>,
  'halftone-upload': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.76] origin-center"><C preview={sample5} progress={68} /></div>,
};
for (const [name, renderFn] of Object.entries(BATCH60_SMOOTHUI)) {
  const loader = BATCH58_SMOOTHUI_GLOB[`../os-vendor/smoothui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

OS_LIVE_DEMOS['cult-ui:direction-aware-tabs'] = makeLazy(() =>
  import('../os-vendor/cult-ui/direction-aware-tabs.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.82] origin-center">
        <m.DirectionAwareTabs
          tabs={[
            { id: 0, label: 'UI', content: <div className="p-2 text-xs text-sky-200">Live UI components</div> },
            { id: 1, label: 'FX', content: <div className="p-2 text-xs text-purple-200">Smooth motion FX</div> },
          ]}
        />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:lightboard'] = makeLazy(() =>
  import('../os-vendor/cult-ui/lightboard.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-36 overflow-hidden rounded-xl bg-slate-950 p-2 flex items-center justify-center">
        <m.LightBoard rows={7} lightSize={4} gap={1} text="LIVE FX" />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:halo-card'] = makeLazy(() =>
  import('../os-vendor/cult-ui/halo-card.tsx').then((m) => ({
    default: () => (
      <div className="w-60 scale-90 origin-center">
        <m.HaloCard>
          <m.HaloCardHeader>
            <m.HaloCardTitle className="text-sm">Halo Card</m.HaloCardTitle>
            <m.HaloCardDescription className="text-[11px]">Zero external deps.</m.HaloCardDescription>
          </m.HaloCardHeader>
        </m.HaloCard>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:organic-card'] = makeLazy(() =>
  import('../os-vendor/cult-ui/organic-card.tsx').then((m) => ({
    default: () => (
      <div className="w-56 max-h-40 overflow-hidden scale-[0.78] origin-center">
        <m.OrganicCard>
          <m.OrganicCardImage src={sample3} alt="Organic" className="h-24 w-full object-cover" />
          <m.OrganicCardBody>
            <m.OrganicCardTitle className="text-xs">Organic Card</m.OrganicCardTitle>
          </m.OrganicCardBody>
        </m.OrganicCard>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:shadow-card'] = makeLazy(() =>
  import('../os-vendor/cult-ui/shadow-card.tsx').then((m) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden scale-[0.82] origin-center flex items-center justify-center">
        <m.ShadowCard className="w-full h-28 flex items-center justify-center">
          <m.ShadowCardBackdrop />
          <span className="relative z-10 text-xs font-bold text-white">Shadow Card</span>
        </m.ShadowCard>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:speech-bubble'] = makeLazy(() =>
  import('../os-vendor/cult-ui/speech-bubble.tsx').then((m) => ({
    default: () => (
      <div className="w-56 scale-90 origin-center flex items-center justify-center">
        <m.SpeechBubbleRoot>
          <m.SpeechBubbleBody>
            <m.SpeechBubbleText>Live self-hosted FX!</m.SpeechBubbleText>
          </m.SpeechBubbleBody>
          <m.SpeechBubbleTail />
        </m.SpeechBubbleRoot>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:folded-card'] = makeLazy(() =>
  import('../os-vendor/cult-ui/folded-card.tsx').then((m) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.78] origin-center">
        <m.FoldedCard>
          <m.FoldedCardHeading>
            <m.FoldedCardTitle className="text-xs">Folded Card</m.FoldedCardTitle>
            <m.FoldedCardDescription className="text-[10px]">Paper corner fold FX</m.FoldedCardDescription>
          </m.FoldedCardHeading>
        </m.FoldedCard>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:gateway-endpoint-illustration'] = makeLazy(() =>
  import('../os-vendor/cult-ui/gateway-endpoint-illustration.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.62] origin-center flex items-center justify-center">
        <m.GatewayEndpoint />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:gateway-route-illustration'] = makeLazy(() =>
  import('../os-vendor/cult-ui/gateway-route-illustration.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.62] origin-center flex items-center justify-center">
        <m.GatewayRouting />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:illustration-graph'] = makeLazy(() =>
  import('../os-vendor/cult-ui/illustration-graph.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.62] origin-center flex items-center justify-center">
        <m.IllustrationGraph />
      </div>
    ),
  }))
);

// --- Batch 61 (+35 smoothui interactive widgets & UI primitives) ---
const BATCH61_SMOOTHUI = {
  'cursor-follow': (C) => <div className="w-56 h-28 flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-xs text-sky-200"><C>Hover Area</C></div>,
  'hinged-photo': (C) => <div className="w-60 h-36 overflow-hidden scale-[0.72] origin-center flex items-center justify-center"><C cover={{ label: 'Cover', image: <img src={sample3} alt="Cover" className="h-full w-full object-cover" /> }} photos={[{ label: 'Two', image: <img src={sample4} alt="Two" className="h-full w-full object-cover" /> }, { label: 'Three', image: <img src={sample5} alt="Three" className="h-full w-full object-cover" /> }]} /></div>,
  'inline-testimonials': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.76] origin-center"><C /></div>,
  'kbd': (C) => <div className="flex gap-1.5"><C>⌘</C><C>K</C></div>,
  'kinetic-echo': (C) => <C className="text-xl font-extrabold text-sky-300">Echo Motion</C>,
  'lens-line': (C) => <C className="text-lg font-bold text-slate-100">Lens Line FX</C>,
  'liquid-cluster': (C) => <div className="scale-90 origin-center"><C expanded /></div>,
  'measure-lens': (C) => <div className="w-52 p-2 rounded-lg border border-slate-700 bg-slate-900"><C><div className="text-xs text-sky-200 text-center">Inspect Box</div></C></div>,
  'mixing-rail': (C) => <div className="w-56 flex items-center justify-center"><C aria-label="Mix" defaultValue={64} /></div>,
  'morph-icon': (C) => <div className="scale-90 origin-center flex items-center justify-center"><C /></div>,
  'orbital-prints': (C) => <div className="w-60 h-36 overflow-hidden scale-[0.75] origin-center flex items-center justify-center"><C images={[{ src: sample3, alt: '1' }, { src: sample4, alt: '2' }, { src: sample5, alt: '3' }]} /></div>,
  'paper-fan': (C) => <div className="scale-90 origin-center"><C label="Gallery" images={[sample3, sample4, sample5]} /></div>,
  'paper-toss': (C) => <div className="w-56 scale-90 origin-center"><C fileName="report.pdf" /></div>,
  'photo-reflow': (C) => <div className="w-64 h-40 overflow-hidden scale-[0.62] origin-center"><C photos={[{ id: '1', label: 'One', image: <img src={sample3} alt="1" className="h-full w-full object-cover" /> }, { id: '2', label: 'Two', image: <img src={sample4} alt="2" className="h-full w-full object-cover" /> }, { id: '3', label: 'Three', image: <img src={sample5} alt="3" className="h-full w-full object-cover" /> }]} /></div>,
  'photo-stack': (C) => <div className="w-56 h-36 overflow-hidden scale-[0.65] origin-center flex items-center justify-center"><C photos={[{ id: '1', src: sample3, alt: '1', name: 'Aurora' }, { id: '2', src: sample4, alt: '2', name: 'Prism' }, { id: '3', src: sample5, alt: '3', name: 'Nova' }]} /></div>,
  'pinned-list': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.74] origin-center"><C /></div>,
  'price-flow': (C) => <div className="text-2xl font-extrabold text-sky-300"><C value={49} /></div>,
  'print-stack': (C) => <div className="w-60 h-32 flex items-center justify-center"><C images={[{ src: sample3, alt: '1' }, { src: sample4, alt: '2' }, { src: sample5, alt: '3' }]} /></div>,
  'prism-reel': (C) => <div className="w-64 h-36 overflow-hidden scale-[0.72] origin-center"><C initialIndex={1} images={[{ src: sample3, alt: '1', caption: 'One' }, { src: sample4, alt: '2', caption: 'Two' }, { src: sample5, alt: '3', caption: 'Three' }]} /></div>,
  'scroll-progress': (C) => <div className="relative w-56 h-12 rounded-lg border border-slate-700 bg-slate-900 overflow-hidden flex items-center justify-center text-[11px] text-slate-300"><C variant="bar" /><span>Scroll Progress</span></div>,
  'separator': (C) => <div className="w-48 flex flex-col gap-2 text-xs text-slate-300"><span>Above</span><C /><span>Below</span></div>,
  'shine-text': (C) => <C className="text-lg font-bold">Shine Text FX</C>,
  'skeleton': (C) => <div className="w-48 flex flex-col gap-2"><C className="h-4 w-3/4 rounded" /><C className="h-3 w-full rounded" /></div>,
  'spectrum-link': (C) => <C href="#spectrum" detail="Live" className="text-sm font-semibold text-sky-300">Spectrum Link</C>,
  'spinner': (C) => <C size="lg" className="text-sky-400" />,
  'studio-dial': (C) => <div className="w-56 flex items-center justify-center"><C aria-label="Dial" defaultValue={52} /></div>,
  'velocity-prints': (C) => <div className="w-64 h-36 overflow-hidden scale-[0.72] origin-center"><C photos={[{ id: '1', src: sample3, alt: '1' }, { id: '2', src: sample4, alt: '2' }, { id: '3', src: sample5, alt: '3' }]} /></div>,
  'wave-text': (C) => <C className="text-lg font-extrabold text-sky-300">Wave Text</C>,
  'checkbox': (C) => <div className="w-56 scale-90 origin-center"><C /></div>,
  'checkbox-group': (C) => <div className="w-56 max-h-40 overflow-hidden scale-[0.8] origin-center"><C /></div>,
  'collapsible': (C) => <div className="w-56 max-h-40 overflow-hidden scale-[0.82] origin-center"><C /></div>,
  'radio-group': (C) => <div className="w-56 max-h-40 overflow-hidden scale-[0.82] origin-center"><C /></div>,
  'dialog': (C) => <C title="Live Dialog" description="Self-hosted modal." trigger={<button type="button" className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 border-0 cursor-pointer">Open Dialog</button>}><p className="text-xs text-slate-300">Dialog body preview.</p></C>,
  'drawer': (C) => <C title="Live Drawer" description="Slide panel preview." trigger={<button type="button" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-100 cursor-pointer">Open Drawer</button>}><p className="text-xs text-slate-300">Drawer body preview.</p></C>,
};
for (const [name, renderFn] of Object.entries(BATCH61_SMOOTHUI)) {
  const loader = BATCH58_SMOOTHUI_GLOB[`../os-vendor/smoothui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// --- Batch 62 (+33 final single-file zero-dep smoothui widgets & primitives) ---
const BATCH62_SMOOTHUI = {
  'action-lift': (C) => <div className="scale-90 origin-center"><C actions={[{ value: 'copy', label: 'Copy' }, { value: 'save', label: 'Save' }]}><span className="text-xs font-semibold text-sky-200 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900">Action Lift</span></C></div>,
  'anatomy-deck': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.7] origin-center"><C parts={[{ id: '1', label: 'Header', content: <div className="p-2 text-xs">Top bar</div> }, { id: '2', label: 'Canvas', content: <div className="p-2 text-xs">Live FX</div> }]} /></div>,
  'attachment-fill': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.82] origin-center"><C attachments={[{ id: '1', name: 'shader.glsl', progress: 72, status: 'uploading' }, { id: '2', name: 'card.tsx', progress: 100, status: 'ready' }]} /></div>,
  'dock-ledger': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.72] origin-center"><C shortcuts={[{ id: 's1', icon: '✦', label: 'Home' }, { id: 's2', icon: '◈', label: 'UI' }]} menu={[{ id: 'm1', icon: '⚙', label: 'Settings' }]} /></div>,
  'dropdown-menu': (C) => <C items={[{ id: '1', label: 'Copy Name' }, { id: '2', label: 'Download Zip' }]}><button type="button" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Menu</button></C>,
  'field': (C) => <div className="w-56 scale-90 origin-center"><C /></div>,
  'field-trace': (C) => <div className="w-56 scale-90 origin-center"><C targets={['email']}><input data-trace-target="email" defaultValue="live@ui.dev" readOnly className="w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100" /></C></div>,
  'folder-cascade': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center"><C file="Hero.tsx" folder={{ name: 'src', files: ['App.jsx'], children: [{ name: 'components', files: ['Card.tsx'] }] }} /></div>,
  'form': (C) => <div className="w-56 scale-90 origin-center"><C><input placeholder="Name" className="w-full rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100" /></C></div>,
  'ink-filters': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.76] origin-center"><C count={24} options={[{ value: 'all', label: 'All' }, { value: 'ui', label: 'UI' }, { value: 'fx', label: 'FX' }]} /></div>,
  'input-group': (C) => <div className="w-56 scale-90 origin-center"><C><input placeholder="Search..." className="w-full bg-transparent text-xs text-slate-100 outline-none border-0 px-2 py-1" /></C></div>,
  'lens-archive': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.65] origin-center"><C items={[{ id: '1', src: sample3, title: 'Aurora' }, { id: '2', src: sample4, title: 'Prism' }, { id: '3', src: sample5, title: 'Nova' }]} /></div>,
  'linked-columns': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.6] origin-center"><C columns={[{ id: 'a', title: 'Source', description: 'Mirrored', content: <div className="p-2 text-xs">3,605 files</div> }, { id: 'b', title: 'Live', description: 'Compiled', content: <div className="p-2 text-xs">2,800+ FX</div> }]} /></div>,
  'menubar': (C) => <div className="w-60 scale-[0.82] origin-center"><C><span className="px-2 py-1 text-xs text-slate-200">File</span><span className="px-2 py-1 text-xs text-slate-200">Edit</span><span className="px-2 py-1 text-xs text-slate-200">View</span></C></div>,
  'navigation-menu': (C) => <div className="w-60 scale-[0.82] origin-center"><C><span className="px-2 py-1 text-xs text-sky-300">Gallery</span><span className="px-2 py-1 text-xs text-slate-300">Code</span></C></div>,
  'phase-ledger': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center"><C ranges={[{ id: 'w', label: '7d', period: 'Dec 19–26', score: 86, nights: [{ date: 'Dec 25', minutes: [90, 110, 210, 20] }, { date: 'Dec 26', minutes: [95, 105, 220, 15] }] }]} /></div>,
  'pin-gallery': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.62] origin-center"><C items={[{ id: '1', src: sample3, caption: 'Arch', style: 'arch' }, { id: '2', src: sample4, caption: 'Oval', style: 'oval' }, { id: '3', src: sample5, caption: 'Coin', style: 'coin' }]} /></div>,
  'pocket-cards': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.66] origin-center"><C cards={[{ id: 'c1', title: 'Studio', balance: '$1,240', digits: '4242', color: '#0ea5e9', ink: '#ffffff' }, { id: 'c2', title: 'Vault', balance: '$8,900', digits: '9010', color: '#6366f1', ink: '#ffffff' }]} /></div>,
  'popover': (C) => <C trigger={<button type="button" className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100 cursor-pointer">Open Popover</button>}><p className="text-xs text-slate-300 p-2 m-0">Popover content</p></C>,
  'preview-card': (C) => <C trigger={<span className="text-xs text-sky-400 underline cursor-pointer">Hover preview</span>}><p className="text-xs text-slate-300 p-2 m-0">Preview card live</p></C>,
  'rail-drawer': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center"><C items={[{ icon: '◈', label: 'UI', pages: ['Cards', 'Modals'] }, { icon: '✦', label: 'FX', pages: ['Shaders', 'Motion'] }]} /></div>,
  'ripple-mark': (C) => <div className="scale-90 origin-center"><C path="M12 2 L20 20 L12 16 L4 20 Z" label="Ripple Mark" /></div>,
  'route-matrix': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center"><C models={['Fast', 'Balanced', 'Pro']} profiles={[{ id: 'p1', label: 'Speed', price: '$0.10', shares: [70, 20, 10] }, { id: 'p2', label: 'Quality', price: '$0.40', shares: [20, 30, 50] }]} /></div>,
  'scroll-area': (C) => <div className="w-56 h-24 rounded-lg border border-slate-700 bg-slate-900"><C className="h-full p-2 text-xs text-slate-300">{Array.from({ length: 6 }, (_, i) => <div key={i} className="py-1 border-b border-slate-800">Row {i + 1}</div>)}</C></div>,
  'soft-dock': (C) => <div className="scale-[0.82] origin-center"><C items={[{ id: '1', icon: '✦', text: 'UI' }, { id: '2', icon: '◈', text: 'FX' }, { id: '3', icon: '⚡', text: '3D' }]} /></div>,
  'step-layers': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center"><C activeIndex={1} steps={[{ id: '1', label: 'Mirror', mark: '1', content: <div className="text-xs p-2">Local files</div> }, { id: '2', label: 'Compile', mark: '2', content: <div className="text-xs p-2">Zero redirects</div> }, { id: '3', label: 'Deploy', mark: '3', content: <div className="text-xs p-2">GitHub Pages</div> }]} /></div>,
  'tab-folders': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.72] origin-center"><C tabs={[{ id: 'a', title: 'Components' }, { id: 'b', title: 'Shaders' }]}><div className="p-2 text-xs text-sky-200">Folder content</div></C></div>,
  'ticker-drop': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.6] origin-center"><C initial={['s1']} series={[{ id: 's1', label: 'Live FX', mark: 'FX', ink: '#38bdf8', values: [20, 35, 32, 48, 56, 74] }, { id: 's2', label: 'UI Kits', mark: 'UI', ink: '#a855f7', values: [15, 22, 30, 42, 50, 62] }]} /></div>,
  'toolbar': (C) => <div className="scale-90 origin-center"><C><span className="px-2 py-1 text-xs text-slate-200">Bold</span><span className="px-2 py-1 text-xs text-slate-200">Italic</span></C></div>,
  'undo-row': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.76] origin-center"><C files={[{ id: 'f1', label: 'Aurora.tsx', description: 'Shader' }, { id: 'f2', label: 'Card.tsx', description: 'Layout' }]} /></div>,
  'vector-editor-toolbar': (C) => <div className="scale-[0.82] origin-center"><C activeTool="select" /></div>,
  'voucher-drift': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.68] origin-center"><C total={120} currency="USD" vouchers={[{ code: 'LIVE20', saving: 20 }, { code: 'OPEN15', saving: 15 }]} /></div>,
  'week-rail': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center"><C weeks={[{ days: [{ date: '2026-12-20', progress: 0.8 }, { date: '2026-12-21', progress: 0.6 }, { date: '2026-12-22', progress: 1.0 }, { date: '2026-12-23', progress: 0.7 }, { date: '2026-12-24', progress: 0.9 }, { date: '2026-12-25', progress: 0.5 }, { date: '2026-12-26', progress: 0.95 }] }]} /></div>,
};
for (const [name, renderFn] of Object.entries(BATCH62_SMOOTHUI)) {
  const loader = BATCH58_SMOOTHUI_GLOB[`../os-vendor/smoothui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// --- Batch 63 (+25: 22 spectrumui charts/states + 3 paceui payment/dashboard tables) ---
const BATCH63_SPEC_CHARTS = {
  'area-chart': (m) => <m.DefaultAreaChart />,
  'bar-chart': (m) => <m.DefaultBarChart />,
  'calendar-heatmap': (m) => <m.DefaultCalendarHeatmap />,
  'candlestick-chart': (m) => <m.DefaultCandlestickChart />,
  'cohort-chart': (m) => <m.DefaultCohortChart />,
  'composed-chart': (m) => <m.DefaultComposedChart />,
  'depth-chart': (m) => <m.DepthChart bids={m.SOL_BOOK?.bids ?? []} asks={m.SOL_BOOK?.asks ?? []} />,
  'histogram-chart': (m) => <m.HistogramChart values={m.LATENCY_MS ?? []} />,
  'indicator-chart': (m) => <m.DefaultIndicatorChart />,
  'line-chart': (m) => <m.DefaultLineChart />,
  'market-chart': (m) => <m.DefaultMarketChart />,
  'market-heatmap': (m) => <m.MarketHeatmap items={m.SECTOR_MAP ?? []} />,
  'order-book': (m) => <m.OrderBookLadder bids={m.SOL_LADDER?.bids ?? []} asks={m.SOL_LADDER?.asks ?? []} />,
  'pie-chart': (m) => <m.DonutPieChart />,
  'portfolio-chart': (m) => <m.DefaultPortfolioChart />,
  'price-chart': (m) => <m.DefaultPriceChart />,
  'radar-chart': (m) => <m.DefaultRadarChart />,
  'radial-chart': (m) => <m.DefaultRadialChart />,
  'sparkline-chart': (m) => <m.DefaultSparkline />,
  'stat-cards': (m) => <m.StatCards items={m.STAT_CARDS ?? []} />,
  'chart-data': (m) => {
    const D = Object.entries(m).find(([k, v]) => /^Default/.test(k) && typeof v === 'function')?.[1];
    return D ? <D /> : null;
  },
  'chart-states': (m) => {
    const D = Object.entries(m).find(([k, v]) => /^Default/.test(k) && typeof v === 'function')?.[1];
    return D ? <D /> : null;
  },
};
for (const [name, renderFn] of Object.entries(BATCH63_SPEC_CHARTS)) {
  const loader = BATCH58_SPEC_GLOB[`../os-vendor/spectrumui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => (
        <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center rounded-xl border border-slate-700/60 bg-slate-950 p-2">
          {renderFn(m)}
        </div>
      ),
    }))
  );
}

OS_LIVE_DEMOS['paceui:app-payment-3'] = makeLazy(() =>
  import('../os-vendor/paceui/payment-3.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.68] origin-center">
        <m.PaymentMethods groups={m.DEFAULT_PAYMENT_GROUPS} />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['paceui:dashboard-table-1'] = makeLazy(() =>
  import('../os-vendor/paceui/table-1.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.55] origin-center">
        <m.Table1 />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['paceui:dashboard-table-3'] = makeLazy(() =>
  import('../os-vendor/paceui/table-3.tsx').then((m) => ({
    default: () => (
      <div className="w-64 max-h-44 overflow-hidden scale-[0.55] origin-center">
        <m.Table3 />
      </div>
    ),
  }))
);

// --- Batch 64 (+33 multi-file smoothui shaders, transitions & interactive widgets) ---
const SMOOTHUI_MF_GLOB = import.meta.glob('../os-vendor/smoothui-mf/*/index.tsx');
const BATCH64_SMOOTHUI_MF = {
  'allocation-halo': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.7] origin-center flex items-center justify-center"><C segments={[{ label: 'UI', value: 45, ink: '#38bdf8' }, { label: 'FX', value: 35, ink: '#818cf8' }, { label: '3D', value: 20, ink: '#34d399' }]} /></div>,
  'barcode-scan': (C) => <div className="w-56 max-h-36 overflow-hidden scale-[0.82] origin-center"><C /></div>,
  'dust-away': (C) => <div className="w-48 h-28 overflow-hidden rounded-xl"><C src={sample3} alt="Dust away" className="h-full w-full" /></div>,
  'dynamic-island': (C) => <div className="scale-[0.8] origin-center"><C /></div>,
  'ember-wave': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C className="h-full w-full" /></div>,
  'folding-atlas': (C) => <div className="scale-[0.78] origin-center"><C /></div>,
  'gel-type': (C) => <div className="w-60 h-28 overflow-hidden flex items-center justify-center"><C text="GEL FX" className="h-full w-full" /></div>,
  'gravity-stars': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C className="h-full w-full" count={60} connect><span className="relative z-10 text-xs font-bold text-white">Gravity Stars</span></C></div>,
  'holographic-foil': (C) => <div className="w-48 h-28 overflow-hidden rounded-xl"><C className="h-full w-full rounded-xl bg-slate-900 flex items-center justify-center text-xs font-bold text-white">Holo Foil</C></div>,
  'infinite-slider': (C) => <div className="w-60 overflow-hidden"><C gap={12}>{['UI', 'FX', 'WebGL', 'Motion'].map(t => <span key={t} className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-sky-300">{t}</span>)}</C></div>,
  'jade-core': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C className="h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white">Jade Core</span></C></div>,
  'letter-silt': (C) => <div className="w-56 h-28 overflow-hidden flex items-center justify-center"><C text="SILT" className="h-full w-full" /></div>,
  'liquid-metal': (C) => <div className="w-48 h-28 overflow-hidden rounded-xl"><C className="h-full w-full flex items-center justify-center text-xs font-bold text-white">Liquid Metal</C></div>,
  'meadow-type': (C) => <div className="w-60 h-28 overflow-hidden rounded-xl bg-slate-950"><C text="MEADOW" className="h-full w-full" /></div>,
  'mercury-knot': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C className="h-full w-full flex items-center justify-center"><span className="relative z-10 text-xs font-bold text-white">Mercury Knot</span></C></div>,
  'organic-merge-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Organic" /></div>,
  'pagination': (C) => <div className="scale-[0.85] origin-center"><C page={2} totalPages={8} onPageChange={() => {}} /></div>,
  'peelable-sticker': (C) => <div className="scale-[0.78] origin-center"><C label="Peel me" back={<div className="p-2 text-xs text-sky-300">Revealed!</div>}><div className="size-20 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500 flex items-center justify-center text-xs font-bold text-slate-950">Peel FX</div></C></div>,
  'progressive-blur': (C) => <div className="relative h-28 w-52 overflow-hidden rounded-xl"><img src={sample4} alt="Blur" className="h-full w-full object-cover" /><C className="absolute inset-x-0 bottom-0 h-14" /></div>,
  'radial-circles-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Radial" /></div>,
  'sdf-circle-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="SDF Circle" /></div>,
  'shader-reveal-circle-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Circle" /></div>,
  'shader-reveal-luma-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Luma" /></div>,
  'shader-reveal-noise-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Noise" /></div>,
  'shader-reveal-planetary-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Planetary" /></div>,
  'shader-reveal-push-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Push" /></div>,
  'shader-reveal-stripes-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Stripes" /></div>,
  'shader-reveal-wipe-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Wipe" /></div>,
  'shader-reveal-zoom-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Zoom" /></div>,
  'siri-orb': (C) => <div className="flex items-center justify-center"><C size="96px" /></div>,
  'tidal-gauge': (C) => <div className="w-56 scale-[0.82] origin-center"><C value={74} label="Tide Level" /></div>,
  'warped-circle-transition': (C) => <div className="w-60 max-h-40 overflow-hidden scale-90 origin-center flex items-center justify-center"><SmoothuiTransitionDemo Comp={C} label="Warped" /></div>,
  'voice-bloom': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.75] origin-center"><C state="listening" level={0.65} onStart={() => {}} /></div>,
};
for (const [name, renderFn] of Object.entries(BATCH64_SMOOTHUI_MF)) {
  const loader = SMOOTHUI_MF_GLOB[`../os-vendor/smoothui-mf/${name}/index.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// --- Batch 65 (+22 multi-file smoothui widgets, AI core, WebGL element-flow & primitives) ---
const BATCH65_SMOOTHUI_MF = {
  'ai-core': (C) => <div className="flex items-center justify-center"><C size={96} /></div>,
  'element-flow': (C) => <div className="relative h-32 w-60 overflow-hidden rounded-xl bg-slate-950"><C className="h-full w-full" /></div>,
  'caffeine-trace': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center"><C doses={[{ hour: 8, amount: 120, label: 'Espresso' }, { hour: 13, amount: 90, label: 'Matcha' }]} /></div>,
  'contour-nav': (C) => <div className="w-56 scale-[0.82] origin-center"><C defaultCurrent="intro" items={[{ value: 'intro', label: 'Intro' }, { value: 'api', label: 'API' }, { value: 'fx', label: 'Shaders' }]} /></div>,
  'detent-dial': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.6] origin-center"><C modes={[{ id: 'fast', label: 'Fast', description: '60fps snap' }, { id: 'smooth', label: 'Smooth', description: 'Spring settle' }]} defaultMode="fast" /></div>,
  'gooey-popover': (C) => <C trigger={<button type="button" className="rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-slate-950 border-0 cursor-pointer">Gooey</button>}><p className="text-xs p-2 m-0">Gooey Popover</p></C>,
  'invoice-pleat': (C) => <div className="w-60 max-h-44 overflow-hidden scale-[0.58] origin-center"><C invoiceNumber="INV-2026" total="$199" items={[{ label: 'UI Kit', value: '$149' }, { label: 'FX Pack', value: '$50' }]} /></div>,
  'motion-switch': (C) => <div className="w-60 h-28 overflow-hidden rounded-xl bg-slate-900 flex items-center justify-center"><C scene={0}><span className="text-xs font-bold text-sky-200">Motion Switch</span></C></div>,
  'pixel-cascade': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.78] origin-center"><C options={[{ value: 'a', label: 'Neon' }, { value: 'b', label: 'Ice' }, { value: 'c', label: 'Amber' }]} defaultValue="a" /></div>,
  'print-drum': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center"><C items={[{ id: '1', src: sample3, alt: '1' }, { id: '2', src: sample4, alt: '2' }, { id: '3', src: sample5, alt: '3' }]} /></div>,
  'prism-index': (C) => <div className="w-56 scale-[0.82] origin-center"><C current="ui" items={[{ value: 'ui', label: 'UI Kits' }, { value: 'fx', label: 'Motion' }, { value: '3d', label: 'Shaders' }]} /></div>,
  'relay-code': (C) => <div className="w-60 scale-[0.82] origin-center"><C defaultValue="482910" /></div>,
  'seat-sightline': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.55] origin-center"><C /></div>,
  'sector-scan': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.62] origin-center"><C capacity={128} items={[{ id: '1', label: 'Shaders', size: 42 }, { id: '2', label: 'Icons', size: 28 }, { id: '3', label: 'Charts', size: 31 }]} /></div>,
  'select': (C) => <div className="w-52 scale-90 origin-center"><C /></div>,
  'spectral-pass': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center"><C collection="Creators" members={[{ id: '1', name: 'Syed Areeb', number: '001', title: 'Founder', portrait: sample3 }, { id: '2', name: 'Ava Lin', number: '002', title: 'Design', portrait: sample4 }]} /></div>,
  'stream-funnel': (C) => <div className="w-64 max-h-44 overflow-hidden scale-[0.58] origin-center"><C stages={['Visit', 'Preview', 'Copy', 'Ship']} groups={[{ id: 'g1', label: 'Live FX', counts: [100, 78, 54, 38] }]} /></div>,
  'tabs': (C) => <div className="w-56 scale-90 origin-center"><C /></div>,
  'toast': (C) => <div className="w-56 scale-[0.85] origin-center"><C><span className="text-xs text-sky-300">Toast Provider Ready ✓</span></C></div>,
  'toggle-group': (C) => <div className="scale-90 origin-center"><C /></div>,
  'wave-shift': (C) => <div className="w-56 h-24 rounded-xl bg-slate-900 flex items-center justify-center"><C scene={0}><span className="text-xs font-bold text-sky-200">Wave Shift</span></C></div>,
  'word-relay': (C) => <C before="Build" word="Live" after="Faster" destination="Smooth" className="text-lg font-bold text-sky-200" />,
};
for (const [name, renderFn] of Object.entries(BATCH65_SMOOTHUI_MF)) {
  const loader = SMOOTHUI_MF_GLOB[`../os-vendor/smoothui-mf/${name}/index.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// Batch 66: 31 intentui primitives & Recharts charts + 9 magicui/motion-primitives/aceternity quick wins
const B66_CHART_DATA = [
  { m: 'Jan', v: 42, b: 28 },
  { m: 'Feb', v: 64, b: 35 },
  { m: 'Mar', v: 53, b: 41 },
  { m: 'Apr', v: 82, b: 49 },
];
const B66_CHART_CONFIG = {
  v: { label: 'Views', color: '#38bdf8' },
  b: { label: 'Copies', color: '#a78bfa' },
};
const B66_PIE_DATA = [
  { name: 'UI', value: 42 },
  { name: 'FX', value: 28 },
  { name: '3D', value: 18 },
];
const B66_PIE_CONFIG = {
  UI: { label: 'UI', color: '#38bdf8' },
  FX: { label: 'FX', color: '#a78bfa' },
  '3D': { label: '3D', color: '#34d399' },
};
const B66_RADAR_DATA = [
  { metric: 'Speed', a: 86, b: 70 },
  { metric: 'FX', a: 92, b: 64 },
  { metric: 'A11y', a: 78, b: 84 },
  { metric: 'DX', a: 94, b: 72 },
  { metric: 'Size', a: 80, b: 66 },
];
const B66_RADIAL_DATA = [
  { name: 'React', score: 90, fill: '#38bdf8' },
  { name: 'Motion', score: 78, fill: '#a78bfa' },
  { name: 'Charts', score: 65, fill: '#34d399' },
];

OS_LIVE_DEMOS['magicui:dock'] = makeLazy(() =>
  import('../os-vendor/magicui/dock.tsx').then(({ Dock, DockIcon }) => ({
    default: () => (
      <Dock direction="middle" iconSize={34} iconMagnification={50} className="mt-0 bg-slate-900/80 border-slate-700/60">
        {['Home', 'FX', 'UI', 'Code'].map((label) => (
          <DockIcon key={label} className="bg-slate-800/90 text-[10px] font-semibold text-sky-200 border border-slate-700/60">
            {label}
          </DockIcon>
        ))}
      </Dock>
    ),
  }))
);
OS_LIVE_DEMOS['magicui:glare-hover'] = makeLazy(() =>
  import('../os-vendor/magicui/glare-hover.tsx').then(({ GlareHover }) => ({
    default: () => (
      <GlareHover width="200px" height="96px" background="#0f172a" className="rounded-xl flex items-center justify-center border border-slate-700/60">
        <span className="text-sm font-semibold text-sky-200">Glare Hover</span>
      </GlareHover>
    ),
  }))
);
OS_LIVE_DEMOS['magicui:rainbow-button'] = makeLazy(() =>
  import('../os-vendor/magicui/rainbow-button.tsx').then(({ RainbowButton }) => ({
    default: () => <RainbowButton size="sm">Rainbow Button</RainbowButton>,
  }))
);
OS_LIVE_DEMOS['motion-primitives:accordion'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/accordion.tsx').then(({ Accordion, AccordionItem, AccordionTrigger, AccordionContent }) => ({
    default: () => (
      <Accordion className="w-56 divide-y divide-slate-800 text-xs text-slate-200" transition={{ duration: 0.2 }}>
        <AccordionItem value="a">
          <AccordionTrigger className="w-full py-2 text-left font-medium text-sky-200">Motion Ready</AccordionTrigger>
          <AccordionContent className="pb-2 text-slate-400">Smooth spring accordion.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger className="w-full py-2 text-left font-medium text-sky-200">Self-Hosted</AccordionTrigger>
          <AccordionContent className="pb-2 text-slate-400">Zero external links.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:animated-group'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/animated-group.tsx').then(({ AnimatedGroup }) => ({
    default: () => (
      <AnimatedGroup preset="blur-slide" className="flex gap-2">
        {['FX', 'UI', '3D'].map((t) => (
          <div key={t} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-sky-200">{t}</div>
        ))}
      </AnimatedGroup>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:dock'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/dock.tsx').then(({ Dock, DockItem, DockLabel, DockIcon }) => ({
    default: () => (
      <div className="scale-[0.78] origin-center">
        <Dock className="items-end pb-2 bg-slate-900/90 border border-slate-700/60" panelHeight={52} magnification={64}>
          {['Home', 'Apps', 'Labs', 'Docs'].map((l) => (
            <DockItem key={l} className="aspect-square rounded-full bg-slate-800 border border-slate-700/70">
              <DockLabel>{l}</DockLabel>
              <DockIcon><span className="text-[10px] font-bold text-sky-300">{l.slice(0, 2)}</span></DockIcon>
            </DockItem>
          ))}
        </Dock>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:image-comparison'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/image-comparison.tsx').then(({ ImageComparison, ImageComparisonImage, ImageComparisonSlider }) => ({
    default: () => (
      <ImageComparison className="w-56 h-32 rounded-xl border border-slate-700/60" enableHover>
        <ImageComparisonImage src={sample3} alt="Before" position="left" />
        <ImageComparisonImage src={sample4} alt="After" position="right" />
        <ImageComparisonSlider className="w-0.5 bg-sky-300" />
      </ImageComparison>
    ),
  }))
);
OS_LIVE_DEMOS['aceternity:glowing-effect'] = makeLazy(() =>
  import('../os-vendor/aceternity/glowing-effect.tsx').then(({ GlowingEffect }) => ({
    default: () => (
      <div className="relative w-52 h-24 rounded-xl border border-slate-700/60 bg-slate-900 p-4 flex items-center justify-center">
        <GlowingEffect disabled={false} glow proximity={64} spread={36} borderWidth={2} />
        <span className="relative z-10 text-sm font-semibold text-sky-200">Glowing Border</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['aceternity:input'] = makeLazy(() =>
  import('../os-vendor/aceternity/input.tsx').then(({ Input }) => ({
    default: () => <Input placeholder="Hover glow input..." className="w-52 bg-slate-900 text-slate-100 border border-slate-700" />,
  }))
);

// Batch 66: intentui charts & primitives
OS_LIVE_DEMOS['intentui:chart'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/chart.tsx'), import('recharts')]).then(([{ Chart, XAxis, YAxis, CartesianGrid }, { BarChart, Bar }]) => ({
    default: () => (
      <div className="w-60">
        <Chart config={B66_CHART_CONFIG} data={B66_CHART_DATA} dataKey="m" containerHeight={130}>
          <BarChart data={B66_CHART_DATA}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="m" />
            <YAxis hide />
            <Bar dataKey="v" fill="#38bdf8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </Chart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:area-chart'] = makeLazy(() =>
  import('../os-vendor/intentui/area-chart.tsx').then(({ AreaChart }) => ({
    default: () => (
      <div className="w-60">
        <AreaChart className="[&_div]:min-h-[120px]" containerHeight={120} data={B66_CHART_DATA} dataKey="m" config={B66_CHART_CONFIG} hideYAxis legend={false} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:bar-chart'] = makeLazy(() =>
  import('../os-vendor/intentui/bar-chart.tsx').then(({ BarChart }) => ({
    default: () => (
      <div className="w-60">
        <BarChart containerHeight={120} data={B66_CHART_DATA} dataKey="m" config={B66_CHART_CONFIG} hideYAxis legend={false} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:line-chart'] = makeLazy(() =>
  import('../os-vendor/intentui/line-chart.tsx').then(({ LineChart }) => ({
    default: () => (
      <div className="w-60">
        <LineChart containerHeight={120} data={B66_CHART_DATA} dataKey="m" config={B66_CHART_CONFIG} hideYAxis legend={false} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:pie-chart'] = makeLazy(() =>
  import('../os-vendor/intentui/pie-chart.tsx').then(({ PieChart }) => ({
    default: () => (
      <div className="w-56">
        <PieChart containerHeight={130} data={B66_PIE_DATA} dataKey="value" nameKey="name" config={B66_PIE_CONFIG} variant="donut" showLabel />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:radar-chart'] = makeLazy(() =>
  import('../os-vendor/intentui/radar-chart.tsx').then(({ RadarChart }) => ({
    default: () => (
      <div className="w-56">
        <RadarChart containerHeight={140} data={B66_RADAR_DATA} dataKey="metric" config={{ a: { label: 'Live', color: '#38bdf8' }, b: { label: 'Base', color: '#a78bfa' } }} series={[{ dataKey: 'a', name: 'Live' }, { dataKey: 'b', name: 'Base' }]} legend={false} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:radial-bar-chart'] = makeLazy(() =>
  import('../os-vendor/intentui/radial-bar-chart.tsx').then(({ RadialBarChart }) => ({
    default: () => (
      <div className="w-56">
        <RadialBarChart containerHeight={140} data={B66_RADIAL_DATA} dataKey="score" nameKey="name" config={{ score: { label: 'Score', color: '#38bdf8' } }} series={[{ dataKey: 'score', name: 'Score' }]} legend={false} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:breadcrumbs'] = makeLazy(() =>
  import('../os-vendor/intentui/breadcrumbs.tsx').then(({ Breadcrumbs, BreadcrumbsItem }) => ({
    default: () => (
      <Breadcrumbs>
        <BreadcrumbsItem href="#home">Home</BreadcrumbsItem>
        <BreadcrumbsItem href="#ui">UI</BreadcrumbsItem>
        <BreadcrumbsItem>Gallery</BreadcrumbsItem>
      </Breadcrumbs>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:choice-box'] = makeLazy(() =>
  import('../os-vendor/intentui/choice-box.tsx').then(({ ChoiceBox, ChoiceBoxItem, ChoiceBoxLabel, ChoiceBoxDescription }) => ({
    default: () => (
      <div className="w-56 scale-90 origin-center">
        <ChoiceBox aria-label="Plan" selectionMode="single" defaultSelectedKeys={['pro']} gap={2} columns={2}>
          <ChoiceBoxItem id="free" textValue="Free"><ChoiceBoxLabel>Free</ChoiceBoxLabel><ChoiceBoxDescription>Core FX</ChoiceBoxDescription></ChoiceBoxItem>
          <ChoiceBoxItem id="pro" textValue="Pro"><ChoiceBoxLabel>Pro</ChoiceBoxLabel><ChoiceBoxDescription>All Kits</ChoiceBoxDescription></ChoiceBoxItem>
        </ChoiceBox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:color-thumb'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/color-thumb.tsx'), import('react-aria-components')]).then(([{ ColorThumb }, { ColorArea }]) => ({
    default: () => (
      <ColorArea defaultValue="hsl(200, 80%, 50%)" className="relative h-24 w-44 rounded-lg border border-slate-700/60">
        <ColorThumb />
      </ColorArea>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:color-area'] = makeLazy(() =>
  import('../os-vendor/intentui/color-area.tsx').then(({ ColorArea }) => ({
    default: () => <ColorArea defaultValue="hsl(210, 85%, 55%)" className="size-28 rounded-lg" />,
  }))
);
OS_LIVE_DEMOS['intentui:color-field'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/color-field.tsx'), import('../os-vendor/intentui/field.tsx'), import('../os-vendor/intentui/input.tsx')]).then(([{ ColorField }, { Label }, { Input }]) => ({
    default: () => (
      <ColorField defaultValue="#38bdf8" className="w-44">
        <Label className="text-xs text-slate-300">Accent Color</Label>
        <Input />
      </ColorField>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:color-wheel'] = makeLazy(() =>
  import('../os-vendor/intentui/color-wheel.tsx').then(({ ColorWheel }) => ({
    default: () => <div className="scale-[0.58] origin-center"><ColorWheel defaultValue="hsl(200, 90%, 55%)" /></div>,
  }))
);
OS_LIVE_DEMOS['intentui:date-field'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/date-field.tsx'), import('../os-vendor/intentui/field.tsx')]).then(([{ DateField, DateInput }, { Label }]) => ({
    default: () => (
      <DateField className="w-48">
        <Label className="text-xs text-slate-300">Release Date</Label>
        <DateInput />
      </DateField>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:dialog'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/dialog.tsx'), import('../os-vendor/intentui/button.tsx')]).then(([{ DialogTrigger, Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose }, { Button }]) => ({
    default: () => (
      <DialogTrigger>
        <Button intent="primary" size="sm">Open Dialog</Button>
        <Dialog>
          <DialogHeader><DialogTitle>IntentUI Dialog</DialogTitle><DialogDescription>Self-hosted modal preview.</DialogDescription></DialogHeader>
          <DialogFooter><DialogClose>Close</DialogClose></DialogFooter>
        </Dialog>
      </DialogTrigger>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:dropdown'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/dropdown.tsx'), import('react-aria-components')]).then(([{ DropdownItem, DropdownLabel, DropdownSeparator }, { ListBox }]) => ({
    default: () => (
      <ListBox aria-label="Actions" className="w-44 rounded-lg border border-slate-700 bg-slate-900 p-1 text-xs">
        <DropdownItem id="view"><DropdownLabel>Preview Live</DropdownLabel></DropdownItem>
        <DropdownSeparator />
        <DropdownItem id="copy"><DropdownLabel>Copy Code</DropdownLabel></DropdownItem>
      </ListBox>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:file-trigger'] = makeLazy(() =>
  import('../os-vendor/intentui/file-trigger.tsx').then(({ FileTrigger }) => ({
    default: () => <FileTrigger size="sm" intent="outline">Upload File</FileTrigger>,
  }))
);
OS_LIVE_DEMOS['intentui:grid-list'] = makeLazy(() =>
  import('../os-vendor/intentui/grid-list.tsx').then(({ GridList, GridListItem, GridListLabel }) => ({
    default: () => (
      <GridList aria-label="Components" className="w-48 text-xs">
        <GridListItem id="a" textValue="Shaders"><GridListLabel>Shaders</GridListLabel></GridListItem>
        <GridListItem id="b" textValue="Charts"><GridListLabel>Charts</GridListLabel></GridListItem>
      </GridList>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:list-box'] = makeLazy(() =>
  import('../os-vendor/intentui/list-box.tsx').then(({ ListBox, ListBoxItem, ListBoxLabel }) => ({
    default: () => (
      <ListBox aria-label="Kits" selectionMode="single" defaultSelectedKeys={['ui']} className="w-44 text-xs">
        <ListBoxItem id="ui" textValue="UI Kit"><ListBoxLabel>UI Kit</ListBoxLabel></ListBoxItem>
        <ListBoxItem id="fx" textValue="Motion FX"><ListBoxLabel>Motion FX</ListBoxLabel></ListBoxItem>
      </ListBox>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:menu'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/menu.tsx'), import('../os-vendor/intentui/button.tsx')]).then(([{ MenuTrigger, Menu, MenuItem, MenuLabel, MenuSeparator }, { Button }]) => ({
    default: () => (
      <MenuTrigger>
        <Button intent="outline" size="sm">Open Menu</Button>
        <Menu>
          <MenuItem id="a"><MenuLabel>Preview</MenuLabel></MenuItem>
          <MenuSeparator />
          <MenuItem id="b"><MenuLabel>Download Zip</MenuLabel></MenuItem>
        </Menu>
      </MenuTrigger>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:number-field'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/number-field.tsx'), import('../os-vendor/intentui/field.tsx')]).then(([{ NumberField, NumberInput }, { Label }]) => ({
    default: () => (
      <NumberField defaultValue={42} minValue={0} className="w-44">
        <Label className="text-xs text-slate-300">Quantity</Label>
        <NumberInput />
      </NumberField>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:popover'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/popover.tsx'), import('../os-vendor/intentui/button.tsx')]).then(([{ PopoverTrigger, Popover, PopoverHeader, PopoverTitle, PopoverBody }, { Button }]) => ({
    default: () => (
      <PopoverTrigger>
        <Button intent="outline" size="sm">Open Popover</Button>
        <Popover>
          <PopoverHeader><PopoverTitle>Live Details</PopoverTitle></PopoverHeader>
          <PopoverBody className="text-xs">100% self-hosted preview.</PopoverBody>
        </Popover>
      </PopoverTrigger>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:search-field'] = makeLazy(() =>
  import('../os-vendor/intentui/search-field.tsx').then(({ SearchField, SearchInput }) => ({
    default: () => (
      <SearchField aria-label="Search" className="w-48">
        <SearchInput placeholder="Search kits..." />
      </SearchField>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:select'] = makeLazy(() =>
  import('../os-vendor/intentui/select.tsx').then(({ Select, SelectTrigger, SelectContent, SelectItem, SelectLabel }) => ({
    default: () => (
      <Select aria-label="Framework" defaultSelectedKey="react" className="w-44">
        <SelectTrigger />
        <SelectContent>
          <SelectItem id="react"><SelectLabel>React 19</SelectLabel></SelectItem>
          <SelectItem id="vite"><SelectLabel>Vite 6</SelectLabel></SelectItem>
        </SelectContent>
      </Select>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:sheet'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/sheet.tsx'), import('../os-vendor/intentui/button.tsx')]).then(([{ SheetTrigger, Sheet, SheetHeader, SheetTitle, SheetBody }, { Button }]) => ({
    default: () => (
      <SheetTrigger>
        <Button intent="outline" size="sm">Open Sheet</Button>
        <Sheet position="right">
          <SheetHeader><SheetTitle>Inspector</SheetTitle></SheetHeader>
          <SheetBody className="text-xs">Interactive IntentUI sheet.</SheetBody>
        </Sheet>
      </SheetTrigger>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:table'] = makeLazy(() =>
  import('../os-vendor/intentui/table.tsx').then(({ Table, TableHeader, TableColumn, TableBody, TableRow, TableCell }) => ({
    default: () => (
      <div className="w-60 scale-[0.82] origin-center">
        <Table aria-label="Stats">
          <TableHeader>
            <TableColumn isRowHeader>Kit</TableColumn>
            <TableColumn>Status</TableColumn>
          </TableHeader>
          <TableBody>
            <TableRow><TableCell>Motion</TableCell><TableCell>Live</TableCell></TableRow>
            <TableRow><TableCell>Charts</TableCell><TableCell>Live</TableCell></TableRow>
          </TableBody>
        </Table>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:text-field'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/text-field.tsx'), import('../os-vendor/intentui/field.tsx'), import('../os-vendor/intentui/input.tsx')]).then(([{ TextField }, { Label }, { Input }]) => ({
    default: () => (
      <TextField className="w-48">
        <Label className="text-xs text-slate-300">Project Name</Label>
        <Input placeholder="React Uis" />
      </TextField>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:text'] = makeLazy(() =>
  import('../os-vendor/intentui/text.tsx').then(({ Text, Strong, Code }) => ({
    default: () => (
      <Text className="text-xs text-slate-300 max-w-[210px] text-center">
        Build with <Strong className="text-sky-200">React Uis</Strong> and <Code>npm run dev</Code>.
      </Text>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:toolbar'] = makeLazy(() =>
  import('../os-vendor/intentui/toolbar.tsx').then(({ Toolbar, ToolbarGroup, ToolbarItem, ToolbarSeparator }) => ({
    default: () => (
      <Toolbar aria-label="Editor">
        <ToolbarGroup>
          <ToolbarItem size="sm">B</ToolbarItem>
          <ToolbarItem size="sm">I</ToolbarItem>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarItem size="sm">U</ToolbarItem>
        </ToolbarGroup>
      </Toolbar>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:tracker'] = makeLazy(() =>
  import('../os-vendor/intentui/tracker.tsx').then(({ Tracker }) => ({
    default: () => (
      <div className="w-56">
        <Tracker
          data={[
            { color: 'bg-emerald-500', tooltip: 'Operational' },
            { color: 'bg-emerald-500', tooltip: 'Operational' },
            { color: 'bg-amber-400', tooltip: 'Degraded' },
            { color: 'bg-emerald-500', tooltip: 'Operational' },
            { color: 'bg-emerald-500', tooltip: 'Operational' },
            { color: 'bg-emerald-500', tooltip: 'Operational' },
            { color: 'bg-sky-400', tooltip: 'Deploy' },
            { color: 'bg-emerald-500', tooltip: 'Operational' },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:tree'] = makeLazy(() =>
  import('../os-vendor/intentui/tree.tsx').then(({ Tree, TreeItem, TreeContent }) => ({
    default: () => (
      <Tree aria-label="Files" defaultExpandedKeys={['src']} className="w-48 text-xs">
        <TreeItem id="src" textValue="src">
          <TreeContent>src</TreeContent>
          <TreeItem id="app" textValue="App.jsx">
            <TreeContent>App.jsx</TreeContent>
          </TreeItem>
        </TreeItem>
      </Tree>
    ),
  }))
);

// Batch 67: 21 cult-ui + 13 intentui + 1 eldoraui + 1 diceui (+36)
OS_LIVE_DEMOS['cult-ui:agent-suggest-card-stack'] = makeLazy(() =>
  import('../os-vendor/cult-ui/agent-suggest-card-stack.tsx').then(({ AgentSuggestCardStack }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.56] origin-center"><AgentSuggestCardStack /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:apple-pro-display-xdr'] = makeLazy(() =>
  import('../os-vendor/cult-ui/apple-pro-display-xdr.tsx').then(({ AppleProDisplayXDR }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.42] origin-center"><AppleProDisplayXDR /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:base-select'] = makeLazy(() =>
  import('../os-vendor/cult-ui/base-select.tsx').then(({ Select, SelectTrigger, SelectValue, SelectContent, SelectItem }) => ({
    default: () => (
      <Select defaultValue="fx">
        <SelectTrigger className="w-44 bg-slate-900 border-slate-700 text-slate-100"><SelectValue placeholder="Pick kit" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="fx">Motion FX</SelectItem>
          <SelectItem value="ui">UI Blocks</SelectItem>
        </SelectContent>
      </Select>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:base-tooltip'] = makeLazy(() =>
  import('../os-vendor/cult-ui/base-tooltip.tsx').then(({ TooltipProvider, Tooltip, TooltipTrigger, TooltipContent }) => ({
    default: () => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200">Hover Tooltip</TooltipTrigger>
          <TooltipContent>Base Tooltip Ready</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:choice-poll'] = makeLazy(() =>
  import('../os-vendor/cult-ui/choice-poll.tsx').then(({ ChoicePoll }) => ({
    default: () => (
      <ChoicePoll.Root defaultValue="ui" votes={{ ui: 62, fx: 38 }} showResults className="w-56 scale-[0.82] origin-center">
        <ChoicePoll.Header><ChoicePoll.Title className="text-xs text-slate-100">Favorite kit?</ChoicePoll.Title></ChoicePoll.Header>
        <ChoicePoll.Options>
          <ChoicePoll.Option value="ui"><ChoicePoll.Label>UI</ChoicePoll.Label><ChoicePoll.Progress /><ChoicePoll.Percentage /></ChoicePoll.Option>
          <ChoicePoll.Option value="fx"><ChoicePoll.Label>FX</ChoicePoll.Label><ChoicePoll.Progress /><ChoicePoll.Percentage /></ChoicePoll.Option>
        </ChoicePoll.Options>
      </ChoicePoll.Root>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:dither-image'] = makeLazy(() =>
  import('../os-vendor/cult-ui/dither-image.tsx').then(({ DitherImage, DitherImageFrame, DitherImageContent, DitherImageReveal }) => ({
    default: () => (
      <DitherImage className="w-48 h-28 rounded-lg overflow-hidden">
        <DitherImageFrame size="md" className="w-full h-full">
          <DitherImageReveal>
            <DitherImageContent src={sample3} alt="Dither" className="w-full h-full object-cover" />
          </DitherImageReveal>
        </DitherImageFrame>
      </DitherImage>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:expandable'] = makeLazy(() =>
  import('../os-vendor/cult-ui/expandable.tsx').then(({ Expandable, ExpandableCard, ExpandableCardHeader, ExpandableCardContent, ExpandableContent, ExpandableTrigger }) => ({
    default: () => (
      <Expandable>
        <ExpandableTrigger>
          <ExpandableCard collapsedSize={{ width: 190, height: 80 }} expandedSize={{ width: 230, height: 130 }} className="bg-slate-900 border border-slate-700/70">
            <ExpandableCardHeader className="p-3"><span className="text-xs font-semibold text-sky-200">Click to Expand</span></ExpandableCardHeader>
            <ExpandableCardContent className="px-3 pb-3">
              <ExpandableContent preset="fade"><span className="text-[11px] text-slate-400">Smooth animated card content.</span></ExpandableContent>
            </ExpandableCardContent>
          </ExpandableCard>
        </ExpandableTrigger>
      </Expandable>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:feature-poll'] = makeLazy(() =>
  import('../os-vendor/cult-ui/feature-poll.tsx').then(({ FeaturePoll }) => ({
    default: () => (
      <FeaturePoll.Root defaultValue="a" votes={{ a: 45, b: 25 }} showResults className="w-56 scale-[0.82] origin-center">
        <FeaturePoll.Header><FeaturePoll.Title className="text-xs text-slate-100">Next feature?</FeaturePoll.Title></FeaturePoll.Header>
        <FeaturePoll.Options>
          <FeaturePoll.Option value="a"><FeaturePoll.Label>Shaders</FeaturePoll.Label><FeaturePoll.Progress /><FeaturePoll.Percentage /></FeaturePoll.Option>
          <FeaturePoll.Option value="b"><FeaturePoll.Label>Charts</FeaturePoll.Label><FeaturePoll.Progress /><FeaturePoll.Percentage /></FeaturePoll.Option>
        </FeaturePoll.Options>
      </FeaturePoll.Root>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:feature-sticky-section'] = makeLazy(() =>
  import('../os-vendor/cult-ui/feature-sticky-section.tsx').then(({ StickySection }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.5] origin-center">
        <StickySection />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:feature-voting'] = makeLazy(() =>
  import('../os-vendor/cult-ui/feature-voting.tsx').then(({ FeatureVoting }) => ({
    default: () => (
      <FeatureVoting.Root defaultValue={{ a: 18, b: 12 }} className="w-56 scale-[0.82] origin-center">
        <FeatureVoting.Group>
          <FeatureVoting.Item value="a">
            <FeatureVoting.Trigger><FeatureVoting.Count /></FeatureVoting.Trigger>
            <FeatureVoting.Title>Dark Shaders</FeatureVoting.Title>
          </FeatureVoting.Item>
          <FeatureVoting.Item value="b">
            <FeatureVoting.Trigger><FeatureVoting.Count /></FeatureVoting.Trigger>
            <FeatureVoting.Title>Live Charts</FeatureVoting.Title>
          </FeatureVoting.Item>
        </FeatureVoting.Group>
      </FeatureVoting.Root>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:file-icons'] = makeLazy(() =>
  import('../os-vendor/cult-ui/file-icons.tsx').then(({ Icons }) => ({
    default: () => (
      <div className="flex items-center gap-3 text-sky-300">
        {Icons.ts ? <Icons.ts className="size-6" /> : null}
        {Icons.react ? <Icons.react className="size-6" /> : null}
        {Icons.css ? <Icons.css className="size-6" /> : null}
        {Icons.json ? <Icons.json className="size-6" /> : null}
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:fluid-ai-workloads'] = makeLazy(() =>
  import('../os-vendor/cult-ui/fluid-ai-workloads.tsx').then(({ FluidAIWorkloads }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.55] origin-center"><FluidAIWorkloads /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:gradient-button-group'] = makeLazy(() =>
  import('../os-vendor/cult-ui/gradient-button-group.tsx').then(({ GradientButtonGroup }) => ({
    default: () => <div className="scale-[0.82] origin-center"><GradientButtonGroup /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:halo-select'] = makeLazy(() =>
  import('../os-vendor/cult-ui/halo-select.tsx').then(({ HaloSelect, HaloSelectTrigger, HaloSelectValue, HaloSelectContent }) => ({
    default: () => (
      <HaloSelect defaultValue="fx" className="w-48">
        <HaloSelectTrigger><HaloSelectValue placeholder="Choose..." /></HaloSelectTrigger>
        <HaloSelectContent items={[{ value: 'fx', label: 'Motion FX' }, { value: 'ui', label: 'UI Kit' }]} />
      </HaloSelect>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:illustration-card-grid'] = makeLazy(() =>
  import('../os-vendor/cult-ui/illustration-card-grid.tsx').then(({ IllustrationCardGrid }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.38] origin-center"><IllustrationCardGrid /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:marketing-feature-code'] = makeLazy(() =>
  import('../os-vendor/cult-ui/marketing-feature-code.tsx').then(({ NetworkPolicySection }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.38] origin-center"><NetworkPolicySection /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:onboarding'] = makeLazy(() =>
  import('../os-vendor/cult-ui/onboarding.tsx').then(({ Onboarding }) => ({
    default: () => (
      <div className="w-56 scale-[0.78] origin-center rounded-xl border border-slate-700/70 bg-slate-900 p-3">
        <Onboarding totalSteps={3} defaultValue={1}>
          <Onboarding.StepIndicator />
          <Onboarding.Step step={1}><p className="text-xs text-slate-200 py-2">Pick your stack</p></Onboarding.Step>
          <Onboarding.Step step={2}><p className="text-xs text-slate-200 py-2">Copy components</p></Onboarding.Step>
          <Onboarding.Step step={3}><p className="text-xs text-slate-200 py-2">Ship fast</p></Onboarding.Step>
          <Onboarding.Navigation />
        </Onboarding>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:poll-widget'] = makeLazy(() =>
  import('../os-vendor/cult-ui/poll-widget.tsx').then(({ PollWidgetRoot, PollWidgetContent }) => ({
    default: () => (
      <div className="w-56 scale-[0.8] origin-center">
        <PollWidgetRoot question="Best animation lib?" options={[{ id: 'm', label: 'Motion' }, { id: 'g', label: 'GSAP' }]} votes={{ m: 32, g: 18 }}>
          <PollWidgetContent />
        </PollWidgetRoot>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:terminal-animation'] = makeLazy(() =>
  import('../os-vendor/cult-ui/terminal-animation.tsx').then(({ TerminalAnimationRoot, TerminalAnimationContainer, TerminalAnimationWindow, defaultTerminalTabs }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.55] origin-center">
        <TerminalAnimationRoot tabs={defaultTerminalTabs} alwaysDark>
          <TerminalAnimationContainer>
            <TerminalAnimationWindow />
          </TerminalAnimationContainer>
        </TerminalAnimationRoot>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:vote-tally'] = makeLazy(() =>
  import('../os-vendor/cult-ui/vote-tally.tsx').then(({ VoteTally }) => ({
    default: () => (
      <VoteTally.Root defaultValue={{ a: 24, b: 15 }} className="w-56 scale-[0.82] origin-center">
        <VoteTally.Group>
          <VoteTally.Item value="a">
            <VoteTally.Trigger><VoteTally.Count /></VoteTally.Trigger>
            <VoteTally.Title>React Uis</VoteTally.Title>
          </VoteTally.Item>
          <VoteTally.Item value="b">
            <VoteTally.Trigger><VoteTally.Count /></VoteTally.Trigger>
            <VoteTally.Title>Live Templates</VoteTally.Title>
          </VoteTally.Item>
        </VoteTally.Group>
      </VoteTally.Root>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:wizard-expandable'] = makeLazy(() =>
  import('../os-vendor/cult-ui/wizard-expandable.tsx').then(({ default: WizardExpandable }) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.68] origin-center">
        <WizardExpandable
          badgeText="Setup"
          steps={[
            { id: '1', title: 'Install', description: 'Add deps', icon: () => <span>1</span>, content: <span className="text-xs">npm i motion</span> },
            { id: '2', title: 'Ship', description: 'Deploy live', icon: () => <span>2</span>, content: <span className="text-xs">vite build</span> },
          ]}
        />
      </div>
    ),
  }))
);

// Batch 67: eldoraui + diceui
OS_LIVE_DEMOS['eldoraui:animated-grid-pattern'] = makeLazy(() =>
  import('../os-vendor/eldoraui/animated-grid-pattern.tsx').then(({ AnimatedGridPattern }) => ({
    default: () => (
      <div className="relative h-32 w-56 overflow-hidden rounded-xl border border-slate-700/60 bg-slate-950">
        <AnimatedGridPattern numSquares={18} maxOpacity={0.35} duration={2.5} className="inset-x-0 inset-y-[-20%] h-[160%] skew-y-6 text-sky-400" />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:mask-input'] = makeLazy(() =>
  import('../os-vendor/diceui/mask-input.tsx').then(({ MaskInput }) => ({
    default: () => (
      <MaskInput
        mask="phone"
        placeholder="(555) 123-4567"
        className="w-48 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-100"
      />
    ),
  }))
);

// Batch 67: intentui 13 primitives
OS_LIVE_DEMOS['intentui:calendar'] = makeLazy(() =>
  import('../os-vendor/intentui/calendar.tsx').then(({ Calendar }) => ({
    default: () => <div className="scale-[0.68] origin-center"><Calendar aria-label="Event date" /></div>,
  }))
);
OS_LIVE_DEMOS['intentui:calendar2'] = makeLazy(() =>
  import('../os-vendor/intentui/calendar2.tsx').then(({ Calendar }) => ({
    default: () => <div className="scale-[0.68] origin-center"><Calendar aria-label="Date picker" /></div>,
  }))
);
OS_LIVE_DEMOS['intentui:combo-box'] = makeLazy(() =>
  import('../os-vendor/intentui/combo-box.tsx').then(({ ComboBox, ComboBoxInput, ComboBoxContent, ComboBoxItem, ComboBoxLabel }) => ({
    default: () => (
      <ComboBox aria-label="Framework" className="w-48">
        <ComboBoxInput placeholder="Pick stack..." />
        <ComboBoxContent>
          <ComboBoxItem id="react" textValue="React"><ComboBoxLabel>React</ComboBoxLabel></ComboBoxItem>
          <ComboBoxItem id="vite" textValue="Vite"><ComboBoxLabel>Vite</ComboBoxLabel></ComboBoxItem>
        </ComboBoxContent>
      </ComboBox>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:command-menu'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/command-menu.tsx'), import('../os-vendor/intentui/button.tsx')]).then(([{ CommandMenu, CommandMenuSearch, CommandMenuList, CommandMenuItem }, { Button }]) => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button intent="outline" size="sm" onPress={() => setOpen(true)}>⌘K Command</Button>
          <CommandMenu isOpen={open} onOpenChange={setOpen}>
            <CommandMenuSearch placeholder="Search kits..." />
            <CommandMenuList>
              <CommandMenuItem textValue="React Uis">React Uis</CommandMenuItem>
              <CommandMenuItem textValue="Templates">Templates</CommandMenuItem>
            </CommandMenuList>
          </CommandMenu>
        </>
      );
    }
    return { default: Demo };
  })
);
OS_LIVE_DEMOS['intentui:date-picker'] = makeLazy(() =>
  import('../os-vendor/intentui/date-picker.tsx').then(({ DatePicker, DatePickerTrigger }) => ({
    default: () => (
      <DatePicker aria-label="Launch date" className="w-48">
        <DatePickerTrigger />
      </DatePicker>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:date-range-picker'] = makeLazy(() =>
  import('../os-vendor/intentui/date-range-picker.tsx').then(({ DateRangePicker, DateRangePickerTrigger }) => ({
    default: () => (
      <DateRangePicker aria-label="Sprint" className="w-56 scale-90 origin-center">
        <DateRangePickerTrigger />
      </DateRangePicker>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:multiple-select'] = makeLazy(() =>
  import('../os-vendor/intentui/multiple-select.tsx').then(({ MultipleSelect, MultipleSelectContent, MultipleSelectItem }) => ({
    default: () => (
      <div className="w-48">
        <MultipleSelect aria-label="Tags" placeholder="Add tags...">
          <MultipleSelectContent items={[{ id: 'ui', name: 'UI' }, { id: 'fx', name: 'FX' }]}>
            {(item) => <MultipleSelectItem id={item.id}>{item.name}</MultipleSelectItem>}
          </MultipleSelectContent>
        </MultipleSelect>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:navbar'] = makeLazy(() =>
  import('../os-vendor/intentui/navbar.tsx').then(({ NavbarProvider, Navbar, NavbarStart, NavbarSection, NavbarItem }) => ({
    default: () => (
      <div className="w-60 overflow-hidden rounded-lg border border-slate-700/70 scale-[0.82] origin-center">
        <NavbarProvider>
          <Navbar>
            <NavbarStart><span className="text-xs font-bold text-sky-300">UIs</span></NavbarStart>
            <NavbarSection>
              <NavbarItem href="#home" isCurrent>Home</NavbarItem>
              <NavbarItem href="#docs">Docs</NavbarItem>
            </NavbarSection>
          </Navbar>
        </NavbarProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:pagination'] = makeLazy(() =>
  import('../os-vendor/intentui/pagination.tsx').then(({ Pagination, PaginationList, PaginationPrevious, PaginationItem, PaginationNext }) => ({
    default: () => (
      <div className="scale-[0.8] origin-center">
        <Pagination aria-label="Pages">
          <PaginationList>
            <PaginationPrevious href="#prev" />
            <PaginationItem href="#1" isCurrent>1</PaginationItem>
            <PaginationItem href="#2">2</PaginationItem>
            <PaginationNext href="#next" />
          </PaginationList>
        </Pagination>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:preview'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/preview.tsx'), import('../os-vendor/intentui/button.tsx')]).then(([{ PreviewTrigger, Preview }, { Button }]) => ({
    default: () => (
      <PreviewTrigger>
        <Button intent="outline" size="sm">Hover Preview</Button>
        <Preview className="p-3 text-xs">IntentUI Preview Card</Preview>
      </PreviewTrigger>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:range-calendar'] = makeLazy(() =>
  import('../os-vendor/intentui/range-calendar.tsx').then(({ RangeCalendar }) => ({
    default: () => <div className="scale-[0.62] origin-center"><RangeCalendar aria-label="Trip dates" /></div>,
  }))
);
OS_LIVE_DEMOS['intentui:show-more'] = makeLazy(() =>
  import('../os-vendor/intentui/show-more.tsx').then(({ ShowMore }) => ({
    default: () => <div className="w-48"><ShowMore>Show more</ShowMore></div>,
  }))
);
OS_LIVE_DEMOS['intentui:sidebar'] = makeLazy(() =>
  import('../os-vendor/intentui/sidebar.tsx').then(({ SidebarProvider, Sidebar, SidebarContent, SidebarSection, SidebarItem }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-lg border border-slate-700/70 scale-[0.8] origin-center relative">
        <SidebarProvider className="min-h-0 h-full">
          <Sidebar className="static h-full">
            <SidebarContent>
              <SidebarSection>
                <SidebarItem isCurrent>Overview</SidebarItem>
                <SidebarItem>Components</SidebarItem>
              </SidebarSection>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </div>
    ),
  }))
);

// Batch 68: 42 spectrumui (15 data tables + alerts, navbars, footers, empty states, text/motion) + 3 cult-ui (+45)
const BATCH68_SPEC_TABLES = [
  ['api-keys-table', 'ApiKeysTable'],
  ['audit-log-table', 'AuditLogTable'],
  ['customers-table', 'CustomersTable'],
  ['deployments-table', 'DeploymentsTable'],
  ['feature-flags-table', 'FeatureFlagsTable'],
  ['files-table', 'FilesTable'],
  ['inventory-table', 'InventoryTable'],
  ['invoices-table', 'InvoicesTable'],
  ['leaderboard-table', 'LeaderboardTable'],
  ['market-table', 'MarketTable'],
  ['orders-table', 'OrdersTable'],
  ['payments-table', 'PaymentsTable'],
  ['team-members-table', 'TeamMembersTable'],
  ['tickets-table', 'TicketsTable'],
  ['top-pages-table', 'TopPagesTable'],
];
const BATCH68_SPEC_GLOB = import.meta.glob('../os-vendor/spectrumui/*.tsx');
for (const [name, exp] of BATCH68_SPEC_TABLES) {
  const loader = BATCH68_SPEC_GLOB[`../os-vendor/spectrumui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m[exp] || m.default;
      return {
        default: () => (
          <div className="w-64 max-h-40 overflow-hidden scale-[0.42] origin-top-left pointer-events-none">
            <div className="w-[580px]"><C /></div>
          </div>
        ),
      };
    })
  );
}

const BATCH68_SPEC_DEFAULTS = [
  ['alert-1', 'alertdemo.tsx', 'scale-[0.8]'],
  ['alert-2', 'alerttwo.tsx', 'scale-[0.8]'],
  ['alert-3', 'alertthree.tsx', 'scale-[0.8]'],
  ['alert-4', 'alertfour.tsx', 'scale-[0.8]'],
  ['animated-card', 'animatedcard.tsx', 'scale-[0.65]'],
  ['animated-wave-footer', 'animatefooter.tsx', 'scale-[0.38]'],
  ['autosize-textarea-max-height', 'autosize-textarea-with-max-height.tsx', 'scale-[0.78]'],
  ['autosize-textarea-ref', 'autosize-textarea-with-ref.tsx', 'scale-[0.78]'],
  ['circular-navbar', 'circular.tsx', 'scale-[0.7]'],
  ['contact-card-footer', 'contact-card-footer.tsx', 'scale-[0.36]'],
  ['dock-glass', 'dock-glass.tsx', 'scale-[0.78]'],
  ['event-calendar', 'demoevent.tsx', 'scale-[0.68]'],
  ['floating-navbar', 'floatingnavbar.tsx', 'scale-[0.62]'],
  ['floatingparticle-footer', 'particlefooter.tsx', 'scale-[0.36]'],
  ['http-status-code', 'demostatus.tsx', 'scale-[0.62]'],
  ['input-model', 'inputmodel.tsx', 'scale-[0.58]'],
  ['login-card', 'logincard.tsx', 'scale-[0.58]'],
  ['skeleton', 'skeleton-demo.tsx', 'scale-[0.8]'],
  ['status-badge', 'statusdemo.tsx', 'scale-[0.85]'],
];
for (const [name, fn, sc] of BATCH68_SPEC_DEFAULTS) {
  const loader = BATCH68_SPEC_GLOB[`../os-vendor/spectrumui/${fn}`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return {
        default: () => (
          <div className={`max-h-40 overflow-hidden flex items-center justify-center ${sc} origin-center`}>
            <C />
          </div>
        ),
      };
    })
  );
}

OS_LIVE_DEMOS['spectrumui:animated-SVG-chart'] = makeLazy(() =>
  import('../os-vendor/spectrumui/animateddemo.tsx').then(({ Chart }) => ({
    default: () => <div className="scale-[0.62] origin-center"><Chart /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:autosize-textarea-dependecies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/autosize-textarea.tsx').then(({ AutosizeTextarea }) => ({
    default: () => <AutosizeTextarea placeholder="Auto-resizing textarea..." className="w-52 bg-slate-900 border-slate-700 text-xs text-slate-100" />,
  }))
);
OS_LIVE_DEMOS['spectrumui:disclose-image'] = makeLazy(() =>
  import('../os-vendor/spectrumui/discloseimage.tsx').then(({ default: DiscloseImage }) => ({
    default: () => <div className="scale-[0.55] origin-center"><DiscloseImage src={sample3} alt="Disclose" /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:floating-label-input'] = makeLazy(() =>
  import('../os-vendor/spectrumui/floating-label-input.tsx').then(({ FloatingLabelInput }) => ({
    default: () => <div className="w-48"><FloatingLabelInput id="b68-fl" label="Email address" /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:ink'] = makeLazy(() =>
  import('../os-vendor/spectrumui/ink-morph.tsx').then(({ InkMorphText }) => ({
    default: () => <div className="scale-[0.82] origin-center"><InkMorphText text="Ink Morph" /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:invite-empty'] = makeLazy(() =>
  import('../os-vendor/spectrumui/invite-empty.tsx').then(({ InviteEmpty }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.55] origin-center"><InviteEmpty /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:orbital-letters'] = makeLazy(() =>
  import('../os-vendor/spectrumui/orbital-text.tsx').then(({ OrbitalText }) => ({
    default: () => <div className="scale-[0.68] origin-center"><OrbitalText text="Orbital" /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:webhook-empty'] = makeLazy(() =>
  import('../os-vendor/spectrumui/webhook-empty.tsx').then(({ WebhookEmpty }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.55] origin-center"><WebhookEmpty /></div>,
  }))
);

// Batch 68: 3 cult-ui items unlocked by hover-card & aspect-ratio shims
OS_LIVE_DEMOS['cult-ui:ai-instructions'] = makeLazy(() =>
  import('../os-vendor/cult-ui/ai-instructions.tsx').then(({ Instructions, InstructionsTrigger, InstructionsContent, InstructionsSearch, InstructionsList, InstructionsGroup, InstructionsItem }) => ({
    default: () => (
      <Instructions>
        <InstructionsTrigger />
        <InstructionsContent>
          <InstructionsSearch placeholder="Search rules..." />
          <InstructionsList>
            <InstructionsGroup heading="Style">
              <InstructionsItem instruction={{ id: '1', title: 'Keep concise', description: 'Short answers', content: 'Be brief.' }} />
            </InstructionsGroup>
          </InstructionsList>
        </InstructionsContent>
      </Instructions>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:intro-disclosure'] = makeLazy(() =>
  import('../os-vendor/cult-ui/intro-disclosure.tsx').then(({ IntroDisclosure }) => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-lg border border-sky-500/50 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-200 cursor-pointer"
          >
            Start Tour
          </button>
          <IntroDisclosure
            open={open}
            setOpen={setOpen}
            featureId="b68-demo"
            steps={[
              { title: 'Browse', short_description: 'Filter by use case', full_description: 'Explore live self-hosted UI components.' },
              { title: 'Copy', short_description: 'View code or zip', full_description: 'Everything runs locally with zero external dependencies.' },
            ]}
          />
        </div>
      );
    }
    return { default: Demo };
  })
);
OS_LIVE_DEMOS['cult-ui:prompt-library'] = makeLazy(() =>
  import('../os-vendor/cult-ui/prompt-library.tsx').then(({ PromptLibrary, PromptLibraryTrigger, PromptLibraryContent, PromptLibrarySearch, PromptLibraryList, PromptLibraryGroup, PromptLibraryItem }) => ({
    default: () => (
      <PromptLibrary>
        <PromptLibraryTrigger />
        <PromptLibraryContent>
          <PromptLibrarySearch placeholder="Search prompts..." />
          <PromptLibraryList>
            <PromptLibraryGroup heading="Design">
              <PromptLibraryItem prompt={{ id: '1', title: 'Polish Hero', description: 'Tighten layout', content: 'Refine hero spacing.' }} />
            </PromptLibraryGroup>
          </PromptLibraryList>
        </PromptLibraryContent>
      </PromptLibrary>
    ),
  }))
);

// Batch 69: 13 coss + 16 hextaui (+29)
const B69_COSS_PARTICLES = ['p-composer-13', 'p-group-2', 'p-input-group-8', 'p-toast-7', 'p-toolbar-1'];
const B69_COSS_GLOB = import.meta.glob('../os-vendor/coss/p-*.tsx');
for (const name of B69_COSS_PARTICLES) {
  const loader = B69_COSS_GLOB[`../os-vendor/coss/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`coss:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default || m.Particle;
      return { default: () => <div className="scale-[0.82] origin-center"><C /></div> };
    })
  );
}

OS_LIVE_DEMOS['coss:autocomplete'] = makeLazy(() =>
  import('../os-vendor/coss/autocomplete.tsx').then(({ Autocomplete, AutocompleteInput, AutocompletePopup, AutocompleteItem }) => ({
    default: () => (
      <div className="w-48">
        <Autocomplete items={[{ value: 'react', label: 'React' }, { value: 'vite', label: 'Vite' }]}>
          <AutocompleteInput placeholder="Search framework..." />
          <AutocompletePopup>
            {(item) => <AutocompleteItem key={item.value} value={item}>{item.label}</AutocompleteItem>}
          </AutocompletePopup>
        </Autocomplete>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['coss:combobox'] = makeLazy(() =>
  import('../os-vendor/coss/combobox.tsx').then(({ Combobox, ComboboxInput, ComboboxPopup, ComboboxItem }) => ({
    default: () => (
      <div className="w-48">
        <Combobox items={[{ value: 'ui', label: 'UI Kit' }, { value: 'fx', label: 'Motion FX' }]}>
          <ComboboxInput placeholder="Select kit..." />
          <ComboboxPopup>
            {(item) => <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>}
          </ComboboxPopup>
        </Combobox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['coss:command'] = makeLazy(() =>
  import('../os-vendor/coss/command.tsx').then(({ Command, CommandInput, CommandList, CommandGroup, CommandItem }) => ({
    default: () => (
      <div className="w-56 rounded-lg border border-slate-700 bg-slate-900 overflow-hidden scale-90 origin-center">
        <Command>
          <CommandInput placeholder="Type command..." />
          <CommandList>
            <CommandGroup>
              <CommandItem value="preview">Live Preview</CommandItem>
              <CommandItem value="zip">Download Zip</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['coss:input-group'] = makeLazy(() =>
  import('../os-vendor/coss/input-group.tsx').then(({ InputGroup, InputGroupAddon, InputGroupText, InputGroupInput }) => ({
    default: () => (
      <InputGroup className="w-52">
        <InputGroupAddon><InputGroupText>@</InputGroupText></InputGroupAddon>
        <InputGroupInput placeholder="react-uis" />
      </InputGroup>
    ),
  }))
);
OS_LIVE_DEMOS['coss:segmented-control'] = makeLazy(() =>
  import('../os-vendor/coss/segmented-control.tsx').then(({ SegmentedControl, SegmentedControlItem }) => ({
    default: () => (
      <SegmentedControl defaultValue="live">
        <SegmentedControlItem value="live">Live</SegmentedControlItem>
        <SegmentedControlItem value="code">Code</SegmentedControlItem>
      </SegmentedControl>
    ),
  }))
);
OS_LIVE_DEMOS['coss:sidebar'] = makeLazy(() =>
  import('../os-vendor/coss/sidebar.tsx').then(({ SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarMenu, SidebarMenuItem, SidebarMenuButton }) => ({
    default: () => (
      <div className="w-52 h-28 overflow-hidden rounded-lg border border-slate-700/70 scale-[0.82] origin-center relative">
        <SidebarProvider className="min-h-0 h-full">
          <Sidebar className="static h-full w-full">
            <SidebarContent>
              <SidebarGroup>
                <SidebarMenu>
                  <SidebarMenuItem><SidebarMenuButton isActive>Overview</SidebarMenuButton></SidebarMenuItem>
                  <SidebarMenuItem><SidebarMenuButton>Gallery</SidebarMenuButton></SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['coss:tabs'] = makeLazy(() =>
  import('../os-vendor/coss/tabs.tsx').then(({ Tabs, TabsList, TabsTab, TabsPanel }) => ({
    default: () => (
      <Tabs defaultValue="fx" className="w-52">
        <TabsList>
          <TabsTab value="fx">Motion</TabsTab>
          <TabsTab value="ui">UI Kits</TabsTab>
        </TabsList>
        <TabsPanel value="fx" className="pt-2 text-xs text-slate-300">Live animations</TabsPanel>
        <TabsPanel value="ui" className="pt-2 text-xs text-slate-300">Self-hosted blocks</TabsPanel>
      </Tabs>
    ),
  }))
);
OS_LIVE_DEMOS['coss:toast'] = makeLazy(() =>
  import('../os-vendor/coss/toast.tsx').then(({ ToastProvider }) => ({
    default: () => (
      <ToastProvider>
        <span className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-200">
          Toast Provider Ready ✓
        </span>
      </ToastProvider>
    ),
  }))
);

// Batch 69: hextaui 16 primitives
OS_LIVE_DEMOS['hextaui:attachment'] = makeLazy(() =>
  import('../os-vendor/hextaui/attachment.tsx').then(({ Attachment, AttachmentContent, AttachmentTitle, AttachmentDescription }) => ({
    default: () => (
      <Attachment className="w-52">
        <AttachmentContent>
          <AttachmentTitle>bundle.zip</AttachmentTitle>
          <AttachmentDescription>24 KB · Local</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:button'] = makeLazy(() =>
  import('../os-vendor/hextaui/button.tsx').then(({ Button }) => ({
    default: () => <Button size="sm">HextaUI Button</Button>,
  }))
);
OS_LIVE_DEMOS['hextaui:carousel'] = makeLazy(() =>
  import('../os-vendor/hextaui/carousel.tsx').then(({ Carousel, CarouselContent, CarouselItem, CarouselDots }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center">
        <Carousel>
          <CarouselContent>
            <CarouselItem><img src={sample3} alt="1" className="h-24 w-full rounded-lg object-cover" /></CarouselItem>
            <CarouselItem><img src={sample4} alt="2" className="h-24 w-full rounded-lg object-cover" /></CarouselItem>
          </CarouselContent>
          <CarouselDots />
        </Carousel>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:chart'] = makeLazy(() =>
  Promise.all([import('../os-vendor/hextaui/chart.tsx'), import('recharts')]).then(([{ ChartContainer }, { BarChart, Bar, XAxis }]) => ({
    default: () => (
      <div className="w-56 h-32">
        <ChartContainer config={{ v: { label: 'Views', color: '#38bdf8' } }} className="h-full w-full">
          <BarChart data={[{ m: 'J', v: 30 }, { m: 'F', v: 55 }, { m: 'M', v: 42 }, { m: 'A', v: 78 }]}>
            <XAxis dataKey="m" tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <Bar dataKey="v" fill="#38bdf8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:combobox'] = makeLazy(() =>
  import('../os-vendor/hextaui/combobox.tsx').then(({ Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem }) => ({
    default: () => (
      <div className="w-48">
        <Combobox>
          <ComboboxInput placeholder="Search kits..." />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="ui">UI Blocks</ComboboxItem>
              <ComboboxItem value="fx">Motion FX</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:dropdown-menu'] = makeLazy(() =>
  import('../os-vendor/hextaui/dropdown-menu.tsx').then(({ DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }) => ({
    default: () => (
      <DropdownMenu>
        <DropdownMenuTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">
          Open Menu
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Preview</DropdownMenuItem>
          <DropdownMenuItem>Copy Code</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:input-otp'] = makeLazy(() =>
  import('../os-vendor/hextaui/input-otp.tsx').then(({ InputOTP, InputOTPGroup, InputOTPSlot }) => ({
    default: () => (
      <InputOTP maxLength={4} defaultValue="2026">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:kbd'] = makeLazy(() =>
  import('../os-vendor/hextaui/kbd.tsx').then(({ Kbd, KbdGroup }) => ({
    default: () => <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>,
  }))
);
OS_LIVE_DEMOS['hextaui:message'] = makeLazy(() =>
  import('../os-vendor/hextaui/message.tsx').then(({ Message, MessageContent, MessageHeader }) => ({
    default: () => (
      <Message className="w-56">
        <MessageHeader><span className="text-[11px] font-semibold text-sky-300">Assistant</span></MessageHeader>
        <MessageContent className="text-xs text-slate-200">All previews run locally.</MessageContent>
      </Message>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:navigation-menu'] = makeLazy(() =>
  import('../os-vendor/hextaui/navigation-menu.tsx').then(({ NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink }) => ({
    default: () => (
      <NavigationMenu>
        <NavigationMenuList className="flex gap-2">
          <NavigationMenuItem><NavigationMenuLink href="#ui" className="text-xs text-sky-200">UI</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#fx" className="text-xs text-slate-300">FX</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#3d" className="text-xs text-slate-300">3D</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:pagination'] = makeLazy(() =>
  import('../os-vendor/hextaui/pagination.tsx').then(({ Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#prev" /></PaginationItem>
            <PaginationItem><PaginationLink href="#1" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#2">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationNext href="#next" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:safe-area'] = makeLazy(() =>
  import('../os-vendor/hextaui/safe-area.tsx').then(({ SafeAreaOverlay }) => ({
    default: () => (
      <div className="relative h-28 w-52 overflow-hidden rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center">
        <SafeAreaOverlay />
        <span className="text-xs text-sky-200">Safe Area Overlay</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:sidebar'] = makeLazy(() =>
  import('../os-vendor/hextaui/sidebar.tsx').then(({ SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent }) => ({
    default: () => (
      <div className="w-52 h-28 overflow-hidden rounded-lg border border-slate-700/70 scale-[0.82] origin-center relative">
        <SidebarProvider className="min-h-0 h-full">
          <Sidebar className="static h-full w-full">
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupContent className="p-2 text-xs text-sky-200">HextaUI Sidebar</SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:spinner'] = makeLazy(() =>
  import('../os-vendor/hextaui/spinner.tsx').then(({ Spinner }) => ({
    default: () => <Spinner className="size-6 text-sky-300" />,
  }))
);
OS_LIVE_DEMOS['hextaui:toast'] = makeLazy(() =>
  import('../os-vendor/hextaui/toast.tsx').then(({ Toaster, toast }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={() => toast('Copied to clipboard ✓')}
          className="rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs font-medium text-sky-200 cursor-pointer"
        >
          Show Toast
        </button>
        <Toaster />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:video-player'] = makeLazy(() =>
  import('../os-vendor/hextaui/video-player.tsx').then(({ VideoPlayer }) => ({
    default: () => (
      <div className="w-56 h-28 overflow-hidden rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center">
        <VideoPlayer className="w-full h-full">
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 text-xs text-sky-200">
            Video Player Ready ▶
          </div>
        </VideoPlayer>
      </div>
    ),
  }))
);

// Batch 70: 16 tailark + 6 spectrumui + 4 smoothui-mf + 11 paceui (+37)
OS_LIVE_DEMOS['tailark:accordion'] = makeLazy(() =>
  import('../os-vendor/tailark/accordion.tsx').then(({ Accordion, AccordionItem, AccordionTrigger, AccordionContent }) => ({
    default: () => (
      <Accordion type="single" collapsible defaultValue="a" className="w-52 text-xs text-slate-200">
        <AccordionItem value="a">
          <AccordionTrigger>Tailark UI</AccordionTrigger>
          <AccordionContent>Self-hosted accordion.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:aspect-ratio'] = makeLazy(() =>
  import('../os-vendor/tailark/aspect-ratio.tsx').then(({ AspectRatio }) => ({
    default: () => (
      <div className="w-48 overflow-hidden rounded-lg border border-slate-700">
        <AspectRatio ratio={16 / 9}><img src={sample3} alt="Ratio" className="h-full w-full object-cover" /></AspectRatio>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:avatar'] = makeLazy(() =>
  import('../os-vendor/tailark/avatar.tsx').then(({ Avatar, AvatarImage, AvatarFallback }) => ({
    default: () => (
      <Avatar className="size-12">
        <AvatarImage src={sample4} alt="Avatar" />
        <AvatarFallback>UI</AvatarFallback>
      </Avatar>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:button'] = makeLazy(() =>
  import('../os-vendor/tailark/button.tsx').then(({ Button }) => ({
    default: () => <Button size="sm">Tailark Button</Button>,
  }))
);
OS_LIVE_DEMOS['tailark:card'] = makeLazy(() =>
  import('../os-vendor/tailark/card.tsx').then(({ Card, CardHeader, CardTitle, CardDescription, CardContent }) => ({
    default: () => (
      <Card className="w-52 bg-slate-900 border-slate-700/70 text-slate-100 scale-90 origin-center">
        <CardHeader className="p-3 pb-1"><CardTitle className="text-xs">Tailark Card</CardTitle><CardDescription className="text-[11px]">Clean surface.</CardDescription></CardHeader>
        <CardContent className="p-3 pt-1 text-[11px] text-slate-300">Ready to copy.</CardContent>
      </Card>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:dialog'] = makeLazy(() =>
  import('../os-vendor/tailark/dialog.tsx').then(({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription }) => ({
    default: () => (
      <Dialog>
        <DialogTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">Open Dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader><DialogTitle>Tailark Dialog</DialogTitle><DialogDescription>Local preview dialog.</DialogDescription></DialogHeader>
        </DialogContent>
      </Dialog>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:hover-card'] = makeLazy(() =>
  import('../os-vendor/tailark/hover-card.tsx').then(({ HoverCard, HoverCardTrigger, HoverCardContent }) => ({
    default: () => (
      <HoverCard>
        <HoverCardTrigger className="text-xs font-medium text-sky-300 underline cursor-pointer">Hover me</HoverCardTrigger>
        <HoverCardContent className="text-xs">Tailark HoverCard preview.</HoverCardContent>
      </HoverCard>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:input'] = makeLazy(() =>
  import('../os-vendor/tailark/input.tsx').then(({ Input }) => ({
    default: () => <Input placeholder="Tailark input..." className="w-48 bg-slate-900 border-slate-700 text-xs text-slate-100" />,
  }))
);
OS_LIVE_DEMOS['tailark:motion-primitives-animated-group'] = makeLazy(() =>
  import('../os-vendor/tailark/animated-group.tsx').then(({ AnimatedGroup }) => ({
    default: () => (
      <AnimatedGroup preset="scale" className="flex gap-2">
        {['A', 'B', 'C'].map((k) => (
          <div key={k} className="flex size-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-xs font-bold text-sky-300">{k}</div>
        ))}
      </AnimatedGroup>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:navigation-menu'] = makeLazy(() =>
  import('../os-vendor/tailark/navigation-menu.tsx').then(({ NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink }) => ({
    default: () => (
      <NavigationMenu>
        <NavigationMenuList className="flex gap-3 text-xs text-slate-200">
          <NavigationMenuItem><NavigationMenuLink href="#home">Home</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#ui">UI</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#fx">FX</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:scroll-area'] = makeLazy(() =>
  import('../os-vendor/tailark/scroll-area.tsx').then(({ ScrollArea }) => ({
    default: () => (
      <ScrollArea className="h-24 w-48 rounded-lg border border-slate-700 bg-slate-900 p-2 text-xs text-slate-300">
        {['Motion', 'Shaders', 'Charts', 'Forms', 'Modals', 'Cards'].map((t) => (
          <div key={t} className="py-1 border-b border-slate-800 last:border-0">{t}</div>
        ))}
      </ScrollArea>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:select'] = makeLazy(() =>
  import('../os-vendor/tailark/select.tsx').then(({ Select, SelectTrigger, SelectValue, SelectContent, SelectItem }) => ({
    default: () => (
      <Select defaultValue="ui">
        <SelectTrigger className="w-44 bg-slate-900 border-slate-700 text-xs text-slate-100"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="ui">UI Blocks</SelectItem>
          <SelectItem value="fx">Animations</SelectItem>
        </SelectContent>
      </Select>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:textarea'] = makeLazy(() =>
  import('../os-vendor/tailark/textarea.tsx').then(({ Textarea }) => ({
    default: () => <Textarea placeholder="Write notes..." className="w-48 h-20 bg-slate-900 border-slate-700 text-xs text-slate-100" />,
  }))
);
OS_LIVE_DEMOS['tailark:toggle'] = makeLazy(() =>
  import('../os-vendor/tailark/toggle.tsx').then(({ Toggle }) => ({
    default: () => <Toggle variant="outline" size="sm" className="text-xs">Bold</Toggle>,
  }))
);
OS_LIVE_DEMOS['tailark:toggle-group'] = makeLazy(() =>
  import('../os-vendor/tailark/toggle-group.tsx').then(({ ToggleGroup, ToggleGroupItem }) => ({
    default: () => (
      <ToggleGroup type="single" defaultValue="live" variant="outline" size="sm">
        <ToggleGroupItem value="live">Live</ToggleGroupItem>
        <ToggleGroupItem value="code">Code</ToggleGroupItem>
      </ToggleGroup>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:tooltip'] = makeLazy(() =>
  import('../os-vendor/tailark/tooltip.tsx').then(({ TooltipProvider, Tooltip, TooltipTrigger, TooltipContent }) => ({
    default: () => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200">Hover Tip</TooltipTrigger>
          <TooltipContent>Tailark Tooltip</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  }))
);

// Batch 70: spectrumui 6 items
OS_LIVE_DEMOS['spectrumui:banner-tiers'] = makeLazy(() =>
  import('../os-vendor/spectrumui/banner-tiers.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:blueprint-tiers'] = makeLazy(() =>
  import('../os-vendor/spectrumui/blueprint-tiers.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:dark-matrix'] = makeLazy(() =>
  import('../os-vendor/spectrumui/dark-matrix.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:account-access-card'] = makeLazy(() =>
  import('../os-vendor/spectrumui/account-access-card.tsx').then(({ AccountAccessCard }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.6] origin-center"><AccountAccessCard /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:ai-chat-card'] = makeLazy(() =>
  import('../os-vendor/spectrumui/ai-chat-card.tsx').then(({ AIChatCard }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.58] origin-center"><AIChatCard /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:command-search'] = makeLazy(() =>
  import('../os-vendor/spectrumui/command-search.tsx').then(({ CommandSearch }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.65] origin-center"><CommandSearch /></div>,
  }))
);

// Batch 70: 4 smoothui-mf components already copied on disk
OS_LIVE_DEMOS['smoothui:field-passport'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/field-passport/index.tsx').then(({ default: FieldPassport }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.48] origin-center">
        <FieldPassport
          brand="React Uis"
          stamps={[{ label: 'FX', details: 'Verified' }, { label: 'UI', details: 'Live' }]}
          ticket={{ airline: 'UI Air', boardTime: '10:00', departureTime: '10:30', flight: 'RU-070', from: 'SRC', gate: 'A1', passenger: 'Builder', seat: '1A', to: 'DST' }}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:shader-tint'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/shader-tint/index.tsx').then(({ default: ShaderTint }) => ({
    default: () => (
      <div className="w-60 scale-[0.78] origin-center">
        <ShaderTint
          dark
          items={[
            { id: 'sky', label: 'Sky', mark: 'S', palette: ['#0ea5e9', '#6366f1', '#22d3ee'] },
            { id: 'mint', label: 'Mint', mark: 'M', palette: ['#10b981', '#06b6d4', '#a3e635'] },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:signal-wires'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/signal-wires/index.tsx').then(({ default: SignalWires }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.55] origin-center">
        <SignalWires
          nodes={[
            { id: 'a', label: 'Input', x: 40, y: 80, active: true },
            { id: 'b', label: 'FX', x: 240, y: 80, energy: 0.8 },
          ]}
          edges={[{ from: 'a', to: 'b', active: true, pulse: 0.5 }]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:tracking-stub'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/tracking-stub/index.tsx').then(({ default: TrackingStub }) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.62] origin-center">
        <TrackingStub brand="React Uis" destination={['Live Gallery', 'Self-Hosted']} message="Delivered ✓" />
      </div>
    ),
  }))
);

// Batch 70: 11 paceui flat items
OS_LIVE_DEMOS['paceui:dot-display-dot-flow'] = makeLazy(() =>
  import('../os-vendor/paceui/dot-flow.tsx').then(({ DotFlow }) => ({
    default: () => (
      <DotFlow
        items={[
          { title: 'LIVE', frames: [[0, 6, 12, 18, 24, 30, 36]] },
          { title: 'FLOW', frames: [[1, 7, 13, 19, 25, 31, 37]] },
        ]}
      />
    ),
  }))
);
OS_LIVE_DEMOS['paceui:gsap-ai-model-selector'] = makeLazy(() =>
  import('../os-vendor/paceui/ai-model-selector.tsx').then(({ AiModelSelector }) => ({
    default: () => <div className="w-60 scale-[0.82] origin-center"><AiModelSelector /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:gsap-fillable-button'] = makeLazy(() =>
  import('../os-vendor/paceui/fillable-button.tsx').then(({ FillableButton }) => ({
    default: () => <FillableButton size="sm">Hover Fill</FillableButton>,
  }))
);
OS_LIVE_DEMOS['paceui:gsap-github-star-counter'] = makeLazy(() =>
  import('../os-vendor/paceui/github-star-counter.tsx').then(({ GithubStarCounter }) => ({
    default: () => <GithubStarCounter repo="syedareeb06/animations" defaultStar="1.2k" />,
  }))
);
OS_LIVE_DEMOS['paceui:gsap-swap'] = makeLazy(() =>
  import('../os-vendor/paceui/swap.tsx').then(({ Swap }) => {
    function Demo() {
      const [on, setOn] = useState(false);
      return (
        <button
          type="button"
          onClick={() => setOn((v) => !v)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-sky-200 cursor-pointer"
        >
          <Swap state={on ? 'on' : 'off'} effects={['opacity', 'slideUp']}>{(s) => (s === 'on' ? 'Active ✓' : 'Click to Swap')}</Swap>
        </button>
      );
    }
    return { default: Demo };
  })
);
const B70_PACEUI_GLOB = import.meta.glob('../os-vendor/paceui/*.tsx');
const B70_PACEUI_BLOCKS = [
  ['marketing-footer-1', 'footer-1.tsx', 'Footer1', 'scale-[0.3]'],
  ['marketing-footer-2', 'footer-2.tsx', 'Footer2', 'scale-[0.3]'],
  ['marketing-footer-3', 'footer-3.tsx', 'Footer3', 'scale-[0.3]'],
  ['marketing-footer-4', 'footer-4.tsx', 'Footer4', 'scale-[0.3]'],
  ['marketing-hero-1', 'hero-1.tsx', 'MarketingHero1', 'scale-[0.26]'],
  ['marketing-topbar-2', 'topbar-2.tsx', 'Topbar2', 'scale-[0.42]'],
];
for (const [key, fn, exp, sc] of B70_PACEUI_BLOCKS) {
  const loader = B70_PACEUI_GLOB[`../os-vendor/paceui/${fn}`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`paceui:${key}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m[exp] || m.default;
      return {
        default: () => (
          <div className={`w-64 max-h-40 overflow-hidden ${sc} origin-center`}>
            <div className="w-[900px]"><C /></div>
          </div>
        ),
      };
    })
  );
}

// Batch 71: 28 zero-stub smoothui-mf subfolders (incl. real upstream helpers)
const BATCH71_SMOOTHUI_MF = {
  'ai-approval-flow': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.58] origin-center"><C /></div>,
  'app-download-stack': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.65] origin-center"><C /></div>,
  'chart-dither-pattern': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.65] origin-center"><C /></div>,
  'cinder-card': (C) => <div className="w-48 max-h-40 overflow-hidden scale-[0.62] origin-center"><C src={sample3} alt="Cinder" /></div>,
  'dock': (C) => <div className="scale-[0.78] origin-center"><C /></div>,
  'emoji-reaction': (C) => <div className="scale-[0.88] origin-center"><C /></div>,
  'faq-2': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'faq-3': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'faq-4': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'favicon-search': (C) => <div className="w-60 max-h-40 overflow-hidden scale-[0.72] origin-center"><C /></div>,
  'footer-1': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'footer-2': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'footer-3': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'footer-4': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'funnel-chart': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.58] origin-center"><C /></div>,
  'github-stars-animation': (C) => <div className="scale-[0.82] origin-center"><C /></div>,
  'logo-cloud-1': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  'logo-cloud-2': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  'logo-cloud-3': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  'logo-cloud-4': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.3] origin-center"><div className="w-[820px]"><C /></div></div>,
  'power-off-slide': (C) => <div className="w-56 scale-[0.82] origin-center"><C /></div>,
  'pricing-1': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'pricing-2': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'pricing-3': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'social-selector': (C) => <div className="scale-[0.85] origin-center"><C /></div>,
  'svg-clip-mask': (C) => <div className="w-48 h-28 overflow-hidden flex items-center justify-center"><C><img src={sample6} alt="Clip" className="h-28 w-44 object-cover" /></C></div>,
  'tilt-card': (C) => <div className="w-56 max-h-40 overflow-hidden scale-[0.72] origin-center"><C /></div>,
  'video-modal': (C) => <div className="scale-[0.82] origin-center"><C /></div>,
};
for (const [name, renderFn] of Object.entries(BATCH71_SMOOTHUI_MF)) {
  const loader = SMOOTHUI_MF_GLOB[`../os-vendor/smoothui-mf/${name}/index.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// Batch 72: 24 paceui motion-* primitives + 2 smoothui-mf helpers (+26 -> under 500 remaining!)
OS_LIVE_DEMOS['paceui:motion-accordion'] = makeLazy(() =>
  import('../os-vendor/paceui/accordion.tsx').then(({ Accordion, AccordionItem, AccordionTrigger, AccordionContent }) => ({
    default: () => (
      <Accordion type="single" collapsible defaultValue="a" className="w-52 text-xs text-slate-200">
        <AccordionItem value="a">
          <AccordionTrigger>Motion Accordion</AccordionTrigger>
          <AccordionContent>Smooth spring reveal.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-ai-model-selector'] = makeLazy(() =>
  import('../os-vendor/paceui/ai-model-selector.tsx').then(({ AiModelSelector }) => ({
    default: () => <div className="w-60 scale-[0.82] origin-center"><AiModelSelector /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:motion-alert'] = makeLazy(() =>
  import('../os-vendor/paceui/alert.tsx').then(({ Alert, AlertTitle, AlertDescription }) => ({
    default: () => (
      <Alert className="w-56 scale-90 origin-center">
        <AlertTitle className="text-xs">Live Ready</AlertTitle>
        <AlertDescription className="text-[11px]">Zero external deps.</AlertDescription>
      </Alert>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-checkbox'] = makeLazy(() =>
  import('../os-vendor/paceui/checkbox.tsx').then(({ Checkbox }) => ({
    default: () => (
      <label className="flex items-center gap-2 text-xs text-slate-200">
        <Checkbox defaultChecked />
        <span>Enable motion</span>
      </label>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-collapsible'] = makeLazy(() =>
  import('../os-vendor/paceui/collapsible.tsx').then(({ Collapsible, CollapsibleTrigger, CollapsibleContent }) => ({
    default: () => (
      <Collapsible defaultOpen className="w-52 text-xs text-slate-200">
        <CollapsibleTrigger className="rounded border border-slate-700 bg-slate-900 px-3 py-1 cursor-pointer">Toggle Details</CollapsibleTrigger>
        <CollapsibleContent className="pt-2 text-slate-400">Smooth animated panel.</CollapsibleContent>
      </Collapsible>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-combobox'] = makeLazy(() =>
  import('../os-vendor/paceui/combobox.tsx').then(({ Combobox, ComboboxInput, ComboboxContent, ComboboxList, ComboboxItem }) => ({
    default: () => (
      <div className="w-48">
        <Combobox>
          <ComboboxInput placeholder="Pick kit..." />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxItem value="ui">UI Kit</ComboboxItem>
              <ComboboxItem value="fx">Motion FX</ComboboxItem>
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-context-menu'] = makeLazy(() =>
  import('../os-vendor/paceui/context-menu.tsx').then(({ ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem }) => ({
    default: () => (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-20 w-48 items-center justify-center rounded-lg border border-dashed border-slate-600 text-xs text-slate-300">
          Right click here
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Preview</ContextMenuItem>
          <ContextMenuItem>Copy Code</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-dropdown-menu'] = makeLazy(() =>
  import('../os-vendor/paceui/dropdown-menu.tsx').then(({ DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem }) => ({
    default: () => (
      <DropdownMenu>
        <DropdownMenuTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">Open Menu</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>Live View</DropdownMenuItem>
          <DropdownMenuItem>Download Zip</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-empty'] = makeLazy(() =>
  import('../os-vendor/paceui/empty.tsx').then(({ Empty, EmptyHeader, EmptyTitle, EmptyDescription }) => ({
    default: () => (
      <Empty className="w-56 scale-[0.82] origin-center p-3">
        <EmptyHeader>
          <EmptyTitle className="text-xs">No items</EmptyTitle>
          <EmptyDescription className="text-[11px]">Add your first block.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-fillable-button'] = makeLazy(() =>
  import('../os-vendor/paceui/fillable-button.tsx').then(({ FillableButton }) => ({
    default: () => <FillableButton size="sm">Fill Button</FillableButton>,
  }))
);
OS_LIVE_DEMOS['paceui:motion-hover-card'] = makeLazy(() =>
  import('../os-vendor/paceui/hover-card.tsx').then(({ HoverCard, HoverCardTrigger, HoverCardContent }) => ({
    default: () => (
      <HoverCard>
        <HoverCardTrigger className="text-xs font-medium text-sky-300 underline cursor-pointer">Hover card</HoverCardTrigger>
        <HoverCardContent className="text-xs">Motion hover card preview.</HoverCardContent>
      </HoverCard>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-menubar'] = makeLazy(() =>
  import('../os-vendor/paceui/menubar.tsx').then(({ Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem }) => ({
    default: () => (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger className="text-xs">File</MenubarTrigger>
          <MenubarContent><MenubarItem>New</MenubarItem></MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger className="text-xs">Edit</MenubarTrigger>
          <MenubarContent><MenubarItem>Copy</MenubarItem></MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-navigation-menu'] = makeLazy(() =>
  import('../os-vendor/paceui/navigation-menu.tsx').then(({ NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink }) => ({
    default: () => (
      <NavigationMenu>
        <NavigationMenuList className="flex gap-3 text-xs text-slate-200">
          <NavigationMenuItem><NavigationMenuLink href="#ui">UI</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#fx">FX</NavigationMenuLink></NavigationMenuItem>
          <NavigationMenuItem><NavigationMenuLink href="#3d">3D</NavigationMenuLink></NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-pagination'] = makeLazy(() =>
  import('../os-vendor/paceui/pagination.tsx').then(({ Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#prev" /></PaginationItem>
            <PaginationItem><PaginationLink href="#1" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#2">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationNext href="#next" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-progress'] = makeLazy(() =>
  import('../os-vendor/paceui/progress.tsx').then(({ Progress, ProgressTrack, ProgressIndicator }) => ({
    default: () => (
      <Progress value={68} className="w-48">
        <ProgressTrack><ProgressIndicator /></ProgressTrack>
      </Progress>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-radio-group'] = makeLazy(() =>
  import('../os-vendor/paceui/radio-group.tsx').then(({ RadioGroup, RadioGroupItem }) => ({
    default: () => (
      <RadioGroup defaultValue="fx" className="flex gap-4 text-xs text-slate-200">
        <label className="flex items-center gap-1.5"><RadioGroupItem value="fx" />FX</label>
        <label className="flex items-center gap-1.5"><RadioGroupItem value="ui" />UI</label>
      </RadioGroup>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-scroll-area'] = makeLazy(() =>
  import('../os-vendor/paceui/scroll-area.tsx').then(({ ScrollArea, ScrollAreaViewport, ScrollBar }) => ({
    default: () => (
      <ScrollArea className="h-24 w-48 rounded-lg border border-slate-700 bg-slate-900">
        <ScrollAreaViewport className="p-2 text-xs text-slate-300">
          {['Motion', 'Shaders', 'Charts', 'Forms', 'Modals'].map((x) => <div key={x} className="py-1">{x}</div>)}
        </ScrollAreaViewport>
        <ScrollBar />
      </ScrollArea>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-select'] = makeLazy(() =>
  import('../os-vendor/paceui/select.tsx').then(({ Select, SelectTrigger, SelectValue, SelectContent, SelectItem }) => ({
    default: () => (
      <Select defaultValue="fx">
        <SelectTrigger className="w-44 bg-slate-900 border-slate-700 text-xs text-slate-100"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem value="fx">Motion FX</SelectItem>
          <SelectItem value="ui">UI Kit</SelectItem>
        </SelectContent>
      </Select>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-sidebar'] = makeLazy(() =>
  import('../os-vendor/paceui/sidebar.tsx').then(({ Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent }) => ({
    default: () => (
      <div className="w-52 h-28 overflow-hidden rounded-lg border border-slate-700/70 scale-[0.82] origin-center">
        <Sidebar className="h-full w-full">
          <SidebarContent>
            <SidebarGroup><SidebarGroupContent className="p-2 text-xs text-sky-200">Motion Sidebar</SidebarGroupContent></SidebarGroup>
          </SidebarContent>
        </Sidebar>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-slider'] = makeLazy(() =>
  import('../os-vendor/paceui/slider.tsx').then(({ Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb }) => ({
    default: () => (
      <Slider defaultValue={[62]} className="w-48">
        <SliderControl>
          <SliderTrack><SliderIndicator /><SliderThumb /></SliderTrack>
        </SliderControl>
      </Slider>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-swap'] = makeLazy(() =>
  import('../os-vendor/paceui/swap.tsx').then(({ Swap }) => {
    function Demo() {
      const [on, setOn] = useState(false);
      return (
        <button type="button" onClick={() => setOn((v) => !v)} className="rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-xs text-sky-200 cursor-pointer">
          <Swap state={on ? 'b' : 'a'} effects={['opacity', 'blur']}>{(s) => (s === 'b' ? 'State B ✓' : 'Swap State')}</Swap>
        </button>
      );
    }
    return { default: Demo };
  })
);
OS_LIVE_DEMOS['paceui:motion-switch'] = makeLazy(() =>
  import('../os-vendor/paceui/switch.tsx').then(({ Switch }) => ({
    default: () => (
      <label className="flex items-center gap-2 text-xs text-slate-200">
        <Switch defaultChecked />
        <span>Auto-play</span>
      </label>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-tabs'] = makeLazy(() =>
  import('../os-vendor/paceui/tabs.tsx').then(({ Tabs, TabsList, TabsTrigger, TabsContent }) => ({
    default: () => (
      <Tabs defaultValue="live" className="w-52">
        <TabsList>
          <TabsTrigger value="live">Live</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="live" className="pt-2 text-xs text-slate-300">Running locally</TabsContent>
        <TabsContent value="code" className="pt-2 text-xs text-slate-300">Copy JSX/TSX</TabsContent>
      </Tabs>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:motion-tooltip'] = makeLazy(() =>
  import('../os-vendor/paceui/tooltip.tsx').then(({ TooltipProvider, Tooltip, TooltipTrigger, TooltipContent }) => ({
    default: () => (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200">Hover Tip</TooltipTrigger>
          <TooltipContent>Motion Tooltip</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    ),
  }))
);

// Batch 72: 2 smoothui-mf helpers already copied in Batch 71
OS_LIVE_DEMOS['smoothui:ai-prompt-input'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/ai-prompt-input/index.tsx').then(({ default: AIPromptInput }) => ({
    default: () => <div className="w-60 scale-[0.78] origin-center"><AIPromptInput placeholder="Ask React Uis..." /></div>,
  }))
);
OS_LIVE_DEMOS['smoothui:flow-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/flow-chart/index.tsx').then(({ FlowChartFrame }) => ({
    default: () => (
      <div className="w-60 h-28 scale-[0.82] origin-center">
        <FlowChartFrame height={100} label="Flow">
          <div className="flex h-full items-center justify-center gap-2 text-xs text-sky-200">
            <span className="rounded border border-sky-500/40 bg-sky-500/10 px-2 py-1">Source</span>
            <span>→</span>
            <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-1">Live</span>
          </div>
        </FlowChartFrame>
      </div>
    ),
  }))
);

// Batch 73: motion-primitives (6 -> 100%!), kokonutui (3), magicui (1), aceternity (1), spectrumui (6), smoothui-mf (4) (+21)
OS_LIVE_DEMOS['motion-primitives:carousel'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/carousel.tsx').then(({ Carousel, CarouselContent, CarouselItem, CarouselNavigation, CarouselIndicator }) => ({
    default: () => (
      <div className="relative w-52 scale-[0.86] origin-center">
        <Carousel>
          <CarouselContent>
            {['UI', 'FX', '3D'].map((t) => (
              <CarouselItem key={t} className="p-2">
                <div className="flex h-20 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sm font-bold text-sky-300">{t}</div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselNavigation />
          <CarouselIndicator />
        </Carousel>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:dialog'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/dialog.tsx').then(({ Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose }) => ({
    default: () => (
      <Dialog>
        <DialogTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">Open Dialog</DialogTrigger>
        <DialogContent className="max-w-xs p-4">
          <DialogHeader><DialogTitle>Motion Dialog</DialogTitle><DialogDescription>Spring animated modal.</DialogDescription></DialogHeader>
          <DialogClose />
        </DialogContent>
      </Dialog>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:morphing-dialog'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/morphing-dialog.tsx').then(({ MorphingDialog, MorphingDialogTrigger, MorphingDialogContainer, MorphingDialogContent, MorphingDialogTitle, MorphingDialogDescription, MorphingDialogClose }) => ({
    default: () => (
      <MorphingDialog>
        <MorphingDialogTrigger className="rounded-xl border border-slate-700 bg-slate-900 p-3 text-left cursor-pointer">
          <MorphingDialogTitle className="text-xs font-semibold text-sky-200">Morphing Card</MorphingDialogTitle>
          <MorphingDialogDescription className="text-[11px] text-slate-400">Click to morph</MorphingDialogDescription>
        </MorphingDialogTrigger>
        <MorphingDialogContainer>
          <MorphingDialogContent className="max-w-xs rounded-xl border border-slate-700 bg-slate-900 p-4">
            <MorphingDialogTitle className="text-sm font-semibold text-sky-200">Morphing Card</MorphingDialogTitle>
            <MorphingDialogDescription className="text-xs text-slate-300 mt-1">Smooth layoutId transition.</MorphingDialogDescription>
            <MorphingDialogClose className="text-slate-300" />
          </MorphingDialogContent>
        </MorphingDialogContainer>
      </MorphingDialog>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:morphing-popover'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/morphing-popover.tsx').then(({ MorphingPopover, MorphingPopoverTrigger, MorphingPopoverContent }) => ({
    default: () => (
      <MorphingPopover>
        <MorphingPopoverTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">
          Open Popover
        </MorphingPopoverTrigger>
        <MorphingPopoverContent className="p-3 text-xs text-slate-200 bg-slate-900 border border-slate-700 rounded-lg">
          Morphing popover ready!
        </MorphingPopoverContent>
      </MorphingPopover>
    ),
  }))
);
OS_LIVE_DEMOS['motion-primitives:toolbar-expandable'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/toolbar-expandable.tsx').then(({ default: ToolbarExpandable }) => ({
    default: () => <div className="scale-[0.72] origin-center"><ToolbarExpandable /></div>,
  }))
);
OS_LIVE_DEMOS['motion-primitives:toolbar-dynamic'] = makeLazy(() =>
  import('../os-vendor/motion-primitives/toolbar-dynamic.tsx').then(({ default: ToolbarDynamic }) => ({
    default: () => <div className="scale-[0.78] origin-center"><ToolbarDynamic /></div>,
  }))
);

OS_LIVE_DEMOS['kokonutui:ai-input-search'] = makeLazy(() =>
  import('../os-vendor/kokonutui/ai-input-search.tsx').then(({ default: AIInputSearch }) => ({
    default: () => <div className="w-60 scale-[0.76] origin-center"><AIInputSearch /></div>,
  }))
);
OS_LIVE_DEMOS['kokonutui:ai-prompt'] = makeLazy(() =>
  import('../os-vendor/kokonutui/ai-prompt.tsx').then(({ default: AIPrompt }) => ({
    default: () => <div className="w-60 scale-[0.76] origin-center"><AIPrompt /></div>,
  }))
);
OS_LIVE_DEMOS['kokonutui:morphic-navbar'] = makeLazy(() =>
  import('../os-vendor/kokonutui/morphic-navbar.tsx').then(({ default: MorphicNavbar }) => ({
    default: () => <div className="scale-[0.78] origin-center"><MorphicNavbar /></div>,
  }))
);

OS_LIVE_DEMOS['magicui:ripple-button-shader'] = makeLazy(() =>
  import('../os-vendor/magicui/ripple-button-shader.tsx').then(({ RippleButtonShader }) => ({
    default: () => <RippleButtonShader>Ripple Shader</RippleButtonShader>,
  }))
);

OS_LIVE_DEMOS['aceternity:apple-cards-carousel'] = makeLazy(() =>
  import('../os-vendor/aceternity/apple-cards-carousel.tsx').then(({ Carousel, Card }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.42] origin-center">
        <div className="w-[620px]">
          <Carousel
            items={[
              <Card key="1" index={0} card={{ category: 'FX', title: 'Live Shaders', src: sample3, content: <p>Self-hosted preview</p> }} />,
              <Card key="2" index={1} card={{ category: 'UI', title: 'Motion Kits', src: sample4, content: <p>Zero external URLs</p> }} />,
            ]}
          />
        </div>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:floating-label-customize'] = makeLazy(() =>
  import('../os-vendor/spectrumui/floating-label-customize.tsx').then(({ default: C }) => ({
    default: () => <div className="w-48 scale-[0.85] origin-center"><C /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:gradient-tiers'] = makeLazy(() =>
  import('../os-vendor/spectrumui/gradient-tiers.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center"><div className="w-[880px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:offset-tiers'] = makeLazy(() =>
  import('../os-vendor/spectrumui/offset-tiers.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center"><div className="w-[880px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:receipt-tiers'] = makeLazy(() =>
  import('../os-vendor/spectrumui/receipt-tiers.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center"><div className="w-[880px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:serif-tiers'] = makeLazy(() =>
  import('../os-vendor/spectrumui/serif-tiers.tsx').then(({ default: C }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center"><div className="w-[880px]"><C /></div></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:tree-nav'] = makeLazy(() =>
  import('../os-vendor/spectrumui/tree-nav.tsx').then(({ TreeNav }) => ({
    default: () => <div className="w-56 max-h-40 overflow-hidden scale-[0.75] origin-center"><TreeNav /></div>,
  }))
);

const BATCH73_SMOOTHUI_MF = {
  'ai-orb-face': (C) => <div className="scale-[0.82] origin-center"><C state="thinking" /></div>,
  'breakable-vinyl': (C) => <div className="w-48 max-h-40 overflow-hidden scale-[0.55] origin-center"><C cover={sample3} alt="Vinyl" spinning /></div>,
  'coverflow-carousel': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.52] origin-center"><C items={[{ id: '1', image: sample3, title: 'One' }, { id: '2', image: sample4, title: 'Two' }, { id: '3', image: sample5, title: 'Three' }]} /></div>,
  'morph-surface': (C) => <div className="scale-[0.82] origin-center"><C /></div>,
};
for (const [name, renderFn] of Object.entries(BATCH73_SMOOTHUI_MF)) {
  const loader = SMOOTHUI_MF_GLOB[`../os-vendor/smoothui-mf/${name}/index.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// Batch 74: 19 spectrumui multiple-selector-* (via cmdk shim) + 4 spectrumui + 2 smoothui-mf headers (+25)
const B74_MS_DEMOS = [
  'multiple-selector-commandprops',
  'multiple-selector-controlled',
  'multiple-selector-creatable',
  'multiple-selector-disabled',
  'multiple-selector-fixed-option',
  'multiple-selector-hide-clear-all',
  'multiple-selector-manually-controlled',
  'multiple-selector-max-selected',
  'multiple-selector-max-text-length',
  'multiple-selector-no-default-select',
  'multiple-selector-no-placeholder-when-selected',
  'multiple-selector-ref',
  'multiple-selector-with-async-search',
  'multiple-selector-with-async-search-and-creatable',
  'multiple-selector-with-async-search-and-creatable-and-group',
  'multiple-selector-with-async-search-and-onfocus',
  'multiple-selector-with-disable-options',
  'multiple-selector-with-group',
  'multiple-selector-with-sync-search',
];
const B74_SPEC_GLOB = import.meta.glob('../os-vendor/spectrumui/multiple-selector-*.tsx');
for (const name of B74_MS_DEMOS) {
  const loader = B74_SPEC_GLOB[`../os-vendor/spectrumui/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return {
        default: () => (
          <div className="w-60 max-h-40 overflow-hidden scale-[0.76] origin-center">
            <C />
          </div>
        ),
      };
    })
  );
}

OS_LIVE_DEMOS['spectrumui:command-palette'] = makeLazy(() =>
  import('../os-vendor/spectrumui/command-palette.tsx').then(({ CommandPalette }) => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer"
          >
            ⌘K Command Palette
          </button>
          <CommandPalette isOpen={open} onClose={() => setOpen(false)} />
        </div>
      );
    }
    return { default: Demo };
  })
);
OS_LIVE_DEMOS['spectrumui:dynamic-island'] = makeLazy(() =>
  import('../os-vendor/spectrumui/dynamic-island.tsx').then(({ DynamicIsland, DynamicIslandView }) => ({
    default: () => (
      <DynamicIsland compact={<span className="text-xs font-semibold text-sky-200">● Live</span>}>
        <DynamicIslandView id="main" className="text-xs text-slate-100">
          Dynamic Island Expanded
        </DynamicIslandView>
      </DynamicIsland>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:number-ticker'] = makeLazy(() =>
  import('../os-vendor/spectrumui/number-ticker.tsx').then(({ NumberTicker }) => ({
    default: () => <NumberTicker value={3170} prefix="" suffix=" live" className="text-2xl font-bold text-sky-300" />,
  }))
);
OS_LIVE_DEMOS['spectrumui:toast-stack'] = makeLazy(() =>
  import('../os-vendor/spectrumui/animated-toast-stack.tsx').then(({ AnimatedToastStack }) => ({
    default: () => (
      <div className="scale-[0.78] origin-center">
        <AnimatedToastStack
          position="top-center"
          toasts={[
            { id: '1', title: 'Deployed', description: 'Live on GitHub Pages', status: 'success' },
            { id: '2', title: 'Mirrored', description: '3,605 free items', status: 'info' },
          ]}
        />
      </div>
    ),
  }))
);

const BATCH74_SMOOTHUI_MF = {
  'header-1': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
  'header-4': (C) => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div>,
};
for (const [name, renderFn] of Object.entries(BATCH74_SMOOTHUI_MF)) {
  const loader = SMOOTHUI_MF_GLOB[`../os-vendor/smoothui-mf/${name}/index.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`smoothui:${name}`] = makeLazy(() =>
    loader().then((m) => ({
      default: () => renderFn(m.default),
    }))
  );
}

// Batch 75 QA: Fix ALL 33 runtime errors caught by headless Chromium CDP audit (33 -> 0!)
const B75_PLANS = [
  { id: 'free', name: 'Starter', tagline: 'Core FX', badge: '', cta: 'Start free', featured: false, price: { monthly: 0, yearly: 0 }, features: ['242 React Uis', 'MIT open source'] },
  { id: 'pro', name: 'Pro', tagline: 'Full gallery', badge: 'Popular', cta: 'Go Pro', featured: true, price: { monthly: 19, yearly: 15 }, features: ['3,500+ live demos', 'Zero external CDNs', 'Zip downloads'] },
  { id: 'team', name: 'Team', tagline: 'Scale fast', badge: '', cta: 'Contact', featured: false, price: { monthly: 49, yearly: 39 }, features: ['Shared kits', 'Priority updates'] },
];
const B75_GROUPS = [
  { label: 'Library', rows: [{ label: 'Live previews', hint: 'Self-hosted', values: [true, true, true] }, { label: 'Zip exports', values: [false, true, true] }] },
];
const B75_LINKS = [
  { label: 'Docs', href: '#docs' },
  { label: 'Components', href: '#components' },
  { label: 'Changelog', href: '#changelog' },
];
const B75_COL_GROUPS = [
  { title: 'Product', links: B75_LINKS },
  { title: 'Resources', links: [{ label: 'GitHub', href: '#github' }, { label: 'MIT License', href: '#license' }] },
];

// 7 spectrumui *Tiers
const B75_TIER_GLOB = import.meta.glob(['../os-vendor/spectrumui/*tiers.tsx', '../os-vendor/spectrumui/dark-matrix.tsx']);
for (const [k, extra] of [
  ['serif-tiers', { heading: 'Simple pricing', subheading: 'Pick a plan.', plans: B75_PLANS }],
  ['gradient-tiers', { heading: 'Plans', subheading: 'Scale cleanly.', plans: B75_PLANS }],
  ['blueprint-tiers', { heading: 'Pricing', subheading: 'Built for speed.', plans: B75_PLANS }],
  ['dark-matrix', { heading: 'Compare', plans: B75_PLANS, groups: B75_GROUPS }],
  ['banner-tiers', { heading: 'Tiers', plans: B75_PLANS }],
  ['offset-tiers', { heading: 'Plans', subheading: 'Zero lock-in.', plans: B75_PLANS }],
  ['receipt-tiers', { heading: 'Total', merchant: 'React Uis', plans: B75_PLANS }],
]) {
  const loader = B75_TIER_GLOB[`../os-vendor/spectrumui/${k}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${k}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return { default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center"><div className="w-[880px]"><C {...extra} /></div></div> };
    })
  );
}

// 13 spectrumui *Footers
const B75_FOOTERS = [
  ['ask-docs-footer', { brand: 'React Uis', headline: 'Ask the docs', answer: 'Every live demo runs locally with zero external dependencies.', citations: [], suggestions: ['How to copy?', 'Are demos local?'], groups: B75_COL_GROUPS }],
  ['careers-footer', { brand: 'React Uis', headline: 'Join us', roles: [{ title: 'UI Engineer', department: 'Design', location: 'Remote', type: 'Full-time' }], groups: B75_COL_GROUPS }],
  ['link-search-footer', { brand: 'React Uis', links: B75_LINKS, groups: B75_COL_GROUPS }],
  ['mega-sitemap-footer', { brand: 'React Uis', tagline: 'Self-hosted UI gallery', columns: [{ groups: [{ title: 'Library', links: B75_LINKS, seeAll: { label: 'All', href: '#all' } }] }], legal: B75_LINKS }],
  ['minimal-footer', { brand: 'React Uis', clusters: [{ title: 'Product', links: B75_LINKS }], status: 'All systems operational' }],
  ['policy-footer', { brand: 'React Uis', legalName: 'React Uis', categories: [{ id: 'core', label: 'Essential', description: 'Always active', locked: true }], legal: B75_LINKS }],
  ['region-picker-footer', { brand: 'React Uis', regions: [{ id: 'us', name: 'United States', flag: '🇺🇸', locale: 'en-US', currency: 'USD', residency: 'US', utcOffset: -5 }], groups: B75_COL_GROUPS }],
  ['release-feed-footer', { brand: 'React Uis', links: B75_LINKS, releases: [{ version: 'v7.4', date: '2026-12-26', title: '3,170 live demos', kind: 'feature' }], groups: B75_COL_GROUPS }],
  ['service-status-footer', { brand: 'React Uis', services: [{ name: 'Gallery CDN', health: 'operational', history: [1, 1, 1, 1, 1], uptime: '99.99%' }], links: B75_LINKS }],
  ['social-proof-footer', { brand: 'React Uis', stats: [{ label: 'Live demos', value: 3522, suffix: '+' }, { label: 'External deps', value: 0 }], groups: B75_COL_GROUPS }],
  ['token-stream-footer', { brand: 'React Uis', manifesto: 'Build fast with 100% self-hosted live React components.', links: B75_LINKS, groups: B75_COL_GROUPS }],
  ['trust-center-footer', { brand: 'React Uis', headline: 'Trusted locally', badges: [{ id: 'mit', label: 'MIT', scope: 'Open source', issued: '2026', href: '#license' }], groups: B75_COL_GROUPS }],
  ['wordmark-spotlight-footer', { wordmark: 'React Uis', tagline: 'Local live UI gallery', groups: B75_COL_GROUPS }],
];
const B75_FOOTER_GLOB = import.meta.glob('../os-vendor/spectrumui/*footer.tsx');
for (const [k, props] of B75_FOOTERS) {
  const loader = B75_FOOTER_GLOB[`../os-vendor/spectrumui/${k}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${k}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return { default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center"><div className="w-[880px]"><C {...props} /></div></div> };
    })
  );
}

// spectrumui:tree-nav
OS_LIVE_DEMOS['spectrumui:tree-nav'] = makeLazy(() =>
  import('../os-vendor/spectrumui/tree-nav.tsx').then(({ TreeNav }) => ({
    default: () => (
      <div className="w-52 scale-[0.85] origin-center">
        <TreeNav
          activeHref="#motion"
          items={[
            { label: 'Overview', href: '#overview' },
            { label: 'Motion', href: '#motion', badge: 'New' },
            { label: 'Shaders', href: '#shaders' },
          ]}
        />
      </div>
    ),
  }))
);

// cult-ui:feature-sticky-section (use OSSSection component, not StickySection namespace!)
OS_LIVE_DEMOS['cult-ui:feature-sticky-section'] = makeLazy(() =>
  import('../os-vendor/cult-ui/feature-sticky-section.tsx').then(({ OSSSection, defaultOSSSectionProjects }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.38] origin-center"><div className="w-[640px]"><OSSSection projects={defaultOSSSectionProjects} /></div></div>,
  }))
);

// paceui:motion-sidebar (wrap in SidebarProvider!)
OS_LIVE_DEMOS['paceui:motion-sidebar'] = makeLazy(() =>
  import('../os-vendor/paceui/sidebar.tsx').then(({ SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent }) => ({
    default: () => (
      <div className="w-52 h-28 overflow-hidden rounded-lg border border-slate-700/70 scale-[0.82] origin-center relative">
        <SidebarProvider className="min-h-0 h-full">
          <Sidebar className="static h-full w-full">
            <SidebarContent>
              <SidebarGroup><SidebarGroupContent className="p-2 text-xs text-sky-200">Motion Sidebar</SidebarGroupContent></SidebarGroup>
            </SidebarContent>
          </Sidebar>
        </SidebarProvider>
      </div>
    ),
  }))
);

// smoothui:ai-core (utility module exporting AI_STATE_MOTION, not a default component!)
OS_LIVE_DEMOS['smoothui:ai-core'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/ai-core/index.tsx').then(({ AI_STATE_MOTION }) => ({
    default: () => (
      <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-[210px]">
        {Object.keys(AI_STATE_MOTION || { idle: 1, listening: 1, thinking: 1 }).slice(0, 5).map((st) => (
          <span key={st} className="rounded-full border border-sky-500/40 bg-sky-500/10 px-2.5 py-1 text-[11px] font-medium text-sky-200">
            {st}
          </span>
        ))}
      </div>
    ),
  }))
);

// smoothui 7 missing-prop demos
OS_LIVE_DEMOS['smoothui:week-rail'] = makeLazy(() =>
  import('../os-vendor/smoothui/week-rail.tsx').then(({ default: WeekRail }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center">
        <WeekRail
          weeks={[
            [
              { date: '2026-12-20', progress: 0.9 },
              { date: '2026-12-21', progress: 0.7 },
              { date: '2026-12-22', progress: 0.85 },
              { date: '2026-12-23', progress: 0.6 },
              { date: '2026-12-24', progress: 1.0 },
              { date: '2026-12-25', progress: 0.75 },
              { date: '2026-12-26', progress: 0.92 },
            ],
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:inline-testimonials'] = makeLazy(() =>
  import('../os-vendor/smoothui/inline-testimonials.tsx').then(({ default: InlineTestimonials }) => ({
    default: () => (
      <div className="w-60 scale-[0.84] origin-center">
        <InlineTestimonials
          text="Builders love shipping with [Syed] and [Ava] on React Uis."
          testimonials={[
            { id: '1', name: 'Syed', role: 'Builder', avatar: sample3, quote: '100% self-hosted previews.' },
            { id: '2', name: 'Ava', role: 'Designer', avatar: sample4, quote: 'Zero broken links.' },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:pinned-list'] = makeLazy(() =>
  import('../os-vendor/smoothui/pinned-list.tsx').then(({ default: PinnedList }) => ({
    default: () => (
      <div className="w-56 scale-[0.8] origin-center">
        <PinnedList
          items={[
            { id: '1', title: 'Motion FX', meta: '242', pinned: true },
            { id: '2', title: 'Shaders', meta: '110', pinned: false },
            { id: '3', title: 'Charts', meta: '86', pinned: false },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:vector-editor-toolbar'] = makeLazy(() =>
  import('../os-vendor/smoothui/vector-editor-toolbar.tsx').then(({ default: VectorEditorToolbar }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <VectorEditorToolbar
          activeTool="select"
          tools={[
            { id: 'select', label: 'Select', icon: () => <span className="text-xs">↖</span> },
            { id: 'pen', label: 'Pen', icon: () => <span className="text-xs">✎</span> },
            { id: 'rect', label: 'Rect', icon: () => <span className="text-xs">□</span> },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:funnel-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/funnel-chart/index.tsx').then(({ FunnelChart }) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.65] origin-center">
        <FunnelChart
          data={[
            { label: 'Visit', value: 1000 },
            { label: 'Preview', value: 640 },
            { label: 'Copy', value: 420 },
            { label: 'Ship', value: 280 },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:dock'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/dock/index.tsx').then(({ default: Dock }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <Dock
          items={[
            { id: 'home', label: 'Home', icon: <span className="text-xs font-bold">H</span>, active: true },
            { id: 'ui', label: 'UI', icon: <span className="text-xs font-bold">U</span> },
            { id: 'fx', label: 'FX', icon: <span className="text-xs font-bold">F</span> },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:emoji-reaction'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/emoji-reaction/index.tsx').then(({ default: EmojiReaction }) => ({
    default: () => (
      <div className="scale-[0.88] origin-center">
        <EmojiReaction
          reactions={[
            { id: 'fire', emoji: '🔥', label: 'Fire', count: 24, reacted: true },
            { id: 'rocket', emoji: '🚀', label: 'Ship', count: 12 },
            { id: 'heart', emoji: '❤️', label: 'Love', count: 18 },
          ]}
        />
      </div>
    ),
  }))
);

// Batch 76: 12 bundui + 3 intentui + 3 spectrumui + 1 hextaui + 1 eldoraui (+20)
const B76_PROPERTY = {
  id: 'p1', image: sample3, price: 685000, type: 'Modern Loft',
  address: '42 Harbor View', city: 'San Francisco', postcode: '94107',
  bedrooms: 3, bathrooms: 2, sqft: 1840,
};
const B76_CART_ITEM = {
  id: 1, title: 'Studio Desk Lamp', price: '$129.00',
  variant: 'Matte Black', size: 'Standard', quantity: 1,
  image: sample4, in_stock: true,
};

OS_LIVE_DEMOS['bundui:animated-gradient-border'] = makeLazy(() =>
  import('../os-vendor/bundui/gradient-border.tsx').then(({ default: GradientBorder }) => ({
    default: () => (
      <GradientBorder className="p-4 text-xs font-semibold text-sky-200 bg-slate-950 rounded-xl">
        Animated Border
      </GradientBorder>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:image-comparison'] = makeLazy(() =>
  import('../os-vendor/bundui/image-comparison.tsx').then(({ ImageComparison, ImageComparisonImage, ImageComparisonSlider }) => ({
    default: () => (
      <ImageComparison className="w-56 h-32 rounded-xl border border-slate-700/60" enableHover>
        <ImageComparisonImage src={sample3} alt="Before" position="left" />
        <ImageComparisonImage src={sample4} alt="After" position="right" />
        <ImageComparisonSlider className="w-0.5 bg-sky-300" />
      </ImageComparison>
    ),
  }))
);
for (const k of ['magnetic-hover-effect-01', 'magnetic-hover-effect-02']) {
  OS_LIVE_DEMOS[`bundui:${k}`] = makeLazy(() =>
    import('../os-vendor/bundui/magnetic-effect.tsx').then(({ default: MagneticEffect }) => ({
      default: () => (
        <MagneticEffect>
          <button type="button" className="rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 cursor-pointer">
            Magnetic Hover
          </button>
        </MagneticEffect>
      ),
    }))
  );
}
OS_LIVE_DEMOS['bundui:meteor-shower-animation'] = makeLazy(() =>
  import('../os-vendor/bundui/meteor-shower.tsx').then(({ default: MeteorShower }) => ({
    default: () => (
      <div className="relative w-60 h-32 overflow-hidden rounded-xl border border-slate-700/60 bg-slate-950">
        <MeteorShower />
      </div>
    ),
  }))
);
for (const k of ['property-cards-01', 'property-cards-02', 'property-cards-03', 'property-cards-04']) {
  OS_LIVE_DEMOS[`bundui:${k}`] = makeLazy(() =>
    import('../os-vendor/bundui/property-card.tsx').then(({ PropertyCard }) => ({
      default: () => (
        <div className="w-60 max-h-40 overflow-hidden scale-[0.46] origin-center">
          <div className="w-[340px]"><PropertyCard property={B76_PROPERTY} /></div>
        </div>
      ),
    }))
  );
}
for (const k of ['shopping-carts-01', 'shopping-carts-02']) {
  OS_LIVE_DEMOS[`bundui:${k}`] = makeLazy(() =>
    import('../os-vendor/bundui/cart-item.tsx').then(({ CartListItem }) => ({
      default: () => (
        <div className="w-64 max-h-40 overflow-hidden scale-[0.58] origin-center">
          <div className="w-[420px]"><CartListItem item={B76_CART_ITEM} /></div>
        </div>
      ),
    }))
  );
}
OS_LIVE_DEMOS['bundui:integrations'] = makeLazy(() =>
  import('../os-vendor/bundui/logos.tsx').then(({ Lovable, ChatGPT, Gemini }) => ({
    default: () => (
      <div className="flex items-center gap-4 text-sky-200">
        {Lovable ? <Lovable className="size-7" /> : null}
        {ChatGPT ? <ChatGPT className="size-7" /> : null}
        {Gemini ? <Gemini className="size-7" /> : null}
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['intentui:snippet'] = makeLazy(() =>
  import('../os-vendor/intentui/snippet.tsx').then(({ Snippet, SnippetTabsList, SnippetTab, SnippetTabPanels, SnippetTabPanel }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center">
        <Snippet defaultSelectedKey="npm">
          <SnippetTabsList>
            <SnippetTab id="npm">npm</SnippetTab>
            <SnippetTab id="pnpm">pnpm</SnippetTab>
          </SnippetTabsList>
          <SnippetTabPanels>
            <SnippetTabPanel id="npm">npm i motion</SnippetTabPanel>
            <SnippetTabPanel id="pnpm">pnpm add motion</SnippetTabPanel>
          </SnippetTabPanels>
        </Snippet>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:tag-field'] = makeLazy(() =>
  import('../os-vendor/intentui/tag-field.tsx').then(({ TagField }) => ({
    default: () => (
      <div className="w-52 scale-[0.86] origin-center">
        <TagField aria-label="Tags" defaultValue={['React', 'Motion']} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:time-field'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/time-field.tsx'), import('../os-vendor/intentui/field.tsx')]).then(([{ TimeField, TimeInput }, { Label }]) => ({
    default: () => (
      <TimeField className="w-44">
        <Label className="text-xs text-slate-300">Start time</Label>
        <TimeInput />
      </TimeField>
    ),
  }))
);

OS_LIVE_DEMOS['hextaui:command'] = makeLazy(() =>
  import('../os-vendor/hextaui/command.tsx').then(({ Command, CommandInput, CommandList, CommandGroup, CommandItem }) => ({
    default: () => (
      <div className="w-56 rounded-lg border border-slate-700 bg-slate-900 overflow-hidden scale-90 origin-center">
        <Command>
          <CommandInput placeholder="Type a command..." />
          <CommandList>
            <CommandGroup heading="Actions">
              <CommandItem value="preview">Live Preview</CommandItem>
              <CommandItem value="copy">Copy Source</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:holographic'] = makeLazy(() =>
  import('../os-vendor/spectrumui/hologram-text.tsx').then(({ HologramText }) => ({
    default: () => <div className="scale-[0.72] origin-center"><HologramText text="REACT UIS" /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:profile-dropdown'] = makeLazy(() =>
  import('../os-vendor/spectrumui/profiledemo.tsx').then(({ default: WalletProfile }) => ({
    default: () => <div className="scale-[0.78] origin-center"><WalletProfile /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:loading-button-as-child'] = makeLazy(() =>
  import('../os-vendor/spectrumui/loading-button-as-child.tsx').then(({ default: C }) => ({
    default: () => <div className="scale-[0.9] origin-center"><C /></div>,
  }))
);

OS_LIVE_DEMOS['eldoraui:integrations'] = makeLazy(() =>
  import('../os-vendor/eldoraui/integrations.tsx').then(({ default: Integrations }) => ({
    default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.42] origin-center"><div className="w-[620px]"><Integrations /></div></div>,
  }))
);

// Batch 77: +29 unlocked by MIT package pack (@paper-design/shaders-react, cobe, simplex-noise, rough-notation, @tanstack/react-table, @number-flow/react, embla-carousel-react, input-otp, zod, react-hook-form)
OS_LIVE_DEMOS['cult-ui:ai-blob-warp'] = makeLazy(() =>
  import('../os-vendor/cult-ui/ai-blob-warp.tsx').then(({ AiBlobWarpAvatar }) => ({
    default: () => <div className="scale-[0.82] origin-center"><AiBlobWarpAvatar /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:globe'] = makeLazy(() =>
  import('../os-vendor/cult-ui/globe.tsx').then(({ DefaultShowcaseGlobe }) => ({
    default: () => <div className="w-60 h-36 overflow-hidden flex items-center justify-center scale-[0.6] origin-center"><DefaultShowcaseGlobe /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:halo-search'] = makeLazy(() =>
  import('../os-vendor/cult-ui/halo-search.tsx').then(({ HaloSearchInput }) => ({
    default: () => <div className="w-56 scale-[0.82] origin-center"><HaloSearchInput placeholder="Search React Uis..." /></div>,
  }))
);
const B77_CULT_HERO_GLOB = import.meta.glob('../os-vendor/cult-ui/hero-*.tsx');
for (const k of ['hero-color-panel', 'hero-dithering', 'hero-heatmap', 'hero-liquid-metal', 'hero-static-radial-gradient']) {
  const loader = B77_CULT_HERO_GLOB[`../os-vendor/cult-ui/${k}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`cult-ui:${k}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return { default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.26] origin-center"><div className="w-[960px]"><C /></div></div> };
    })
  );
}

OS_LIVE_DEMOS['magicui:globe'] = makeLazy(() =>
  import('../os-vendor/magicui/globe.tsx').then(({ Globe }) => ({
    default: () => <div className="relative h-36 w-52 overflow-hidden flex items-center justify-center"><Globe className="top-0" /></div>,
  }))
);
OS_LIVE_DEMOS['magicui:highlighter'] = makeLazy(() =>
  import('../os-vendor/magicui/highlighter.tsx').then(({ Highlighter }) => ({
    default: () => (
      <p className="text-sm font-medium text-slate-200 max-w-[200px] text-center leading-relaxed">
        Ship <Highlighter action="highlight" color="#0ea5e9">live demos</Highlighter> with zero external CDNs.
      </p>
    ),
  }))
);

OS_LIVE_DEMOS['aceternity:wavy-background'] = makeLazy(() =>
  import('../os-vendor/aceternity/wavy-background.tsx').then(({ WavyBackground }) => ({
    default: () => (
      <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-slate-700/60">
        <WavyBackground containerClassName="h-full w-full" className="text-xs font-bold text-white">
          Wavy Canvas
        </WavyBackground>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['aceternity:vortex'] = makeLazy(() =>
  import('../os-vendor/aceternity/vortex.tsx').then(({ Vortex }) => ({
    default: () => (
      <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-slate-700/60 bg-black">
        <Vortex containerClassName="h-full w-full" particleCount={120} className="flex items-center justify-center">
          <span className="text-xs font-bold text-sky-200">Vortex Particles</span>
        </Vortex>
      </div>
    ),
  }))
);

const B77_COSS_ITEMS = ['p-form-2', 'p-number-field-10', 'p-table-3', 'p-table-4', 'p-table-6', 'p-table-8'];
for (const name of B77_COSS_ITEMS) {
  const loader = B69_COSS_GLOB[`../os-vendor/coss/${name}.tsx`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`coss:${name}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default || m.Particle;
      const isTbl = name.includes('table');
      return {
        default: () => (
          <div className={`w-64 max-h-40 overflow-hidden ${isTbl ? 'scale-[0.42] origin-top-left' : 'scale-[0.76] origin-center'}`}>
            <div className={isTbl ? 'w-[580px]' : ''}><C /></div>
          </div>
        ),
      };
    })
  );
}

OS_LIVE_DEMOS['paceui:app-payment-1'] = makeLazy(() =>
  import('../os-vendor/paceui/payment-1.tsx').then(({ TransferPayment }) => ({
    default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.58] origin-center"><TransferPayment /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:app-payment-2'] = makeLazy(() =>
  import('../os-vendor/paceui/payment-2.tsx').then(({ PaymentWallet }) => ({
    default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.58] origin-center"><PaymentWallet /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:app-payment-4'] = makeLazy(() =>
  import('../os-vendor/paceui/payment-4.tsx').then(({ PaymentStatus }) => ({
    default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.58] origin-center"><PaymentStatus /></div>,
  }))
);
for (const k of ['gsap-ai-model-ability-selector', 'motion-ai-model-ability-selector']) {
  OS_LIVE_DEMOS[`paceui:${k}`] = makeLazy(() =>
    import('../os-vendor/paceui/ai-model-ability-selector.tsx').then(({ AiModelAbilitySelector }) => ({
      default: () => <div className="w-60 scale-[0.8] origin-center"><AiModelAbilitySelector /></div>,
    }))
  );
}
OS_LIVE_DEMOS['paceui:motion-input-otp'] = makeLazy(() =>
  import('../os-vendor/paceui/input-otp.tsx').then(({ InputOTP, InputOTPGroup, InputOTPSlot }) => ({
    default: () => (
      <InputOTP maxLength={4} defaultValue="2026">
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>
      </InputOTP>
    ),
  }))
);

OS_LIVE_DEMOS['intentui:carousel'] = makeLazy(() =>
  import('../os-vendor/intentui/carousel.tsx').then(({ Carousel, CarouselContent, CarouselItem, CarouselHandler }) => ({
    default: () => (
      <div className="w-52 scale-[0.82] origin-center">
        <Carousel>
          <CarouselContent>
            {['UI', 'FX', '3D'].map((t) => (
              <CarouselItem key={t}><div className="flex h-20 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-sm font-bold text-sky-300">{t}</div></CarouselItem>
            ))}
          </CarouselContent>
          <CarouselHandler />
        </Carousel>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:input-otp'] = makeLazy(() =>
  import('../os-vendor/intentui/input-otp.tsx').then(({ InputOTP, InputOTPControl, InputOTPGroup, InputOTPSlot }) => ({
    default: () => (
      <InputOTP maxLength={4} defaultValue="7700">
        <InputOTPControl>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
          </InputOTPGroup>
        </InputOTPControl>
      </InputOTP>
    ),
  }))
);

OS_LIVE_DEMOS['tailark:carousel'] = makeLazy(() =>
  import('../os-vendor/tailark/carousel.tsx').then(({ Carousel, CarouselContent, CarouselItem }) => ({
    default: () => (
      <div className="w-52 scale-[0.82] origin-center">
        <Carousel>
          <CarouselContent>
            {['One', 'Two', 'Three'].map((t) => (
              <CarouselItem key={t}><div className="flex h-20 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-xs font-bold text-sky-300">{t}</div></CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['hextaui:data-table'] = makeLazy(() =>
  import('../os-vendor/hextaui/data-table.tsx').then(({ DataTable, DataTableContent, useDataTable }) => {
    const dtData = [
      { id: '1', kit: 'React Uis', status: 'Live' },
      { id: '2', kit: 'SmoothUI', status: 'Live' },
    ];
    const dtCols = [
      { accessorKey: 'kit', header: 'Kit' },
      { accessorKey: 'status', header: 'Status' },
    ];
    function Demo() {
      const table = useDataTable({ data: dtData, columns: dtCols });
      return (
        <div className="w-64 max-h-40 overflow-hidden scale-[0.58] origin-center">
          <DataTable table={table}><DataTableContent /></DataTable>
        </div>
      );
    }
    return { default: Demo };
  })
);

OS_LIVE_DEMOS['spectrumui:newsletter-footer'] = makeLazy(() =>
  import('../os-vendor/spectrumui/newsletter-footer.tsx').then(({ NewsletterFooter }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.28] origin-center">
        <div className="w-[880px]">
          <NewsletterFooter brand="React Uis" groups={B75_COL_GROUPS} />
        </div>
      </div>
    ),
  }))
);

// Batch 78: +25 unlocked by MIT pack (vaul, react-day-picker, @tanstack/react-form, @radix-ui/*, react-resizable-panels, jotai, sonner)
OS_LIVE_DEMOS['paceui:motion-calendar'] = makeLazy(() =>
  import('../os-vendor/paceui/calendar.tsx').then(({ Calendar }) => ({
    default: () => <div className="scale-[0.68] origin-center"><Calendar mode="single" /></div>,
  }))
);
const B78_FORM_ITEMS = [
  ['form-checkbox', 'form-checkbox.tsx', 'FormCheckbox', { label: 'Enable FX' }, true],
  ['form-input', 'form-input.tsx', 'FormInput', { label: 'Project', placeholder: 'React Uis' }, ''],
  ['form-password', 'form-password.tsx', 'FormPassword', { label: 'Password', placeholder: '••••••' }, ''],
  ['form-select', 'form-select.tsx', 'FormSelect', { label: 'Stack', options: [{ label: 'React', value: 'react' }, { label: 'Vite', value: 'vite' }] }, 'react'],
  ['form-switch', 'form-switch.tsx', 'FormSwitch', { label: 'Auto-play' }, true],
  ['form-textarea', 'form-textarea.tsx', 'FormTextarea', { label: 'Notes', placeholder: 'Zero deps...' }, ''],
];
const B78_PACE_FORM_GLOB = import.meta.glob('../os-vendor/paceui/form-*.tsx');
for (const [key, fn, exp, extra, defVal] of B78_FORM_ITEMS) {
  const loader = B78_PACE_FORM_GLOB[`../os-vendor/paceui/${fn}`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`paceui:${key}`] = makeLazy(() =>
    Promise.all([loader(), import('@tanstack/react-form')]).then(([m, { useForm }]) => {
      const C = m[exp];
      function Demo() {
        const form = useForm({ defaultValues: { val: defVal } });
        return (
          <div className="w-52 scale-[0.84] origin-center">
            <C form={form} name="val" {...extra} />
          </div>
        );
      }
      return { default: Demo };
    })
  );
}
OS_LIVE_DEMOS['paceui:form-error'] = makeLazy(() =>
  Promise.all([import('../os-vendor/paceui/form-error.tsx'), import('@tanstack/react-form')]).then(([{ FormError }, { useForm }]) => {
    function Demo() {
      const form = useForm({
        defaultValues: { val: '' },
        validators: { onMount: () => ({ fields: { val: 'This field is required' } }) },
      });
      return <div className="w-52 text-center"><FormError form={form} name="val" /></div>;
    }
    return { default: Demo };
  })
);

OS_LIVE_DEMOS['hextaui:calendar'] = makeLazy(() =>
  import('../os-vendor/hextaui/calendar.tsx').then(({ Calendar }) => ({
    default: () => <div className="scale-[0.68] origin-center"><Calendar mode="single" /></div>,
  }))
);
OS_LIVE_DEMOS['hextaui:date-picker'] = makeLazy(() =>
  import('../os-vendor/hextaui/date-picker.tsx').then(({ DatePicker }) => ({
    default: () => <div className="w-48 scale-[0.88] origin-center"><DatePicker /></div>,
  }))
);
OS_LIVE_DEMOS['hextaui:resizable'] = makeLazy(() =>
  import('../os-vendor/hextaui/resizable.tsx').then(({ ResizablePanelGroup, ResizablePanel, ResizableHandle }) => ({
    default: () => (
      <div className="h-24 w-56 overflow-hidden rounded-lg border border-slate-700 bg-slate-900">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center text-xs text-sky-200">Left</div></ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={50}><div className="flex h-full items-center justify-center text-xs text-emerald-200">Right</div></ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['cult-ui:family-drawer'] = makeLazy(() =>
  import('../os-vendor/cult-ui/family-drawer.tsx').then(({ FamilyDrawerRoot, FamilyDrawerTrigger, FamilyDrawerPortal, FamilyDrawerOverlay, FamilyDrawerContent, FamilyDrawerAnimatedWrapper }) => ({
    default: () => (
      <FamilyDrawerRoot>
        <FamilyDrawerTrigger className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">Open Family Drawer</FamilyDrawerTrigger>
        <FamilyDrawerPortal>
          <FamilyDrawerOverlay />
          <FamilyDrawerContent>
            <FamilyDrawerAnimatedWrapper><p className="p-4 text-xs text-slate-200">Animated Family Drawer</p></FamilyDrawerAnimatedWrapper>
          </FamilyDrawerContent>
        </FamilyDrawerPortal>
      </FamilyDrawerRoot>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:shader-lens-blur'] = makeLazy(() =>
  import('../os-vendor/cult-ui/shader-lens-blur.tsx').then(({ default: ShaderLensBlur }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-xl border border-slate-700/60 scale-[0.82] origin-center">
        <ShaderLensBlur />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:halo-toast'] = makeLazy(() =>
  import('../os-vendor/cult-ui/halo-toast.tsx').then(({ PolishedToastSurface }) => ({
    default: () => (
      <div className="scale-[0.85] origin-center">
        <PolishedToastSurface title="Saved locally" description="Zero external CDNs." variant="success" />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['kokonutui:smooth-drawer'] = makeLazy(() =>
  import('../os-vendor/kokonutui/smooth-drawer.tsx').then(({ default: SmoothDrawer }) => ({
    default: () => <div className="scale-[0.82] origin-center"><SmoothDrawer /></div>,
  }))
);

OS_LIVE_DEMOS['magicui:bento-grid'] = makeLazy(() =>
  import('../os-vendor/magicui/bento-grid.tsx').then(({ BentoGrid, BentoCard }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.44] origin-center">
        <div className="w-[560px]">
          <BentoGrid className="grid-cols-2 auto-rows-[8rem]">
            <BentoCard name="Live FX" description="Self-hosted" href="#fx" cta="View" className="col-span-1" background={<div className="h-full w-full bg-slate-900" />} Icon={() => <span>✦</span>} />
            <BentoCard name="UI Kits" description="Zero CDNs" href="#ui" cta="View" className="col-span-1" background={<div className="h-full w-full bg-slate-900" />} Icon={() => <span>◆</span>} />
          </BentoGrid>
        </div>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['magicui:file-tree'] = makeLazy(() =>
  import('../os-vendor/magicui/file-tree.tsx').then(({ Tree, Folder, File }) => ({
    default: () => (
      <div className="w-48 h-28 overflow-hidden rounded-lg border border-slate-700 bg-slate-900 p-2 text-xs text-slate-200">
        <Tree initialExpandedItems={['1']}>
          <Folder element="src" value="1">
            <File value="2">App.jsx</File>
            <File value="3">main.jsx</File>
          </Folder>
        </Tree>
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['aceternity:label'] = makeLazy(() =>
  import('../os-vendor/aceternity/label.tsx').then(({ Label }) => ({
    default: () => <Label className="text-sm text-sky-200">Aceternity Label</Label>,
  }))
);
OS_LIVE_DEMOS['tailark:label'] = makeLazy(() =>
  import('../os-vendor/tailark/label.tsx').then(({ Label }) => ({
    default: () => <Label className="text-sm text-sky-200">Tailark Label</Label>,
  }))
);

OS_LIVE_DEMOS['intentui:toast'] = makeLazy(() =>
  Promise.all([import('../os-vendor/intentui/toast.tsx'), import('sonner')]).then(([{ Toast }, { toast }]) => ({
    default: () => (
      <div className="flex flex-col items-center gap-2">
        <button type="button" onClick={() => toast.success('IntentUI Toast ✓')} className="rounded-lg border border-sky-500/40 bg-sky-500/15 px-3 py-1.5 text-xs text-sky-200 cursor-pointer">
          Trigger Toast
        </button>
        <Toast />
      </div>
    ),
  }))
);

OS_LIVE_DEMOS['spectrumui:accordion-dependencies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/accordion.tsx').then(({ Accordion, AccordionItem, AccordionTrigger, AccordionContent }) => ({
    default: () => (
      <Accordion type="single" collapsible defaultValue="a" className="w-52 text-xs text-slate-200">
        <AccordionItem value="a">
          <AccordionTrigger>SpectrumUI</AccordionTrigger>
          <AccordionContent>Radix accordion live.</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  }))
);
const B78_SPEC_FORM_GLOB = import.meta.glob(['../os-vendor/spectrumui/autosize-textarea-customize.tsx','../os-vendor/spectrumui/autosize-textarea-form.tsx','../os-vendor/spectrumui/floating-label-input-form.tsx','../os-vendor/spectrumui/multiple-selector-with-form.tsx']);
for (const [k, fn] of [
  ['autosize-textarea-customize', 'autosize-textarea-customize.tsx'],
  ['autosize-textarea-form', 'autosize-textarea-form.tsx'],
  ['floating-label-form', 'floating-label-input-form.tsx'],
  ['multiple-selector-with-form', 'multiple-selector-with-form.tsx'],
]) {
  const loader = B78_SPEC_FORM_GLOB[`../os-vendor/spectrumui/${fn}`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${k}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return { default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.72] origin-center"><C /></div> };
    })
  );
}

// Batch 79: kibo-ui subfolders, spectrumui sliders/progress/modal, aceternity/magicui/cult-ui/eldoraui/kokonutui/tailark/coss/diceui/paceui
OS_LIVE_DEMOS['kibo-ui:spinner'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/spinner.tsx').then(({ Spinner }) => ({
    default: () => <div className="flex items-center gap-4 text-sky-400"><Spinner variant="default" /><Spinner variant="circle" /><Spinner variant="ring" /><Spinner variant="bars" /></div>,
  }))
);
OS_LIVE_DEMOS['kibo-ui:marquee'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/marquee.tsx').then(({ Marquee, MarqueeContent, MarqueeItem, MarqueeFade }) => ({
    default: () => (
      <div className="w-60 overflow-hidden">
        <Marquee>
          <MarqueeFade side="left" />
          <MarqueeFade side="right" />
          <MarqueeContent>
            {['React Uis', 'Kibo', 'Motion', 'Tailwind', 'Vite'].map((t) => (
              <MarqueeItem key={t} className="mx-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200">{t}</MarqueeItem>
            ))}
          </MarqueeContent>
        </Marquee>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:dropzone'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/dropzone.tsx').then(({ Dropzone, DropzoneEmptyState, DropzoneContent }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center">
        <Dropzone onDrop={() => {}}><DropzoneEmptyState /><DropzoneContent /></Dropzone>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:qr-code'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/qr-code.tsx').then(({ QRCode }) => ({
    default: () => <div className="w-24 h-24 rounded-lg bg-white p-2"><QRCode data="https://syedareeb06.github.io/animations/" /></div>,
  }))
);
OS_LIVE_DEMOS['kibo-ui:credit-card'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/credit-card.tsx').then(({ CreditCard, CreditCardFront, CreditCardChip, CreditCardName, CreditCardServiceProvider, CreditCardLogo }) => ({
    default: () => (
      <div className="scale-[0.58] origin-center">
        <CreditCard>
          <CreditCardFront className="bg-gradient-to-br from-slate-800 to-slate-950 text-white">
            <CreditCardLogo><span className="text-xs font-semibold">React Uis</span></CreditCardLogo>
            <CreditCardChip />
            <CreditCardName>Areeb Affan</CreditCardName>
            <CreditCardServiceProvider type="Visa" />
          </CreditCardFront>
        </CreditCard>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:color-picker'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/color-picker.tsx').then(({ ColorPicker, ColorPickerSelection, ColorPickerHue, ColorPickerAlpha, ColorPickerOutput, ColorPickerFormat }) => ({
    default: () => (
      <div className="w-56 h-40 scale-[0.72] origin-center">
        <ColorPicker defaultValue="#38bdf8" className="gap-2 rounded-lg border border-white/10 bg-slate-900 p-2">
          <ColorPickerSelection className="h-16" />
          <ColorPickerHue />
          <ColorPickerAlpha />
          <div className="flex items-center gap-1"><ColorPickerOutput /><ColorPickerFormat /></div>
        </ColorPicker>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:choicebox'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/choicebox.tsx').then(({ Choicebox, ChoiceboxItem, ChoiceboxItemHeader, ChoiceboxItemTitle, ChoiceboxItemDescription, ChoiceboxIndicator }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center">
        <Choicebox defaultValue="pro">
          <ChoiceboxItem value="pro">
            <ChoiceboxItemHeader><ChoiceboxItemTitle>Pro Kit</ChoiceboxItemTitle><ChoiceboxItemDescription>All live demos</ChoiceboxItemDescription></ChoiceboxItemHeader>
            <ChoiceboxIndicator />
          </ChoiceboxItem>
          <ChoiceboxItem value="free">
            <ChoiceboxItemHeader><ChoiceboxItemTitle>Open Source</ChoiceboxItemTitle><ChoiceboxItemDescription>MIT components</ChoiceboxItemDescription></ChoiceboxItemHeader>
            <ChoiceboxIndicator />
          </ChoiceboxItem>
        </Choicebox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:glimpse'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/glimpse.tsx').then(({ Glimpse, GlimpseTrigger, GlimpseContent, GlimpseTitle, GlimpseDescription, GlimpseImage }) => ({
    default: () => (
      <Glimpse>
        <GlimpseTrigger asChild><span className="cursor-pointer rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-100 underline decoration-sky-400">Hover preview</span></GlimpseTrigger>
        <GlimpseContent className="w-56"><GlimpseImage src={sample3} alt="preview" /><GlimpseTitle>React Uis</GlimpseTitle><GlimpseDescription>Live self-hosted preview card.</GlimpseDescription></GlimpseContent>
      </Glimpse>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:image-zoom'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/image-zoom.tsx').then(({ ImageZoom }) => ({
    default: () => <div className="w-28 h-20 overflow-hidden rounded-lg"><ImageZoom><img src={sample3} alt="Zoomable" className="w-28 h-20 object-cover rounded-lg" /></ImageZoom></div>,
  }))
);
OS_LIVE_DEMOS['kibo-ui:image-crop'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/image-crop.tsx').then(({ ImageCrop, ImageCropContent }) => ({
    default: () => (
      <div className="w-40 max-h-32 overflow-hidden rounded-lg scale-[0.82] origin-center">
        <ImageCrop aspect={1} file={new File([], 'sample.jpg')}>
          <img src={sample3} alt="Crop" className="w-36 h-24 object-cover rounded" />
        </ImageCrop>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:mini-calendar'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/mini-calendar.tsx').then(({ MiniCalendar, MiniCalendarNavigation, MiniCalendarDays, MiniCalendarDay }) => ({
    default: () => (
      <div className="scale-[0.78] origin-center">
        <MiniCalendar>
          <MiniCalendarNavigation direction="prev" />
          <MiniCalendarDays>{(date) => <MiniCalendarDay date={date} key={date.toISOString()} />}</MiniCalendarDays>
          <MiniCalendarNavigation direction="next" />
        </MiniCalendar>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:dialog-stack'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/dialog-stack.tsx').then(({ DialogStack, DialogStackTrigger, DialogStackOverlay, DialogStackBody, DialogStackContent, DialogStackHeader, DialogStackTitle }) => ({
    default: () => (
      <DialogStack>
        <DialogStackTrigger className="rounded-lg border border-sky-400/40 bg-sky-500/20 px-3 py-1.5 text-xs text-sky-200">Open stacked dialog</DialogStackTrigger>
        <DialogStackOverlay />
        <DialogStackBody>
          <DialogStackContent><DialogStackHeader><DialogStackTitle>Stacked Step 1</DialogStackTitle></DialogStackHeader></DialogStackContent>
        </DialogStackBody>
      </DialogStack>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:calendar'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/calendar.tsx').then(({ CalendarProvider, CalendarDate, CalendarDatePicker, CalendarMonthPicker, CalendarYearPicker, CalendarDatePagination, CalendarHeader, CalendarBody, CalendarItem }) => ({
    default: () => (
      <div className="w-[340px] scale-[0.58] origin-center rounded-lg border border-white/10 bg-slate-950 p-2 text-slate-100">
        <CalendarProvider>
          <CalendarDate>
            <CalendarDatePicker><CalendarMonthPicker /><CalendarYearPicker start={2024} end={2027} /></CalendarDatePicker>
            <CalendarDatePagination />
          </CalendarDate>
          <CalendarHeader />
          <CalendarBody features={[{ id: '1', name: 'Launch', startAt: new Date(), endAt: new Date(), status: { id: 's1', name: 'Live', color: '#38bdf8' } }]}>
            {({ feature }) => <CalendarItem key={feature.id} feature={feature} />}
          </CalendarBody>
        </CalendarProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:kanban'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/kanban.tsx').then(({ KanbanProvider, KanbanBoard, KanbanHeader, KanbanCards, KanbanCard }) => ({
    default: () => {
      const cols = [{ id: 'todo', name: 'Queued' }, { id: 'done', name: 'Live' }];
      const data = [{ id: '1', name: 'Batch 79', column: 'todo' }, { id: '2', name: 'Batch 78', column: 'done' }];
      return (
        <div className="w-64 max-h-36 overflow-hidden scale-[0.62] origin-center">
          <KanbanProvider columns={cols} data={data} onDataChange={() => {}}>
            {(col) => (
              <KanbanBoard id={col.id} key={col.id}>
                <KanbanHeader>{col.name}</KanbanHeader>
                <KanbanCards id={col.id}>{(item) => <KanbanCard id={item.id} name={item.name} column={item.column} key={item.id}>{item.name}</KanbanCard>}</KanbanCards>
              </KanbanBoard>
            )}
          </KanbanProvider>
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['kibo-ui:list'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/list.tsx').then(({ ListProvider, ListGroup, ListHeader, ListItems, ListItem }) => ({
    default: () => (
      <div className="w-56 scale-[0.78] origin-center">
        <ListProvider onDragEnd={() => {}}>
          <ListGroup id="live">
            <ListHeader name="Live Demos" color="#38bdf8" />
            <ListItems>
              <ListItem id="1" name="Motion" index={0} parent="live" />
              <ListItem id="2" name="Shaders" index={1} parent="live" />
            </ListItems>
          </ListGroup>
        </ListProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:stories'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/stories.tsx').then(({ Stories, StoriesContent, Story, StoryImage, StoryOverlay, StoryTitle }) => ({
    default: () => (
      <div className="w-56 scale-[0.78] origin-center">
        <Stories>
          <StoriesContent>
            {['UI', 'FX'].map((t) => (
              <Story key={t} className="w-20 h-28">
                <StoryImage src={sample3} alt={t} />
                <StoryOverlay />
                <StoryTitle>{t}</StoryTitle>
              </Story>
            ))}
          </StoriesContent>
        </Stories>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:reel'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/reel.tsx').then(({ Reel, ReelContent, ReelItem, ReelImage, ReelProgress }) => ({
    default: () => (
      <div className="w-28 h-36 overflow-hidden rounded-lg">
        <Reel data={[{ id: '1', type: 'image', src: sample3, duration: 4, alt: 'Reel' }]}>
          <ReelProgress />
          <ReelContent>{(item) => <ReelItem key={item.id}><ReelImage src={item.src} alt={item.alt} /></ReelItem>}</ReelContent>
        </Reel>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:table'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/table.tsx').then(({ TableProvider, TableHeader, TableHeaderGroup, TableHead, TableBody, TableRow, TableCell }) => ({
    default: () => (
      <div className="w-60 scale-[0.72] origin-center">
        <TableProvider
          columns={[{ accessorKey: 'name', header: 'Kit' }, { accessorKey: 'status', header: 'State' }]}
          data={[{ name: 'Kibo UI', status: 'Live' }, { name: 'React Uis', status: 'Live' }]}
        >
          <TableHeader>{({ headerGroup }) => <TableHeaderGroup headerGroup={headerGroup} key={headerGroup.id}>{({ header }) => <TableHead header={header} key={header.id} />}</TableHeaderGroup>}</TableHeader>
          <TableBody>{({ row }) => <TableRow row={row} key={row.id}>{({ cell }) => <TableCell cell={cell} key={cell.id} />}</TableRow>}</TableBody>
        </TableProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:gantt'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/gantt.tsx').then(({ GanttProvider, GanttSidebar, GanttSidebarGroup, GanttSidebarItem, GanttTimeline, GanttHeader, GanttFeatureList, GanttFeatureListGroup, GanttFeatureItem }) => {
    const start = new Date();
    const end = new Date(Date.now() + 7 * 86400000);
    const feat = { id: 'f1', name: 'Batch 79', startAt: start, endAt: end, status: { id: 's1', name: 'Live', color: '#38bdf8' } };
    return {
      default: () => (
        <div className="w-[380px] h-40 overflow-hidden scale-[0.58] origin-center rounded-lg border border-white/10 bg-slate-950">
          <GanttProvider range="monthly" zoom={80}>
            <GanttSidebar><GanttSidebarGroup name="Releases"><GanttSidebarItem feature={feat} /></GanttSidebarGroup></GanttSidebar>
            <GanttTimeline><GanttHeader /><GanttFeatureList><GanttFeatureListGroup><GanttFeatureItem {...feat} /></GanttFeatureListGroup></GanttFeatureList></GanttTimeline>
          </GanttProvider>
        </div>
      ),
    };
  })
);

// SpectrumUI sliders, progress, responsive modals
const B79_SPEC_GLOB = import.meta.glob([
  '../os-vendor/spectrumui/dual-range-slider-single.tsx',
  '../os-vendor/spectrumui/dual-range-slider-custom-label.tsx',
  '../os-vendor/spectrumui/dual-range-slider-label-position.tsx',
  '../os-vendor/spectrumui/progress-with-value-demo.tsx',
  '../os-vendor/spectrumui/progress-with-value-label.tsx',
  '../os-vendor/spectrumui/progress-with-value-position.tsx',
  '../os-vendor/spectrumui/responsive-modal-demo.tsx',
  '../os-vendor/spectrumui/responsive-modal-side.tsx',
]);
for (const [key, fn] of [
  ['dual-range-slider-single', 'dual-range-slider-single.tsx'],
  ['dual-range-slider-custom-label', 'dual-range-slider-custom-label.tsx'],
  ['dual-range-slider-label-position', 'dual-range-slider-label-position.tsx'],
  ['progress-with-value-demo', 'progress-with-value-demo.tsx'],
  ['custom-label', 'progress-with-value-label.tsx'],
  ['progress-with-value-position', 'progress-with-value-position.tsx'],
  ['responsive-modal-demo', 'responsive-modal-demo.tsx'],
  ['responsive-modal-side', 'responsive-modal-side.tsx'],
]) {
  const loader = B79_SPEC_GLOB[`../os-vendor/spectrumui/${fn}`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${key}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return { default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.76] origin-center"><C /></div> };
    })
  );
}
OS_LIVE_DEMOS['spectrumui:dual-range-slider-dependecies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/dual-range-slider-dependecies.tsx').then(({ DualRangeSlider }) => ({
    default: () => <div className="w-48"><DualRangeSlider label={(v) => v} defaultValue={[25, 75]} min={0} max={100} step={1} /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:progress-with-value-dependencies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/progress-with-value-dependencies.tsx').then(({ ProgressWithValue }) => ({
    default: () => <div className="w-48"><ProgressWithValue value={68} position="follow" /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:responsive-modal-dependencies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/responsive-modal-dependencies.tsx').then(({ ResponsiveModal, ResponsiveModalTrigger, ResponsiveModalContent, ResponsiveModalHeader, ResponsiveModalTitle }) => ({
    default: () => (
      <ResponsiveModal>
        <ResponsiveModalTrigger className="rounded-lg border border-sky-400/40 bg-sky-500/20 px-3 py-1.5 text-xs text-sky-200">Open modal</ResponsiveModalTrigger>
        <ResponsiveModalContent><ResponsiveModalHeader><ResponsiveModalTitle>Responsive Modal</ResponsiveModalTitle></ResponsiveModalHeader></ResponsiveModalContent>
      </ResponsiveModal>
    ),
  }))
);

// Cross-registry unlocked items
OS_LIVE_DEMOS['magicui:confetti'] = makeLazy(() =>
  import('../os-vendor/magicui/confetti.tsx').then(({ ConfettiButton }) => ({
    default: () => <ConfettiButton className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-xs px-4 py-2 rounded-lg">Launch Confetti</ConfettiButton>,
  }))
);
OS_LIVE_DEMOS['magicui:dotted-map'] = makeLazy(() =>
  import('../os-vendor/magicui/dotted-map.tsx').then(({ DottedMap }) => ({
    default: () => <div className="w-60 h-32 overflow-hidden"><DottedMap dotRadius={0.35} /></div>,
  }))
);
OS_LIVE_DEMOS['aceternity:file-upload'] = makeLazy(() =>
  import('../os-vendor/aceternity/file-upload.tsx').then(({ FileUpload }) => ({
    default: () => <div className="w-64 h-40 overflow-hidden scale-[0.58] origin-center"><FileUpload onChange={() => {}} /></div>,
  }))
);
OS_LIVE_DEMOS['aceternity:code-block'] = makeLazy(() =>
  import('../os-vendor/aceternity/code-block.tsx').then(({ CodeBlock }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.65] origin-center">
        <CodeBlock language="tsx" filename="App.tsx" code={`export function App() {\n  return <h1>React Uis</h1>;\n}`} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['aceternity:cards-demo-3'] = makeLazy(() =>
  import('../os-vendor/aceternity/cards-demo-3.tsx').then((m) => {
    const C = m.default || m.CardDemo;
    return { default: () => <div className="scale-[0.52] origin-center"><C /></div> };
  })
);
OS_LIVE_DEMOS['aceternity:sparkles'] = makeLazy(() =>
  import('../os-vendor/aceternity/sparkles.tsx').then(({ SparklesCore }) => ({
    default: () => <div className="relative w-60 h-36 bg-slate-950 rounded-lg overflow-hidden"><SparklesCore background="transparent" minSize={0.6} maxSize={1.4} particleDensity={80} className="w-full h-full" particleColor="#38bdf8" /></div>,
  }))
);
OS_LIVE_DEMOS['aceternity:link-preview'] = makeLazy(() =>
  import('../os-vendor/aceternity/link-preview.tsx').then(({ LinkPreview }) => ({
    default: () => (
      <div className="text-xs text-slate-300">
        Explore <LinkPreview url="https://syedareeb06.github.io/animations/" isStatic imageSrc={sample3} className="font-semibold text-sky-400 underline">React Uis</LinkPreview> live.
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['aceternity:world-map'] = makeLazy(() =>
  import('../os-vendor/aceternity/world-map.tsx').then((m) => {
    const C = m.default || m.WorldMap;
    return { default: () => <div className="w-64 h-36 overflow-hidden"><C dots={[{ start: { lat: 28.6, lng: 77.2 }, end: { lat: 51.5, lng: -0.1 } }]} /></div> };
  })
);
OS_LIVE_DEMOS['aceternity:cover'] = makeLazy(() =>
  import('../os-vendor/aceternity/cover.tsx').then(({ Cover }) => ({
    default: () => <div className="text-sm font-bold text-white">Ship <Cover>warp speed</Cover></div>,
  }))
);
OS_LIVE_DEMOS['aceternity:compare'] = makeLazy(() =>
  import('../os-vendor/aceternity/compare.tsx').then(({ Compare }) => ({
    default: () => <div className="w-48 h-28 overflow-hidden rounded-lg"><Compare firstImage={sample3} secondImage={sample3} className="h-28 w-48" slideMode="hover" /></div>,
  }))
);
OS_LIVE_DEMOS['aceternity:3d-globe'] = makeLazy(() =>
  import('../os-vendor/aceternity/3d-globe.tsx').then((m) => {
    const C = m.default || m.Globe3D;
    return { default: () => <div className="w-48 h-40 overflow-hidden"><C markers={[]} /></div> };
  })
);
OS_LIVE_DEMOS['cult-ui:fluted-glass'] = makeLazy(() =>
  import('../os-vendor/cult-ui/fluted-glass.tsx').then(({ FlutedGlass }) => ({
    default: () => <div className="w-52 h-32 rounded-lg overflow-hidden"><FlutedGlass image={sample3} className="w-full h-full" /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:prompt-composer'] = makeLazy(() =>
  import('../os-vendor/cult-ui/prompt-composer.tsx').then(({ PromptComposer, PromptTextarea }) => ({
    default: () => <div className="w-60 scale-[0.78] origin-center"><PromptComposer onSubmit={() => {}}><PromptTextarea placeholder="Ask React Uis..." /></PromptComposer></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:tweet-grid'] = makeLazy(() =>
  import('../os-vendor/cult-ui/tweet-grid.tsx').then(({ TweetGrid }) => ({
    default: () => (
      <div className="w-[520px] max-h-40 overflow-hidden scale-[0.46] origin-center">
        <TweetGrid tweets={['101', '102', '103']} columns={3} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:toolbar-expandable'] = makeLazy(() =>
  import('../os-vendor/cult-ui/toolbar-expandable.tsx').then((m) => {
    const C = m.default || m.ToolbarExpandable;
    return { default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.65] origin-center"><C steps={[{ id: 1, title: 'Design', description: 'Pick components', content: '3,200+ live' }, { id: 2, title: 'Ship', description: 'Zero lock-in', content: 'MIT licensed' }]} /></div> };
  })
);
OS_LIVE_DEMOS['eldoraui:orbit-rotation'] = makeLazy(() =>
  import('../os-vendor/eldoraui/orbit-rotation.tsx').then(({ OrbitRotation }) => ({
    default: () => <div className="w-44 h-40 scale-[0.58] origin-center flex items-center justify-center"><OrbitRotation /></div>,
  }))
);
OS_LIVE_DEMOS['eldoraui:terminal'] = makeLazy(() =>
  import('../os-vendor/eldoraui/terminal.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="w-[340px] max-h-44 overflow-hidden scale-[0.62] origin-center">
          <C
            command="npm run build"
            steps={[{ text: '22,082 modules transformed', bold: true }, { text: '✓ Built in 1m 42s' }]}
            showLocalhost={false}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['kokonutui:ai-sketch'] = makeLazy(() =>
  import('../os-vendor/kokonutui/ai-sketch.tsx').then((m) => {
    const C = m.default || m.AISketch;
    return { default: () => <div className="w-64 h-40 overflow-hidden scale-[0.64] origin-center"><C /></div> };
  })
);
OS_LIVE_DEMOS['tailark:context-menu'] = makeLazy(() =>
  import('../os-vendor/tailark/context-menu.tsx').then(({ ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem }) => ({
    default: () => (
      <ContextMenu>
        <ContextMenuTrigger className="flex h-20 w-44 items-center justify-center rounded-lg border border-dashed border-white/20 text-xs text-slate-300">Right click here</ContextMenuTrigger>
        <ContextMenuContent><ContextMenuItem>Copy code</ContextMenuItem><ContextMenuItem>Preview</ContextMenuItem></ContextMenuContent>
      </ContextMenu>
    ),
  }))
);
OS_LIVE_DEMOS['tailark:core-particles'] = makeLazy(() =>
  import('../os-vendor/tailark/particles.tsx').then(({ LightDarkParticles }) => ({
    default: () => <div className="relative w-60 h-32 rounded-lg overflow-hidden bg-slate-950"><LightDarkParticles id="b79-tailark-p" /></div>,
  }))
);
OS_LIVE_DEMOS['coss:p-button-24'] = makeLazy(() =>
  import('../os-vendor/coss/p-button-24.tsx').then((m) => { const C = m.default || m.Particle; return { default: () => <C /> }; })
);
OS_LIVE_DEMOS['coss:p-button-38'] = makeLazy(() =>
  import('../os-vendor/coss/p-button-38.tsx').then((m) => { const C = m.default || m.Particle; return { default: () => <C /> }; })
);
OS_LIVE_DEMOS['diceui:qr-code'] = makeLazy(() =>
  import('../os-vendor/diceui/qr-code.tsx').then(({ QRCode, QRCodeSvg }) => ({
    default: () => <div className="w-24 h-24 rounded-lg bg-white p-2"><QRCode value="https://syedareeb06.github.io/animations/" size={80}><QRCodeSvg /></QRCode></div>,
  }))
);
OS_LIVE_DEMOS['diceui:relative-time-card'] = makeLazy(() =>
  import('../os-vendor/diceui/relative-time-card.tsx').then(({ RelativeTimeCard }) => ({
    default: () => <RelativeTimeCard date={new Date(Date.now() - 3600000)} />,
  }))
);
OS_LIVE_DEMOS['diceui:visually-hidden'] = makeLazy(() =>
  import('../os-vendor/diceui/visually-hidden.tsx').then(({ VisuallyHidden }) => ({
    default: () => <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">A11y label <VisuallyHidden>(screen reader only)</VisuallyHidden></div>,
  }))
);
OS_LIVE_DEMOS['diceui:visually-hidden-input'] = makeLazy(() =>
  import('../os-vendor/diceui/visually-hidden-input.tsx').then(({ VisuallyHiddenInput }) => ({
    default: () => <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">Hidden form input <VisuallyHiddenInput name="demo" value="ok" /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:gsap-reveal-text'] = makeLazy(() =>
  import('../os-vendor/paceui/reveal-text.tsx').then(({ RevealText }) => ({
    default: () => <RevealText className="text-lg font-bold text-white">React Uis</RevealText>,
  }))
);
OS_LIVE_DEMOS['paceui:motion-reveal-text'] = makeLazy(() =>
  import('../os-vendor/paceui/reveal-text.tsx').then(({ RevealText }) => ({
    default: () => <RevealText className="text-lg font-bold text-sky-300">Motion Reveal</RevealText>,
  }))
);

// Batch 80: +13 real client demos (aceternity, cult-ui, diceui, tailark, spectrumui, paceui)
OS_LIVE_DEMOS['aceternity:card-spotlight'] = makeLazy(() =>
  import('../os-vendor/aceternity/card-spotlight.tsx').then(({ CardSpotlight }) => ({
    default: () => (
      <CardSpotlight className="h-32 w-56 rounded-xl p-4">
        <p className="relative z-20 text-xs font-semibold text-white">Card Spotlight</p>
        <p className="relative z-20 mt-1 text-[11px] text-neutral-300">Hover to reveal canvas shader.</p>
      </CardSpotlight>
    ),
  }))
);
OS_LIVE_DEMOS['aceternity:webcam-pixel-grid'] = makeLazy(() =>
  import('../os-vendor/aceternity/webcam-pixel-grid.tsx').then((m) => {
    const C = m.default || m.WebcamPixelGrid;
    return {
      default: () => (
        <div className="relative w-56 h-32 overflow-hidden rounded-lg bg-slate-950 flex items-center justify-center">
          <C gridCols={32} gridRows={18} maxElevation={20} colorMode="monochrome" monochromeColor="#38bdf8" />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['cult-ui:feature-carousel'] = makeLazy(() =>
  import('../os-vendor/cult-ui/feature-carousel.tsx').then((m) => {
    const C = m.default || m.FeatureCarousel;
    return {
      default: () => (
        <div className="w-[460px] max-h-40 overflow-hidden scale-[0.48] origin-center">
          <C
            title="React Uis"
            description="3,290+ live demos"
            image={{
              step1light1: sample3, step1light2: sample3,
              step2light1: sample3, step2light2: sample3,
              step3light: sample3, step4light: sample3,
              alt: 'Preview',
            }}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['cult-ui:loading-carousel'] = makeLazy(() =>
  import('../os-vendor/cult-ui/loading-carousel.tsx').then((m) => {
    const C = m.default || m.LoadingCarousel;
    return {
      default: () => (
        <div className="w-[380px] max-h-40 overflow-hidden scale-[0.58] origin-center">
          <C
            tips={[
              { text: 'Self-hosted previews', image: sample3, url: '#' },
              { text: 'MIT open-source stack', image: sample3, url: '#' },
            ]}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['cult-ui:hover-video-player'] = makeLazy(() =>
  import('../os-vendor/cult-ui/hover-video-player.tsx').then((m) => {
    const C = m.default || m.HoverVideoPlayer;
    return {
      default: () => (
        <div className="w-56 h-32 overflow-hidden rounded-lg">
          <C thumbnailSrc={sample3} videoSrc="" className="w-full h-full" />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['cult-ui:text-gif'] = makeLazy(() =>
  import('../os-vendor/cult-ui/text-gif.tsx').then((m) => {
    const C = m.default || m.TextGif;
    return { default: () => <C gifUrl={sample3} text="React Uis" size="lg" weight="bold" /> };
  })
);
OS_LIVE_DEMOS['cult-ui:youtube-video-player'] = makeLazy(() =>
  import('../os-vendor/cult-ui/youtube-video-player.tsx').then(({ YouTubePlayer }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-lg scale-[0.82] origin-center">
        <YouTubePlayer videoId="dQw4w9WgXcQ" title="Preview" customThumbnail={sample3} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:kanban'] = makeLazy(() =>
  import('../os-vendor/diceui/kanban.tsx').then(({ Kanban, KanbanBoard, KanbanColumn, KanbanItem }) => {
    function Demo() {
      const cols = { todo: [{ id: '1', title: 'Design' }], done: [{ id: '2', title: 'Live' }] };
      return (
        <div className="w-60 max-h-36 overflow-hidden scale-[0.72] origin-center">
          <Kanban value={cols} onValueChange={() => {}} getItemValue={(i) => i.id}>
            <KanbanBoard className="grid grid-cols-2 gap-2">
              {Object.entries(cols).map(([colId, list]) => (
                <KanbanColumn key={colId} value={colId} className="rounded border border-white/10 bg-slate-900 p-2">
                  <div className="text-[10px] font-semibold uppercase text-slate-400 mb-1">{colId}</div>
                  {list.map((it) => (
                    <KanbanItem key={it.id} value={it.id} className="rounded bg-white/10 px-2 py-1 text-xs text-white">{it.title}</KanbanItem>
                  ))}
                </KanbanColumn>
              ))}
            </KanbanBoard>
          </Kanban>
        </div>
      );
    }
    return { default: Demo };
  })
);
OS_LIVE_DEMOS['diceui:sortable'] = makeLazy(() =>
  import('../os-vendor/diceui/sortable.tsx').then(({ Sortable, SortableContent, SortableItem }) => {
    const items = [{ id: 'a', label: 'Motion' }, { id: 'b', label: 'Shaders' }, { id: 'c', label: 'Charts' }];
    return {
      default: () => (
        <div className="w-52 scale-[0.82] origin-center">
          <Sortable value={items} onValueChange={() => {}} getItemValue={(i) => i.id}>
            <SortableContent className="flex flex-col gap-1.5">
              {items.map((it) => (
                <SortableItem key={it.id} value={it.id} className="rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-100">{it.label}</SortableItem>
              ))}
            </SortableContent>
          </Sortable>
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['tailark:gantt'] = makeLazy(() =>
  import('../os-vendor/tailark/gantt.tsx').then(({ GanttProvider, GanttSidebar, GanttSidebarGroup, GanttSidebarItem, GanttTimeline, GanttHeader, GanttFeatureList, GanttFeatureListGroup, GanttFeatureItem }) => {
    const start = new Date();
    const end = new Date(Date.now() + 7 * 86400000);
    const feat = { id: 't1', name: 'Batch 80', startAt: start, endAt: end, status: { id: 's1', name: 'Live', color: '#38bdf8' } };
    return {
      default: () => (
        <div className="w-[380px] h-40 overflow-hidden scale-[0.58] origin-center rounded-lg border border-white/10 bg-slate-950">
          <GanttProvider range="monthly" zoom={80}>
            <GanttSidebar><GanttSidebarGroup name="Releases"><GanttSidebarItem feature={feat} /></GanttSidebarGroup></GanttSidebar>
            <GanttTimeline><GanttHeader /><GanttFeatureList><GanttFeatureListGroup><GanttFeatureItem {...feat} /></GanttFeatureListGroup></GanttFeatureList></GanttTimeline>
          </GanttProvider>
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['tailark:sources'] = makeLazy(() =>
  import('../os-vendor/tailark/sources.tsx').then(({ Source, SourceTrigger, SourceContent }) => ({
    default: () => (
      <Source href="https://syedareeb06.github.io/animations/">
        <SourceTrigger label="react-uis.dev" showFavicon={false} />
        <SourceContent title="React Uis" description="3,290+ self-hosted live demos." />
      </Source>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:chart-kit'] = makeLazy(() =>
  Promise.all([import('../os-vendor/spectrumui/chart-kit.tsx'), import('recharts')]).then(([{ ChartFrame, MONTHLY_TRAFFIC, barFillUrl, BarFillDefs }, { ResponsiveContainer, BarChart, Bar, XAxis }]) => ({
    default: () => (
      <div className="w-60 scale-[0.8] origin-center rounded-lg border border-white/10 bg-slate-950 p-2">
        <ChartFrame title="Traffic" subtitle="Monthly">
          <div className="h-24 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_TRAFFIC.slice(0, 6)}>
                <BarFillDefs id="b81-ck" color="#38bdf8" />
                <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 9 }} axisLine={false} tickLine={false} />
                <Bar dataKey="visits" fill={barFillUrl ? barFillUrl('b81-ck') : '#38bdf8'} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartFrame>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:gsap-rolling-number'] = makeLazy(() =>
  import('../os-vendor/paceui/rolling-number.tsx').then(({ RollingNumber }) => ({
    default: () => <div className="text-2xl font-bold text-white"><RollingNumber value={3296} /></div>,
  }))
);

// Batch 81: +6 real demos crossing 3,300+ (diceui, spectrumui, eldoraui, aceternity)
OS_LIVE_DEMOS['diceui:command-stack'] = makeLazy(() =>
  import('../os-vendor/diceui/command-stack.tsx').then(({ CommandStack, CommandStackInput, CommandStackList, CommandStackGroup, CommandStackItem, CommandStackPage }) => ({
    default: () => (
      <div className="w-56 scale-[0.8] origin-center rounded-lg border border-white/15 bg-slate-950 p-1 text-slate-100">
        <CommandStack>
          <CommandStackInput placeholder="Search..." />
          <CommandStackList className="max-h-24">
            <CommandStackPage id="root">
              <CommandStackGroup heading="Actions">
                <CommandStackItem value="new">New component</CommandStackItem>
                <CommandStackItem value="copy">Copy code</CommandStackItem>
              </CommandStackGroup>
            </CommandStackPage>
          </CommandStackList>
        </CommandStack>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:faceted'] = makeLazy(() =>
  import('../os-vendor/diceui/faceted.tsx').then(({ Faceted, FacetedTrigger, FacetedValue, FacetedContent, FacetedList, FacetedItem }) => ({
    default: () => (
      <Faceted>
        <FacetedTrigger className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-100">
          <FacetedValue placeholder="Filter status..." />
        </FacetedTrigger>
        <FacetedContent>
          <FacetedList>
            <FacetedItem value="live">Live</FacetedItem>
            <FacetedItem value="beta">Beta</FacetedItem>
          </FacetedList>
        </FacetedContent>
      </Faceted>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:expandable-action-bar'] = makeLazy(() =>
  import('../os-vendor/spectrumui/expandable-action-bar.tsx').then(({ ExpandableActionBar }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <ExpandableActionBar
          defaultExpanded
          items={[
            { id: 'like', label: 'Like', icon: <span>♥</span> },
            { id: 'share', label: 'Share', icon: <span>↗</span> },
            { id: 'save', label: 'Save', icon: <span>★</span> },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['eldoraui:logo-timeline'] = makeLazy(() =>
  import('../os-vendor/eldoraui/logo-timeline.tsx').then(({ LogoTimeline }) => ({
    default: () => (
      <div className="w-64 h-36 overflow-hidden scale-[0.72] origin-center">
        <LogoTimeline
          items={[
            { label: 'React', icon: 'react', row: 1, animationDelay: -1, animationDuration: 18 },
            { label: 'Tailwind', icon: 'tailwind', row: 2, animationDelay: -4, animationDuration: 20 },
            { label: 'Next.js', icon: 'nextjs', row: 3, animationDelay: -2, animationDuration: 22 },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['eldoraui:animated-frameworks'] = makeLazy(() =>
  import('../os-vendor/eldoraui/animated-frameworks.tsx').then((m) => {
    const C = m.default || m.AnimatedFrameworks;
    return { default: () => <div className="scale-[0.62] origin-center"><C /></div> };
  })
);
OS_LIVE_DEMOS['aceternity:features-section-demo-3'] = makeLazy(() =>
  import('../os-vendor/aceternity/features-section-demo-3.tsx').then((m) => {
    const C = m.default || m.FeaturesSectionDemo;
    return { default: () => <div className="w-[720px] max-h-40 overflow-hidden scale-[0.3] origin-center"><C /></div> };
  })
);

// Batch 82: +16 (aceternity 100%!, cult-ui, spectrumui, eldoraui, diceui, kibo-ui, intentui, coss)
OS_LIVE_DEMOS['cult-ui:border-beam-button'] = makeLazy(() =>
  import('../os-vendor/cult-ui/border-beam-button.tsx').then(({ BorderBeamButton }) => ({
    default: () => <BorderBeamButton>Border Beam</BorderBeamButton>,
  }))
);
OS_LIVE_DEMOS['cult-ui:border-beam-card'] = makeLazy(() =>
  import('../os-vendor/cult-ui/border-beam-card.tsx').then(({ BorderBeamCard, BorderBeamCardHeader, BorderBeamCardTitle, BorderBeamCardDescription }) => ({
    default: () => (
      <BorderBeamCard className="w-52 p-3">
        <BorderBeamCardHeader className="p-0">
          <BorderBeamCardTitle className="text-xs">Beam Card</BorderBeamCardTitle>
          <BorderBeamCardDescription className="text-[11px]">Animated border FX.</BorderBeamCardDescription>
        </BorderBeamCardHeader>
      </BorderBeamCard>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:border-beam-input'] = makeLazy(() =>
  import('../os-vendor/cult-ui/border-beam-input.tsx').then(({ BorderBeamInput }) => ({
    default: () => <div className="w-48"><BorderBeamInput placeholder="Ask React Uis..." /></div>,
  }))
);
OS_LIVE_DEMOS['cult-ui:metal-button'] = makeLazy(() =>
  import('../os-vendor/cult-ui/metal-button.tsx').then(({ MetalButton }) => ({
    default: () => <MetalButton>Metal Button</MetalButton>,
  }))
);
OS_LIVE_DEMOS['spectrumui:beam-card'] = makeLazy(() =>
  import('../os-vendor/spectrumui/beam-card.tsx').then(({ BeamCard }) => ({
    default: () => <div className="w-52 scale-[0.76] origin-center"><BeamCard eyebrow="Pro" title="Border Beam" description="Animated edge glow." /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:beam-search'] = makeLazy(() =>
  import('../os-vendor/spectrumui/beam-search.tsx').then(({ BeamSearch }) => ({
    default: () => <div className="w-56 scale-[0.76] origin-center"><BeamSearch /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:metal-button'] = makeLazy(() =>
  import('../os-vendor/spectrumui/metal-button.tsx').then(({ MetalButton }) => ({
    default: () => <div className="scale-[0.86] origin-center"><MetalButton /></div>,
  }))
);
OS_LIVE_DEMOS['spectrumui:metal-prompt-bar'] = makeLazy(() =>
  import('../os-vendor/spectrumui/metal-prompt-bar.tsx').then(({ MetalPromptBar }) => ({
    default: () => <div className="w-60 scale-[0.7] origin-center"><MetalPromptBar /></div>,
  }))
);
OS_LIVE_DEMOS['eldoraui:cobe-globe'] = makeLazy(() =>
  import('../os-vendor/eldoraui/cobe-globe.tsx').then(({ Cobe }) => ({
    default: () => <div className="w-36 h-36 overflow-hidden"><Cobe /></div>,
  }))
);
OS_LIVE_DEMOS['eldoraui:testimonal-slider'] = makeLazy(() =>
  import('../os-vendor/eldoraui/testimonal-slider.tsx').then(({ default: FancyTestimonialsSlider }) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.68] origin-center">
        <FancyTestimonialsSlider
          testimonials={[
            { img: sample3, quote: '3,300+ live demos running locally with zero lag.', name: 'Areeb A.', role: 'Builder' },
            { img: sample3, quote: 'Every single preview verified with zero runtime errors.', name: 'Dev Team', role: 'React Uis' },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:selection-toolbar'] = makeLazy(() =>
  import('../os-vendor/diceui/selection-toolbar.tsx').then(({ SelectionToolbar, SelectionToolbarItem }) => ({
    default: () => (
      <div className="relative rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
        <SelectionToolbar>
          <SelectionToolbarItem>Bold</SelectionToolbarItem>
          <SelectionToolbarItem>Italic</SelectionToolbarItem>
        </SelectionToolbar>
        Select text to format
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:tour'] = makeLazy(() =>
  import('../os-vendor/diceui/tour.tsx').then(({ Tour }) => ({
    default: () => (
      <Tour open={false} onOpenChange={() => {}}>
        <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-xs text-sky-200">Guided Tour Ready</div>
      </Tour>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:video-player'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/video-player.tsx').then(({ VideoPlayer, VideoPlayerControlBar, VideoPlayerPlayButton, VideoPlayerTimeRange, VideoPlayerTimeDisplay, VideoPlayerMuteButton }) => ({
    default: () => (
      <div className="w-60 rounded-lg overflow-hidden border border-white/10 bg-slate-950">
        <VideoPlayer className="w-full">
          <div slot="media" className="h-24 w-full bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center text-[11px] text-slate-400">Video Player</div>
          <VideoPlayerControlBar>
            <VideoPlayerPlayButton />
            <VideoPlayerTimeRange />
            <VideoPlayerTimeDisplay showDuration />
            <VideoPlayerMuteButton />
          </VideoPlayerControlBar>
        </VideoPlayer>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:color-picker'] = makeLazy(() =>
  import('../os-vendor/intentui/color-picker.tsx').then(({ ColorPicker }) => ({
    default: () => <div className="scale-[0.86] origin-center"><ColorPicker defaultValue="#38bdf8" label="Accent" /></div>,
  }))
);
OS_LIVE_DEMOS['aceternity:globe'] = makeLazy(() =>
  import('../os-vendor/aceternity/globe.tsx').then(({ World }) => ({
    default: () => (
      <div className="w-44 h-40 overflow-hidden">
        <World
          globeConfig={{ pointSize: 3, globeColor: '#062056', showAtmosphere: true, atmosphereColor: '#38bdf8', atmosphereAltitude: 0.12, emissive: '#062056', emissiveIntensity: 0.1, shininess: 0.9, polygonColor: 'rgba(255,255,255,0.6)', ambientLight: '#38bdf8', directionalLeftLight: '#ffffff', directionalTopLight: '#ffffff', pointLight: '#ffffff', arcTime: 1000, arcLength: 0.9, rings: 1, maxRings: 3, autoRotate: true, autoRotateSpeed: 0.8 }}
          data={[{ order: 1, startLat: 28.6, startLng: 77.2, endLat: 51.5, endLng: -0.1, arcAlt: 0.2, color: '#38bdf8' }]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['coss:calendar'] = makeLazy(() =>
  import('../os-vendor/coss/calendar.tsx').then(({ Calendar }) => ({
    default: () => <div className="scale-[0.66] origin-center"><Calendar mode="single" /></div>,
  }))
);

// Batch 83: +18 (10 spectrumui datetime-picker-*, 6 diceui, magicui:code-comparison, kibo-ui:code-block)
const B83_SPEC_DT_GLOB = import.meta.glob('../os-vendor/spectrumui/datetime-picker-*.tsx');
for (const [key, fn] of [
  ['datetime-picker-calendar-settings', 'datetime-picker-calendar-settings.tsx'],
  ['datetime-picker-disabled', 'datetime-picker-disabled.tsx'],
  ['datetime-picker-display-format', 'datetime-picker-display-format.tsx'],
  ['datetime-picker-form', 'datetime-picker-form.tsx'],
  ['datetime-picker-granularity', 'datetime-picker-granularity.tsx'],
  ['datetime-picker-hour-cycle', 'datetime-picker-hour-cycle.tsx'],
  ['datetime-picker-locale', 'datetime-picker-locale.tsx'],
  ['datetime-picker-placeholder', 'datetime-picker-placeholder.tsx'],
  ['datetime-picker-ref', 'datetime-picker-ref.tsx'],
  ['datetime-picker-year-range', 'datetime-picker-year-range.tsx'],
]) {
  const loader = B83_SPEC_DT_GLOB[`../os-vendor/spectrumui/${fn}`];
  if (!loader) continue;
  OS_LIVE_DEMOS[`spectrumui:${key}`] = makeLazy(() =>
    loader().then((m) => {
      const C = m.default;
      return { default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.72] origin-center"><C /></div> };
    })
  );
}
OS_LIVE_DEMOS['diceui:checkbox-group'] = makeLazy(() =>
  import('../os-vendor/diceui/checkbox-group.tsx').then(({ CheckboxGroup, CheckboxGroupLabel, CheckboxGroupList, CheckboxGroupItem }) => ({
    default: () => (
      <div className="w-48 scale-[0.86] origin-center text-slate-100">
        <CheckboxGroup defaultValue={['motion']}>
          <CheckboxGroupLabel className="text-xs font-medium">Features</CheckboxGroupLabel>
          <CheckboxGroupList>
            <CheckboxGroupItem value="motion">Motion</CheckboxGroupItem>
            <CheckboxGroupItem value="shaders">Shaders</CheckboxGroupItem>
          </CheckboxGroupList>
        </CheckboxGroup>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:combobox'] = makeLazy(() =>
  import('../os-vendor/diceui/combobox.tsx').then(({ Combobox, ComboboxAnchor, ComboboxInput, ComboboxTrigger, ComboboxContent, ComboboxItem }) => ({
    default: () => (
      <div className="w-48 scale-[0.86] origin-center">
        <Combobox defaultValue="react">
          <ComboboxAnchor><ComboboxInput placeholder="Framework..." /><ComboboxTrigger /></ComboboxAnchor>
          <ComboboxContent>
            <ComboboxItem value="react">React</ComboboxItem>
            <ComboboxItem value="vite">Vite</ComboboxItem>
          </ComboboxContent>
        </Combobox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:listbox'] = makeLazy(() =>
  import('../os-vendor/diceui/listbox.tsx').then(({ Listbox, ListboxGroup, ListboxGroupLabel, ListboxItem, ListboxItemIndicator }) => ({
    default: () => (
      <div className="w-48 scale-[0.86] origin-center rounded-lg border border-white/10 bg-slate-950 p-1">
        <Listbox defaultValue="a" className="text-xs text-slate-100">
          <ListboxGroup>
            <ListboxGroupLabel className="px-2 py-1 text-[10px] text-slate-400">Options</ListboxGroupLabel>
            <ListboxItem value="a" className="flex items-center justify-between px-2 py-1 rounded">Motion<ListboxItemIndicator /></ListboxItem>
            <ListboxItem value="b" className="flex items-center justify-between px-2 py-1 rounded">Charts<ListboxItemIndicator /></ListboxItem>
          </ListboxGroup>
        </Listbox>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:mention'] = makeLazy(() =>
  import('../os-vendor/diceui/mention.tsx').then(({ Mention, MentionLabel, MentionInput, MentionContent, MentionItem }) => ({
    default: () => (
      <div className="w-52 scale-[0.84] origin-center">
        <Mention>
          <MentionLabel className="text-xs text-slate-300">Comment</MentionLabel>
          <MentionInput placeholder="Type @ to mention..." />
          <MentionContent>
            <MentionItem value="areeb">@areeb</MentionItem>
            <MentionItem value="reactuis">@reactuis</MentionItem>
          </MentionContent>
        </Mention>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:tags-input'] = makeLazy(() =>
  import('../os-vendor/diceui/tags-input.tsx').then(({ TagsInput, TagsInputLabel, TagsInputList, TagsInputItem, TagsInputInput }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center">
        <TagsInput defaultValue={['React', 'Tailwind']}>
          <TagsInputLabel className="text-xs text-slate-300">Stack</TagsInputLabel>
          <TagsInputList>
            <TagsInputItem value="React">React</TagsInputItem>
            <TagsInputItem value="Tailwind">Tailwind</TagsInputItem>
            <TagsInputInput placeholder="Add tag..." />
          </TagsInputList>
        </TagsInput>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:tail-view'] = makeLazy(() =>
  import('../os-vendor/diceui/tail-view.tsx').then(({ TailView, TailViewContent, TailViewLines, TailViewLine, TailViewLineNumber, TailViewLineText }) => ({
    default: () => {
      const lines = ['[06:01] Build started', '[06:02] 22,402 modules transformed', '[06:03] ✓ 0 runtime errors'];
      return (
        <div className="w-60 scale-[0.76] origin-center rounded-lg border border-white/10 bg-slate-950 text-[11px] font-mono text-emerald-300">
          <TailView lines={lines}>
            <TailViewContent className="h-24">
              <TailViewLines>{({ line, index }) => <TailViewLine key={index} index={index}><TailViewLineNumber>{index + 1}</TailViewLineNumber><TailViewLineText>{line}</TailViewLineText></TailViewLine>}</TailViewLines>
            </TailViewContent>
          </TailView>
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['magicui:code-comparison'] = makeLazy(() =>
  import('../os-vendor/magicui/code-comparison.tsx').then(({ CodeComparison }) => ({
    default: () => (
      <div className="w-[480px] max-h-40 overflow-hidden scale-[0.46] origin-center">
        <CodeComparison
          beforeCode={`const x = 1;\nconsole.log(x);`}
          afterCode={`const x = 2;\nconsole.log(x * 2);`}
          language="typescript"
          filename="demo.ts"
          lightTheme="github-light"
          darkTheme="github-dark"
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:code-block'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/code-block.tsx').then(({ CodeBlock, CodeBlockHeader, CodeBlockFiles, CodeBlockFilename, CodeBlockBody, CodeBlockItem, CodeBlockContent }) => {
    const data = [{ language: 'tsx', filename: 'App.tsx', code: `export const App = () => <h1>React Uis</h1>;` }];
    return {
      default: () => (
        <div className="w-64 max-h-36 overflow-hidden scale-[0.7] origin-center">
          <CodeBlock data={data} defaultValue="tsx">
            <CodeBlockHeader><CodeBlockFiles>{(item) => <CodeBlockFilename key={item.language} value={item.language}>{item.filename}</CodeBlockFilename>}</CodeBlockFiles></CodeBlockHeader>
            <CodeBlockBody>{(item) => <CodeBlockItem key={item.language} value={item.language}><CodeBlockContent language={item.language}>{item.code}</CodeBlockContent></CodeBlockItem>}</CodeBlockBody>
          </CodeBlock>
        </div>
      ),
    };
  })
);

// Batch 84: +21 (13 hextaui ui-sdk-*, 3 paceui ui-sdk-*, 4 diceui, kibo-ui:sandbox)
OS_LIVE_DEMOS['hextaui:ui-sdk-rating'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-rating.tsx').then(({ Rating, RatingItem }) => ({
    default: () => (
      <Rating defaultValue={4} count={5} className="gap-1">
        {[1, 2, 3, 4, 5].map((v) => <RatingItem key={v} value={v} />)}
      </Rating>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-number-input'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-number-input.tsx').then(({ NumberInput, NumberInputGroup, NumberInputControl, NumberInputIncrement, NumberInputDecrement }) => ({
    default: () => (
      <div className="w-40"><NumberInput defaultValue={42}><NumberInputGroup><NumberInputDecrement /><NumberInputControl /><NumberInputIncrement /></NumberInputGroup></NumberInput></div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-password-input'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-password-input.tsx').then(({ PasswordInput, PasswordInputGroup, PasswordInputControl, PasswordInputToggle }) => ({
    default: () => (
      <div className="w-48"><PasswordInput defaultValue="ReactUis!23"><PasswordInputGroup><PasswordInputControl /><PasswordInputToggle /></PasswordInputGroup></PasswordInput></div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-segmented-control'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-segmented-control.tsx').then(({ SegmentedControl, SegmentedControlItem }) => ({
    default: () => (
      <SegmentedControl defaultValue="day">
        <SegmentedControlItem value="day">Day</SegmentedControlItem>
        <SegmentedControlItem value="week">Week</SegmentedControlItem>
        <SegmentedControlItem value="month">Month</SegmentedControlItem>
      </SegmentedControl>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-date-input'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-date-input.tsx').then(({ DateInput, DateInputSegments }) => ({
    default: () => <div className="w-44"><DateInput><DateInputSegments /></DateInput></div>,
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-time-input'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-time-input.tsx').then(({ TimeInput, TimeInputSegments }) => ({
    default: () => <div className="w-40"><TimeInput><TimeInputSegments /></TimeInput></div>,
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-date-picker'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-date-picker.tsx').then(({ DatePicker, DatePickerControl, DatePickerInput, DatePickerTrigger }) => ({
    default: () => <div className="w-48"><DatePicker><DatePickerControl><DatePickerInput /><DatePickerTrigger /></DatePickerControl></DatePicker></div>,
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-color-picker'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-color-picker.tsx').then(({ ColorPicker, ColorPickerArea, ColorPickerAreaCanvas, ColorPickerAreaThumb }) => ({
    default: () => (
      <div className="w-44 scale-[0.82] origin-center">
        <ColorPicker defaultValue="#38bdf8">
          <ColorPickerArea className="h-20 rounded-md overflow-hidden"><ColorPickerAreaCanvas /><ColorPickerAreaThumb /></ColorPickerArea>
        </ColorPicker>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-file-input'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-file-input.tsx').then(({ FileInput, FileInputDropzone, FileInputDropzoneIcon, FileInputDropzoneTitle }) => ({
    default: () => (
      <div className="w-52 scale-[0.82] origin-center">
        <FileInput><FileInputDropzone className="p-3"><FileInputDropzoneIcon /><FileInputDropzoneTitle>Drop files</FileInputDropzoneTitle></FileInputDropzone></FileInput>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-image-cropper'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-image-cropper.tsx').then(({ ImageCropper, ImageCropperViewport, ImageCropperImage, ImageCropperSelection }) => ({
    default: () => (
      <div className="w-44 h-28 overflow-hidden rounded-lg">
        <ImageCropper><ImageCropperViewport className="w-full h-full"><ImageCropperImage src={sample3} alt="Crop" /><ImageCropperSelection /></ImageCropperViewport></ImageCropper>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-timeline'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-timeline.tsx').then(({ Timeline, TimelineItem, TimelineMarker, TimelineConnector, TimelineTitle, TimelineTime }) => ({
    default: () => (
      <div className="w-52 scale-[0.82] origin-center">
        <Timeline>
          <TimelineItem><TimelineMarker /><TimelineConnector /><TimelineTitle>Batch 84</TimelineTitle><TimelineTime>Now</TimelineTime></TimelineItem>
          <TimelineItem><TimelineMarker /><TimelineTitle>3,357 Live</TimelineTitle><TimelineTime>Next</TimelineTime></TimelineItem>
        </Timeline>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-token-input'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-token-input.tsx').then(({ TokenInput, TokenInputEditor }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center rounded-lg border border-white/15 bg-slate-900/80 px-2.5 py-2 flex flex-wrap items-center gap-1.5">
        <span className="rounded-md bg-sky-500/20 px-1.5 py-0.5 text-[11px] text-sky-200">@react</span>
        <span className="rounded-md bg-indigo-500/20 px-1.5 py-0.5 text-[11px] text-indigo-200">@vite</span>
        <TokenInput className="flex-1 min-w-16">
          <TokenInputEditor placeholder="Add tag..." className="text-xs text-slate-200" />
        </TokenInput>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:ui-sdk-tree'] = makeLazy(() =>
  import('../os-vendor/hextaui/ui-sdk-tree.tsx').then(({ Tree, TreeItem, TreeItemLabel, TreeItemIndicator, TreeGroup }) => ({
    default: () => (
      <div className="w-48 scale-[0.84] origin-center text-xs text-slate-200">
        <Tree>
          <TreeItem id="src"><TreeItemIndicator /><TreeItemLabel>src</TreeItemLabel>
            <TreeGroup><TreeItem id="app"><TreeItemLabel>App.tsx</TreeItemLabel></TreeItem></TreeGroup>
          </TreeItem>
        </Tree>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:ui-sdk-roving-toolbar'] = makeLazy(() =>
  import('../os-vendor/paceui/roving-toolbar.tsx').then(({ RovingToolbar, RovingToolbarItem }) => ({
    default: () => (
      <RovingToolbar className="flex gap-1 rounded-lg border border-white/15 bg-white/5 p-1">
        <RovingToolbarItem className="rounded px-2 py-1 text-xs text-slate-200">Bold</RovingToolbarItem>
        <RovingToolbarItem className="rounded px-2 py-1 text-xs text-slate-200">Italic</RovingToolbarItem>
        <RovingToolbarItem className="rounded px-2 py-1 text-xs text-slate-200">Link</RovingToolbarItem>
      </RovingToolbar>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:ui-sdk-sortable-list'] = makeLazy(() =>
  import('../os-vendor/paceui/sortable-list.tsx').then(({ SortableList, SortableListItem }) => ({
    default: () => (
      <div className="w-48 scale-[0.86] origin-center">
        <SortableList items={['Motion', 'Shaders', 'Charts']}>
          {['Motion', 'Shaders', 'Charts'].map((t) => (
            <SortableListItem key={t} id={t} className="rounded border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-slate-100">{t}</SortableListItem>
          ))}
        </SortableList>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:ui-sdk-token-input'] = makeLazy(() =>
  import('../os-vendor/paceui/token-input.tsx').then(({ TokenInput, TokenInputEditor }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center rounded-lg border border-white/15 bg-slate-900/80 px-2.5 py-2 flex flex-wrap items-center gap-1.5">
        <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 text-[11px] text-emerald-200">#motion</span>
        <span className="rounded-md bg-amber-500/20 px-1.5 py-0.5 text-[11px] text-amber-200">#shaders</span>
        <TokenInput className="flex-1 min-w-16">
          <TokenInputEditor placeholder="Add token..." className="text-xs text-slate-200" />
        </TokenInput>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:kbd-shortcut'] = makeLazy(() =>
  import('../os-vendor/diceui/kbd-shortcut.tsx').then(({ KbdShortcut }) => ({
    default: () => <KbdShortcut keys="mod+k" />,
  }))
);
OS_LIVE_DEMOS['diceui:shortcut-recorder'] = makeLazy(() =>
  import('../os-vendor/diceui/shortcut-recorder.tsx').then(({ ShortcutRecorder, ShortcutRecorderTrigger, ShortcutRecorderValue }) => ({
    default: () => (
      <ShortcutRecorder defaultValue="mod+shift+p">
        <ShortcutRecorderTrigger className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-100">
          <ShortcutRecorderValue />
        </ShortcutRecorderTrigger>
      </ShortcutRecorder>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:shortcuts-dialog'] = makeLazy(() =>
  import('../os-vendor/diceui/shortcuts-dialog.tsx').then(({ ShortcutsDialog, ShortcutsDialogTrigger, ShortcutsDialogContent, ShortcutsDialogTitle }) => ({
    default: () => (
      <ShortcutsDialog>
        <ShortcutsDialogTrigger className="rounded-lg border border-sky-400/40 bg-sky-500/20 px-3 py-1.5 text-xs text-sky-200">Shortcuts</ShortcutsDialogTrigger>
        <ShortcutsDialogContent><ShortcutsDialogTitle>Keyboard Shortcuts</ShortcutsDialogTitle></ShortcutsDialogContent>
      </ShortcutsDialog>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:query-builder'] = makeLazy(() =>
  import('../os-vendor/diceui/query-builder.tsx').then(({ QueryBuilder, QueryBuilderGroup, QueryBuilderGroupHeader, QueryBuilderCombinator }) => ({
    default: () => (
      <div className="w-56 scale-[0.8] origin-center rounded-lg border border-white/10 bg-slate-950 p-2 text-xs text-slate-100">
        <QueryBuilder fields={[{ name: 'status', label: 'Status' }]} defaultValue={{ combinator: 'and', rules: [] }}>
          <QueryBuilderGroup><QueryBuilderGroupHeader><QueryBuilderCombinator /></QueryBuilderGroupHeader></QueryBuilderGroup>
        </QueryBuilder>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['kibo-ui:sandbox'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/sandbox.tsx').then(({ SandboxProvider, SandboxLayout, SandboxCodeEditor }) => ({
    default: () => (
      <div className="w-[340px] h-40 overflow-hidden scale-[0.68] origin-center rounded-lg border border-white/10">
        <SandboxProvider template="react" files={{ '/App.js': 'export default function App() { return <h1>React Uis</h1>; }' }}>
          <SandboxLayout><SandboxCodeEditor showLineNumbers={false} /></SandboxLayout>
        </SandboxProvider>
      </div>
    ),
  }))
);

// Batch 85: +7 (hextaui message-scroller/questionnaire, diceui presentation*, paceui native-ai markdown, spectrumui image-preview)
OS_LIVE_DEMOS['hextaui:message-scroller'] = makeLazy(() =>
  import('../os-vendor/hextaui/message-scroller.tsx').then(({ MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-lg border border-white/10 bg-slate-950 p-2 text-xs text-slate-200">
        <MessageScrollerProvider>
          <MessageScroller className="h-full">
            <MessageScrollerViewport>
              <MessageScrollerContent className="flex flex-col gap-1.5">
                <MessageScrollerItem><div className="rounded bg-white/10 px-2 py-1">Hey, how many demos?</div></MessageScrollerItem>
                <MessageScrollerItem><div className="rounded bg-sky-500/20 px-2 py-1 text-sky-200">3,364 live & verified!</div></MessageScrollerItem>
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScroller>
        </MessageScrollerProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:questionnaire'] = makeLazy(() =>
  import('../os-vendor/hextaui/questionnaire.tsx').then(({ Questionnaire, QuestionnaireItem, QuestionnaireChoices, QuestionnaireChoice }) => ({
    default: () => (
      <div className="w-56 scale-[0.78] origin-center rounded-lg border border-white/10 bg-slate-950 p-2.5 text-slate-100">
        <Questionnaire defaultValues={{ stack: 'react' }}>
          <QuestionnaireItem value="stack">
            <QuestionnaireChoices name="stack" type="radio">
              <QuestionnaireChoice value="react">React + Vite</QuestionnaireChoice>
              <QuestionnaireChoice value="next">Next.js</QuestionnaireChoice>
            </QuestionnaireChoices>
          </QuestionnaireItem>
        </Questionnaire>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:presentation'] = makeLazy(() =>
  import('../os-vendor/diceui/presentation.tsx').then(({ Presentation, PresentationViewport, PresentationContent }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-lg border border-white/10 bg-slate-950 flex items-center justify-center text-xs text-slate-300">
        <Presentation className="w-full h-full">
          <PresentationViewport className="flex items-center justify-center">
            <PresentationContent className="text-[11px]">PPTX Slide Viewer Ready</PresentationContent>
          </PresentationViewport>
        </Presentation>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:presentation-zoom-select'] = makeLazy(() =>
  Promise.all([
    import('../os-vendor/diceui/presentation.tsx'),
    import('../os-vendor/diceui/presentation-zoom-select.tsx'),
  ]).then(([{ Presentation }, { PresentationZoomSelect }]) => ({
    default: () => (
      <div className="scale-[0.9] origin-center">
        <Presentation><PresentationZoomSelect /></Presentation>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:native-ai-chat-messages'] = makeLazy(() =>
  import('../os-vendor/paceui/native-ai-response-renderer.tsx').then(({ ResponseRenderer }) => ({
    default: () => (
      <div className="w-56 max-h-36 overflow-hidden rounded-lg border border-white/10 bg-slate-950 p-2.5 text-xs text-slate-200 scale-[0.84] origin-center">
        <ResponseRenderer content={'**React Uis**\n- 3,364 live demos\n- Zero runtime errors'} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:native-ai-quick-chat'] = makeLazy(() =>
  import('../os-vendor/paceui/native-ai-response-renderer.tsx').then(({ ResponseRenderer }) => ({
    default: () => (
      <div className="w-56 max-h-36 overflow-hidden rounded-lg border border-sky-400/20 bg-slate-950 p-2.5 text-xs text-sky-100 scale-[0.84] origin-center">
        <ResponseRenderer content={'Quick response ready with **GFM** markdown.'} />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:image-preview-dependecies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/image-preview-dependecies.tsx').then((m) => {
    const C = m.default;
    return { default: () => <div className="w-40 h-28 overflow-hidden rounded-lg"><C src={sample3} alt="Preview" width={160} height={112} className="w-40 h-28 object-cover rounded-lg cursor-pointer" /></div> };
  })
);

// Batch 86: +14 (13 smoothui zero-install subfolders + spectrumui:github-profile-card)
OS_LIVE_DEMOS['smoothui:calendar'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/calendar/index.tsx').then((m) => {
    const C = m.default || m.Calendar;
    return { default: () => <div className="scale-[0.66] origin-center"><C mode="single" /></div> };
  })
);
OS_LIVE_DEMOS['smoothui:otp-slots'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/otp-slots/index.tsx').then((m) => {
    const C = m.default || m.OtpSlots;
    return { default: () => <div className="scale-[0.84] origin-center"><C maxLength={4} /></div> };
  })
);
OS_LIVE_DEMOS['smoothui:parallax-layers'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/parallax-layers/index.tsx').then((m) => {
    const C = m.default || m.ParallaxLayers;
    return {
      default: () => (
        <div className="relative w-52 h-28 overflow-hidden rounded-lg border border-white/10 bg-slate-950">
          <C
            pointerParallax
            layers={[
              { id: 'bg', depth: 0.2, content: <div className="absolute inset-0 bg-gradient-to-br from-sky-500/30 to-indigo-600/30" /> },
              { id: 'fg', depth: 0.8, content: <div className="flex h-28 items-center justify-center text-xs font-semibold text-sky-200">Parallax Layers</div> },
            ]}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:cite-deck'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/cite-deck/index.tsx').then((m) => {
    const C = m.default || m.CiteDeck;
    return {
      default: () => (
        <div className="w-64 max-h-40 overflow-hidden scale-[0.72] origin-center">
          <C sections={[{ id: 's1', title: 'Summary', paragraphs: ['3,378+ live demos self-hosted cleanly.'] }]} />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:expandable-navbar'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/expandable-navbar/index.tsx').then((m) => {
    const C = m.default || m.ExpandableNavbar;
    return {
      default: () => (
        <div className="scale-[0.8] origin-center">
          <C items={[{ id: 'docs', label: 'Docs', links: [{ label: 'Quickstart', href: '#' }] }, { id: 'kits', label: 'Kits', links: [{ label: 'Motion', href: '#' }] }]} />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:image-metadata-preview'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/image-metadata-preview/index.tsx').then((m) => {
    const C = m.default || m.ImageMetadataPreview;
    return {
      default: () => (
        <div className="w-48 max-h-36 overflow-hidden scale-[0.76] origin-center rounded-lg">
          <C
            imageSrc={sample3}
            filename="sample.jpg"
            alt="Preview"
            metadata={{ dimensions: '1200×800', size: '1.2 MB', camera: 'Local Asset' }}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:swap-panel'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/swap-panel/index.tsx').then((m) => {
    const C = m.default || m.SwapPanel;
    return {
      default: () => (
        <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center">
          <C
            amount="1.0"
            from={{ symbol: 'ETH', name: 'Ethereum', balance: '2.4' }}
            to={{ symbol: 'USDC', name: 'USD Coin', balance: '4800' }}
            onAmountChange={() => {}}
            onFlip={() => {}}
            onSwap={() => {}}
            quote="≈ 3,240 USDC"
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:testimonials-4'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/testimonials-4/index.tsx').then((m) => {
    const C = m.default || m.Testimonials4;
    return {
      default: () => (
        <div className="w-[460px] max-h-40 overflow-hidden scale-[0.52] origin-center">
          <C
            title="Built for speed"
            pages={[{ data: { id: 't1', handle: '@areeb', name: 'Areeb', quote: '3,383+ live demos, 0 errors.', tweetUrl: '#' }, image: sample3 }]}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:gauge'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/gauge/index.tsx').then(({ Gauge }) => ({
    default: () => <div className="w-40 h-28 flex items-center justify-center"><Gauge value={78} min={0} max={100} aria-label="Coverage" /></div>,
  }))
);
OS_LIVE_DEMOS['smoothui:pie-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/pie-chart/index.tsx').then(({ PieChart, PieSlice }) => ({
    default: () => (
      <div className="w-36 h-32">
        <PieChart data={[{ name: 'Live', value: 94 }, { name: 'Pending', value: 6 }]} aria-label="Coverage">
          <PieSlice />
        </PieChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:radar-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/radar-chart/index.tsx').then(({ RadarChart, RadarGrid, RadarArea }) => ({
    default: () => (
      <div className="w-40 h-32">
        <RadarChart axes={['UI', 'FX', 'Data', 'Nav', 'Forms']} data={[{ label: 'Live', values: [95, 92, 94, 96, 91] }]} aria-label="Metrics">
          <RadarGrid /><RadarArea />
        </RadarChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:ring-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/ring-chart/index.tsx').then(({ RingChart, Ring }) => ({
    default: () => (
      <div className="w-36 h-32">
        <RingChart data={[{ label: 'Live', value: 94, max: 100 }]} aria-label="Ring">
          <Ring />
        </RingChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:radial-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/radial-chart/index.tsx').then(({ RadialChart, RadialArea }) => ({
    default: () => (
      <div className="w-36 h-32">
        <RadialChart data={[{ slot: 'Mon', value: 40 }, { slot: 'Tue', value: 70 }, { slot: 'Wed', value: 55 }]} aria-label="Radial">
          <RadialArea />
        </RadialChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:github-profile-card'] = makeLazy(() =>
  import('../os-vendor/spectrumui/github-profile-card.tsx').then(({ default: GitHubProfileCard }) => ({
    default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.68] origin-center"><GitHubProfileCard /></div>,
  }))
);

// Batch 87: +11 smoothui subfolders (phototab, rich-popover, user-account-avatar, job-listing, country-picker, apple-invites, sunburst/heatmap/gantt/choropleth charts, interface-sounds)
OS_LIVE_DEMOS['smoothui:phototab'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/phototab/index.tsx').then(({ default: Phototab }) => ({
    default: () => (
      <div className="w-60 max-h-40 overflow-hidden scale-[0.72] origin-center">
        <Phototab
          defaultTab="Motion"
          tabHeight={88}
          tabs={[
            { name: 'Motion', icon: <span>✦</span>, image: sample3 },
            { name: 'Charts', icon: <span>◔</span>, image: sample3 },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:rich-popover'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/rich-popover/index.tsx').then(({ default: RichTooltip }) => ({
    default: () => (
      <RichTooltip
        trigger={<span className="cursor-pointer rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-slate-100">Hover info</span>}
        title="React Uis"
        description="3,394+ self-hosted live demos."
        meta="MIT"
      />
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:user-account-avatar'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/user-account-avatar/index.tsx').then(({ default: UserAccountAvatar }) => ({
    default: () => (
      <div className="scale-[0.86] origin-center">
        <UserAccountAvatar
          user={{ name: 'Areeb Affan', email: 'dev@react-uis.local', avatar: sample3 }}
          orders={[{ id: 'ORD-1', date: 'Dec 2026', progress: 94, status: 'delivered' }]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:job-listing-component'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/job-listing-component/index.tsx').then(({ default: JobListingComponent, Resend }) => ({
    default: () => (
      <div className="w-64 max-h-40 overflow-hidden scale-[0.68] origin-center">
        <JobListingComponent
          jobs={[{
            company: 'Resend', title: 'UI Engineer', location: 'Remote',
            remote: 'Remote', salary: '$160k', job_time: 'Full-time',
            job_description: 'Build motion-first developer tools.',
            logo: <Resend className="size-6" />,
          }]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:country-picker'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/country-picker/index.tsx').then(({ default: CountryPicker }) => ({
    default: () => (
      <div className="w-52 scale-[0.84] origin-center">
        <CountryPicker
          open={false}
          onOpenChange={() => {}}
          value="IN"
          onValueChange={() => {}}
          countries={[
            { code: 'IN', name: 'India', dialCode: '+91' },
            { code: 'US', name: 'United States', dialCode: '+1' },
            { code: 'GB', name: 'United Kingdom', dialCode: '+44' },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:apple-invites'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/apple-invites/index.tsx').then(({ default: AppleInvites }) => ({
    default: () => (
      <div className="w-52 h-36 overflow-hidden scale-[0.64] origin-center flex items-center justify-center">
        <AppleInvites
          events={[{
            id: 1, title: 'Launch Night', subtitle: 'React Uis 2.0',
            location: 'Live', image: sample3, badge: 'New', participants: [],
          }]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:sunburst-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/sunburst-chart/index.tsx').then(({ SunburstChart, SunburstSegment }) => ({
    default: () => (
      <div className="w-36 h-32">
        <SunburstChart
          aria-label="Catalog"
          data={{ name: 'All', children: [{ name: 'UI', value: 60 }, { name: 'FX', value: 40 }] }}
        >
          <SunburstSegment />
        </SunburstChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:heatmap-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/heatmap-chart/index.tsx').then(({ HeatmapChart }) => ({
    default: () => (
      <div className="w-60 max-h-36 overflow-hidden scale-[0.76] origin-center">
        <HeatmapChart
          aria-label="Activity"
          data={[
            { bin: 0, bins: [{ bin: 0, count: 3, date: new Date(2026, 11, 1) }, { bin: 1, count: 7, date: new Date(2026, 11, 2) }] },
            { bin: 1, bins: [{ bin: 0, count: 5, date: new Date(2026, 11, 8) }, { bin: 1, count: 2, date: new Date(2026, 11, 9) }] },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:gantt-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/gantt-chart/index.tsx').then(({ GanttChart, GanttBars }) => ({
    default: () => (
      <div className="w-64 h-32 overflow-hidden scale-[0.72] origin-center">
        <GanttChart
          aria-label="Roadmap"
          data={[{ id: '1', label: 'Batch 87', start: '2026-12-01', end: '2026-12-10' }]}
        >
          <GanttBars />
        </GanttChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:choropleth-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/choropleth-chart/index.tsx').then(({ ChoroplethChart }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden flex items-center justify-center rounded-lg border border-white/10 bg-slate-950">
        <ChoroplethChart
          aria-label="Map"
          topology={{ type: 'Topology', objects: { regions: { type: 'GeometryCollection', geometries: [] } }, arcs: [] }}
          object="regions"
          data={[]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:interface-sounds'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/interface-sounds/index.tsx').then(({ InterfaceSoundProvider, SoundScope }) => ({
    default: () => (
      <InterfaceSoundProvider>
        <SoundScope scope="demo">
          <button type="button" className="rounded-lg border border-sky-400/40 bg-sky-500/20 px-3 py-1.5 text-xs text-sky-200">Interface Sounds Ready</button>
        </SoundScope>
      </InterfaceSoundProvider>
    ),
  }))
);

// Batch 88: +11 smoothui (sankey, context-menu, combobox, ai-input, image-gen, receipt-lift, pendulum-badge, parcel-stack, responsive-combobox, video-ambient, chart-shader-reveal)
OS_LIVE_DEMOS['smoothui:sankey-chart'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/sankey-chart/index.tsx').then(({ SankeyChart, SankeyNode, SankeyLink }) => ({
    default: () => (
      <div className="w-60 h-32">
        <SankeyChart
          aria-label="Flow"
          data={{
            nodes: [{ id: 'a', name: 'Source' }, { id: 'b', name: 'Live' }, { id: 'c', name: 'Build' }],
            links: [{ source: 'a', target: 'b', value: 70 }, { source: 'a', target: 'c', value: 30 }],
          }}
        >
          <SankeyLink /><SankeyNode />
        </SankeyChart>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:context-menu'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/context-menu/index.tsx').then(({ default: ContextMenu }) => ({
    default: () => (
      <ContextMenu items={[{ id: 'copy', label: 'Copy code' }, { id: 'view', label: 'Inspect' }]}>
        <div className="flex h-20 w-44 items-center justify-center rounded-lg border border-dashed border-white/20 text-xs text-slate-300">Right click here</div>
      </ContextMenu>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:combobox'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/combobox/index.tsx').then(({ default: Combobox }) => ({
    default: () => (
      <div className="w-48 scale-[0.86] origin-center">
        <Combobox
          aria-label="Framework"
          options={[{ value: 'react', label: 'React' }, { value: 'vite', label: 'Vite' }]}
          placeholder="Pick one..."
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:ai-input'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/ai-input/index.tsx').then(({ default: MorphSurface }) => ({
    default: () => <div className="scale-[0.82] origin-center"><MorphSurface /></div>,
  }))
);
OS_LIVE_DEMOS['smoothui:image-generation-panel'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/image-generation-panel/index.tsx').then((m) => {
    const C = m.default;
    return { default: () => <div className="w-64 max-h-40 overflow-hidden scale-[0.64] origin-center"><C /></div> };
  })
);
OS_LIVE_DEMOS['smoothui:receipt-lift'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/receipt-lift/index.tsx').then(({ default: ReceiptLift }) => ({
    default: () => <div className="w-60 max-h-40 overflow-hidden scale-[0.64] origin-center"><ReceiptLift receipt={{ vendor: 'React Uis', date: 'Dec 2026', total: '$0.00', lines: [{ label: '3,405 live demos', value: 'MIT' }] }} /></div>,
  }))
);
OS_LIVE_DEMOS['smoothui:pendulum-badge'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/pendulum-badge/index.tsx').then(({ default: PendulumBadge }) => ({
    default: () => (
      <div className="w-48 h-40 overflow-hidden flex items-center justify-center scale-[0.72] origin-center">
        <PendulumBadge firstName="Areeb" lastName="Affan" serial="UI-3405" detail="React Uis" />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:parcel-stack'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/parcel-stack/index.tsx').then(({ default: ParcelStack }) => ({
    default: () => <div className="w-48 h-36 overflow-hidden"><ParcelStack /></div>,
  }))
);
OS_LIVE_DEMOS['smoothui:responsive-combobox'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/responsive-combobox/index.tsx').then(({ default: ResponsiveCombobox }) => ({
    default: () => (
      <div className="w-48 scale-[0.86] origin-center">
        <ResponsiveCombobox
          label="Stack"
          options={[{ value: 'react', label: 'React' }, { value: 'tailwind', label: 'Tailwind' }]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:video-ambient'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/video-ambient/index.tsx').then((m) => {
    const C = m.default;
    return { default: () => <div className="w-52 h-28 overflow-hidden rounded-lg"><C alt="Ambient preview" poster={sample3} src="" /></div> };
  })
);
OS_LIVE_DEMOS['smoothui:chart-shader-reveal'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/chart-shader-reveal/index.tsx').then(({ ChartShaderReveal }) => ({
    default: () => (
      <div className="w-56 h-28 rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex items-center justify-center">
        <ChartShaderReveal>
          <div className="flex items-end gap-2 h-16 px-4">
            {[40, 68, 52, 90, 74].map((h, i) => <div key={i} className="w-5 rounded-t bg-sky-400" style={{ height: `${h}%` }} />)}
          </div>
        </ChartShaderReveal>
      </div>
    ),
  }))
);


// Batch 89: TipTap rich-text editors (kibo-ui 100%!, diceui 98.4%!), bundui floating-button, spectrumui final UI items
OS_LIVE_DEMOS['kibo-ui:editor'] = makeLazy(() =>
  import('../os-vendor/kibo-ui/editor.tsx').then(({ EditorProvider, EditorBubbleMenu, EditorFormatBold, EditorFormatItalic, EditorFormatStrike, EditorFormatCode }) => ({
    default: () => (
      <div className="w-60 rounded-lg border border-white/10 bg-slate-950/90 p-2 text-left text-xs text-slate-200 max-h-40 overflow-y-auto">
        <EditorProvider
          className="prose prose-invert max-w-none text-xs"
          content="<p><strong>Rich editor</strong> powered by TipTap. Type <code>/</code> for commands.</p>"
          placeholder="Start typing..."
        >
          <EditorBubbleMenu>
            <EditorFormatBold hideName />
            <EditorFormatItalic hideName />
            <EditorFormatStrike hideName />
            <EditorFormatCode hideName />
          </EditorBubbleMenu>
        </EditorProvider>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['diceui:editor'] = makeLazy(() =>
  import('../os-vendor/diceui/editor.tsx').then(({ Editor, EditorToolbar, EditorToolbarSeparator, EditorMark, EditorUndo, EditorRedo, EditorContent }) => ({
    default: () => (
      <div className="w-60 scale-[0.9] origin-center text-left">
        <Editor defaultValue="<p>Edit me with <strong>TipTap</strong> formatting.</p>" placeholder="Write something...">
          <EditorToolbar className="flex items-center gap-0.5 p-1 border-b border-white/10">
            <EditorUndo />
            <EditorRedo />
            <EditorToolbarSeparator />
            <EditorMark mark="bold" />
            <EditorMark mark="italic" />
            <EditorMark mark="strike" />
            <EditorMark mark="code" />
          </EditorToolbar>
          <EditorContent className="min-h-[60px] max-h-[84px] text-xs" />
        </Editor>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:floating-button'] = makeLazy(() =>
  import('../os-vendor/bundui/floating-button.tsx').then(({ FloatingButton, FloatingButtonItem }) => ({
    default: () => (
      <div className="flex h-36 items-end justify-center pb-3">
        <FloatingButton
          triggerContent={
            <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-lg font-bold text-slate-950 shadow-lg">+</button>
          }
        >
          <FloatingButtonItem>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-100 border border-white/15">A</span>
          </FloatingButtonItem>
          <FloatingButtonItem>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-100 border border-white/15">B</span>
          </FloatingButtonItem>
        </FloatingButton>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:stackedcircular-footer'] = makeLazy(() =>
  import('../os-vendor/spectrumui/stackedfooter.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="w-[460px] scale-[0.52] origin-center rounded-lg overflow-hidden">
          <C />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['spectrumui:image-preview'] = makeLazy(() =>
  import('../os-vendor/spectrumui/useone.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="w-40 h-36 overflow-hidden rounded-lg flex items-center justify-center scale-[0.42] origin-center">
          <C />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['spectrumui:tab-navbar'] = makeLazy(() =>
  import('../os-vendor/spectrumui/tabnavbar.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="w-[520px] scale-[0.48] origin-center bg-background rounded-md border border-border">
          <C />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['spectrumui:heading-with-anchor'] = makeLazy(() =>
  import('../os-vendor/spectrumui/heading-with-anchor.tsx').then(({ H2, H4, P }) => ({
    default: () => (
      <div className="flex flex-col gap-1.5 text-left px-3 py-2 max-w-[230px]">
        <H2 anchor="overview" className="text-base text-slate-100">Overview</H2>
        <H4 anchor="usage" className="text-sm text-sky-300">Quick Usage</H4>
        <P className="text-xs text-slate-400">Semantic headings with copyable anchors.</P>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:datetime-picker-and-time-input'] = makeLazy(() =>
  import('../os-vendor/spectrumui/date-picker-and-time-input.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="w-[560px] scale-[0.46] origin-center p-2 text-left">
          <C />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['spectrumui:animated-drawer'] = makeLazy(() =>
  import('../os-vendor/spectrumui/animated-drawer.tsx').then(({ AnimatedDrawer }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <AnimatedDrawer />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:loading-button-dependencies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/loading-button-dependencies.tsx').then(({ LoadingButton }) => ({
    default: function LoadingBtnDemo() {
      const [busy, setBusy] = useState(false);
      return (
        <LoadingButton
          loading={busy}
          onClick={() => {
            setBusy(true);
            setTimeout(() => setBusy(false), 1400);
          }}
          className="text-xs h-9 px-4"
        >
          {busy ? 'Saving...' : 'Click to Save'}
        </LoadingButton>
      );
    },
  }))
);
OS_LIVE_DEMOS['spectrumui:multiple-selector-dependencies'] = makeLazy(() =>
  import('../os-vendor/spectrumui/multiple-selector-dependencies.tsx').then(({ default: MultipleSelector }) => ({
    default: () => (
      <div className="w-56 text-left scale-[0.88] origin-center">
        <MultipleSelector
          defaultOptions={[
            { label: 'React', value: 'react' },
            { label: 'TypeScript', value: 'ts' },
            { label: 'Tailwind', value: 'tw' },
            { label: 'Motion', value: 'motion' },
          ]}
          placeholder="Select stack..."
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:icon-dependencies'] = makeLazy(() =>
  import('../components/icon.tsx').then(({ Icons }) => ({
    default: () => (
      <div className="grid grid-cols-4 gap-3 p-3 text-slate-200">
        <Icons.logo className="h-6 w-6" />
        <Icons.react className="h-6 w-6" />
        <Icons.tailwind className="h-6 w-6" />
        <Icons.gitHub className="h-6 w-6" />
        <Icons.radix className="h-6 w-6" />
        <Icons.npm className="h-6 w-6" />
        <Icons.google className="h-6 w-6" />
        <Icons.apple className="h-6 w-6" />
      </div>
    ),
  }))
);


// Batch 90: coss composer (100% visual!), tailark chart, smoothui chart/polar-chart, paceui widgets/ai, all 12 remaining bundui subfolders
OS_LIVE_DEMOS['coss:composer'] = makeLazy(() =>
  import('../components/ui/composer.jsx').then(({ Composer, ComposerInput, ComposerActions, ComposerActionGroup, ComposerSubmit }) => ({
    default: function CossComposerDemo() {
      const [val, setVal] = useState([]);
      const [sent, setSent] = useState('');
      return (
        <div className="w-56 text-left">
          <Composer value={val} onValueChange={setVal} onSubmit={(d) => { setSent('Sent!'); setVal([]); }}>
            <ComposerInput placeholder="Write a message..." className="min-h-[42px] text-xs" />
            <ComposerActions>
              <ComposerActionGroup align="end">
                <ComposerSubmit className="rounded bg-sky-500 px-2.5 py-1 text-[11px] font-semibold text-slate-950">Send</ComposerSubmit>
              </ComposerActionGroup>
            </ComposerActions>
          </Composer>
          {sent ? <p className="mt-1 text-[10px] text-emerald-400">{sent}</p> : null}
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['coss:p-composer-12'] = makeLazy(() =>
  import('../os-vendor/coss/p-composer-12.tsx').then((m) => {
    const C = m.default || m.Particle;
    return { default: () => <div className="w-60 scale-[0.86] origin-center text-left"><C /></div> };
  })
);
OS_LIVE_DEMOS['tailark:chart'] = makeLazy(() =>
  Promise.all([
    import('../os-vendor/tailark/chart.tsx'),
    import('recharts'),
  ]).then(([{ ChartContainer, ChartTooltip, ChartTooltipContent }, { BarChart, Bar, XAxis }]) => ({
    default: () => {
      const data = [
        { m: 'Jan', v: 186 }, { m: 'Feb', v: 305 }, { m: 'Mar', v: 237 },
        { m: 'Apr', v: 273 }, { m: 'May', v: 209 }, { m: 'Jun', v: 314 },
      ];
      return (
        <div className="w-56 h-32">
          <ChartContainer config={{ v: { label: 'Visits', color: '#38bdf8' } }} className="h-32 w-full">
            <BarChart data={data}>
              <XAxis dataKey="m" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="v" fill="#38bdf8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['smoothui:chart'] = makeLazy(() =>
  import('../components/smoothui/bar-chart/index.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="w-56 h-32 overflow-hidden flex items-center justify-center scale-[0.82] origin-center">
          <C
            data={[{ label: 'Q1', value: 42 }, { label: 'Q2', value: 68 }, { label: 'Q3', value: 54 }, { label: 'Q4', value: 89 }]}
            height={140}
          />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:polar-chart'] = makeLazy(() =>
  import('../components/smoothui/polar-chart/index.tsx').then(({ PolarFrame, usePolarFrame, radialWedgePath }) => ({
    default: function PolarChartDemo() {
      const frame = usePolarFrame('polar-demo', { size: 120 });
      const vals = [78, 52, 91, 64, 83];
      const colors = ['#38bdf8', '#818cf8', '#34d399', '#fbbf24', '#f472b6'];
      const step = 360 / vals.length;
      return (
        <div className="flex h-32 w-36 items-center justify-center">
          <PolarFrame
            aria-label="Polar chart preview"
            frame={frame}
            name="polar-demo"
            status="ready"
            interactive={false}
            focusable={false}
            hint=""
            announcement=""
          >
            {vals.map((v, i) => (
              <path
                key={i}
                d={radialWedgePath(0, (v / 100) * 52, i * step, (i + 1) * step - 5)}
                fill={colors[i]}
                opacity={0.88}
              />
            ))}
          </PolarFrame>
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['paceui:native-ai-follow-ups'] = makeLazy(() =>
  import('../os-vendor/paceui/native-ai-follow-ups.tsx').then(({ ChatSuggestions }) => ({
    default: function FollowUpsDemo() {
      const [picked, setPicked] = useState('');
      return (
        <div className="w-60 text-left flex flex-col gap-1.5">
          <ChatSuggestions
            suggestions={['Summarize', 'Explain code', 'Add tests']}
            onSelect={(s) => setPicked(s)}
          />
          {picked ? <span className="text-[10px] text-sky-300">Selected: {picked}</span> : null}
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['paceui:dashboard-widget-2'] = makeLazy(() =>
  import('../os-vendor/paceui/widget-2.tsx').then(({ Widget2 }) => ({
    default: () => <div className="flex items-center justify-center"><Widget2 /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:layout-widget-2'] = makeLazy(() =>
  import('../os-vendor/paceui/widget-2.tsx').then(({ Widget2 }) => ({
    default: () => <div className="flex items-center justify-center"><Widget2 /></div>,
  }))
);
for (const [k, w, sc] of [
  ['customer-reviews', 560, 0.4],
  ['testimonials-01', 640, 0.36],
  ['order-summaries-01', 640, 0.36],
  ['shopping-carts-01', 680, 0.34],
  ['shopping-carts-02', 420, 0.56],
  ['product-quickviews-01', 420, 0.52],
  ['product-quickviews-02', 420, 0.52],
  ['page-layouts-01', 640, 0.36],
  ['page-layouts-02', 640, 0.36],
  ['page-layouts-03', 640, 0.36],
  ['sidebar-layouts', 640, 0.36],
  ['store-navigations', 680, 0.34],
]) {
  OS_LIVE_DEMOS[`bundui:${k}`] = makeLazy(() =>
    import(`../os-vendor/bundui/${k}/page.tsx`).then((m) => {
      const C = m.default;
      return {
        default: () => (
          <div className="overflow-hidden rounded-lg border border-white/10 bg-background text-left" style={{ width: w, transform: `scale(${sc})`, transformOrigin: 'center' }}>
            <C />
          </div>
        ),
      };
    })
  );
}


// Batch 91: final 45 bundui subfolders (bundui -> 217 / 217 = 100.0%!)
const B91_BUNDUI_FINAL = ['accordion-with-plus-icon', 'alert-dialog', 'breadcrumb-default', 'breadcrumb-with-dropdown', 'breadcrumb-with-icon', 'calendar', 'carousel-01', 'carousel-02', 'carousel-03', 'chart', 'checkout-forms-02', 'collapsible', 'contact-sections', 'context-menu', 'data-table-02', 'data-table-03', 'date-picker', 'form-layouts-01', 'hero-sections-02', 'hero-sections-03', 'hover-card', 'input-otp', 'logo-clouds-01', 'logo-clouds-02', 'menubar', 'modal-dialogs-01', 'modal-dialogs-02', 'navbars-01', 'navbars-02', 'navbars-03', 'navbars-04', 'navigation-menu', 'pagination', 'product-cards-07', 'property-cards-01', 'property-cards-02', 'property-cards-03', 'property-cards-04', 'scroll-progress-bar-01', 'scroll-progress-bar-02', 'sign-in-forms-01', 'sign-in-forms-02', 'sign-in-forms-03', 'stat-cards-06', 'stat-cards-08', 'parallax-cards', 'ripple-effect-01', 'ripple-effect-02', 'ripple-effect-03', 'snowfall-animation', 'text-morph-animation'];
for (const k of B91_BUNDUI_FINAL) {
  OS_LIVE_DEMOS[`bundui:${k}`] = makeLazy(() =>
    import(`../os-vendor/bundui/${k}/page.tsx`).then((m) => {
      const C = m.default;
      const wide = /hero|navbar|contact|checkout|form-layout|logo-cloud|data-table|carousel|property-card|sign-in|navigation-menu/.test(k);
      const w = wide ? 560 : 380;
      const sc = wide ? 0.42 : 0.6;
      return {
        default: () => (
          <div className="overflow-hidden rounded-lg border border-white/10 bg-background text-left" style={{ width: w, transform: `scale(${sc})`, transformOrigin: 'center' }}>
            <C />
          </div>
        ),
      };
    })
  );
}


// Batch 92: +29 smoothui items via 6 clean local helper modules (smoothui -> ~461/466 = 98.9%!)
OS_LIVE_DEMOS['smoothui:fluid-hover-highlight'] = makeLazy(() =>
  Promise.all([
    import('../os-vendor/smoothui-mf/fluid-hover-highlight/index.tsx'),
    import('../components/smoothui/lib/use-fluid-hover.ts'),
  ]).then(([{ FluidHoverHighlight }, { useFluidHover }]) => ({
    default: function FluidHoverDemo() {
      const ref = useRef(null);
      const hover = useFluidHover(ref);
      const items = ['Overview', 'Analytics', 'Billing'];
      return (
        <div ref={ref} {...hover.handlers} className="relative flex flex-col gap-1 w-44 p-1.5 rounded-lg border border-white/10 bg-slate-900/80">
          <FluidHoverHighlight hover={hover} className="rounded-md bg-sky-500/20" />
          {items.map((lbl, i) => (
            <div key={lbl} ref={(el) => hover.registerItem(i, el)} className="relative z-10 px-3 py-1.5 text-xs text-slate-200 cursor-pointer rounded-md">{lbl}</div>
          ))}
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['smoothui:command'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/command/index.tsx').then(({ default: Command, CommandInput, CommandList, CommandGroup, CommandItem }) => ({
    default: () => (
      <div className="w-56 text-left rounded-lg border border-white/10 overflow-hidden bg-slate-950/90">
        <Command>
          <CommandInput placeholder="Search..." className="h-8 text-xs" />
          <CommandList className="max-h-28">
            <CommandGroup heading="Quick">
              <CommandItem className="text-xs">New File</CommandItem>
              <CommandItem className="text-xs">Settings</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:sidebar'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/sidebar/index.tsx').then((m) => {
    const Root = m.default || m.Sidebar;
    const Item = m.SidebarItem;
    return {
      default: () => (
        <div className="w-48 h-36 overflow-hidden rounded-lg border border-white/10 bg-slate-950/80 text-left">
          {Root && Item ? (
            <Root className="p-2">
              <Item active label="Dashboard" />
              <Item label="Projects" />
              <Item label="Team" />
            </Root>
          ) : (
            <div className="p-3 text-xs text-slate-300">Sidebar</div>
          )}
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:fold-tunnel'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/fold-tunnel/index.tsx').then(({ default: FoldTunnel }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-lg">
        <FoldTunnel
          className="h-32"
          items={[
            { label: 'One', src: sample3 },
            { label: 'Two', src: sample4 },
            { label: 'Three', src: sample5 },
            { label: 'Four', src: sample6 },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:prism-mosaic'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/prism-mosaic/index.tsx').then(({ default: PrismMosaic }) => ({
    default: () => (
      <div className="w-56 h-32 overflow-hidden rounded-lg">
        <PrismMosaic
          className="h-32 w-56"
          tiles={[
            { id: '1', src: sample3, alt: 'Tile 1', aspectRatio: 1, width: 42, x: 4, y: 6 },
            { id: '2', src: sample4, alt: 'Tile 2', aspectRatio: 1, width: 38, x: 46, y: 12 },
            { id: '3', src: sample5, alt: 'Tile 3', aspectRatio: 1, width: 34, x: 24, y: 46 },
          ]}
        />
      </div>
    ),
  }))
);
const B92_SMOOTHUI_SECTIONS = [
  ['team-1', 640, 0.34], ['team-2', 640, 0.34],
  ['testimonials-1', 640, 0.34], ['testimonials-2', 640, 0.34], ['testimonials-3', 640, 0.34],
  ['cta-2', 620, 0.36], ['header-2', 680, 0.32], ['header-3', 680, 0.32],
  ['features-3', 640, 0.34],
];
for (const [k, w, sc] of B92_SMOOTHUI_SECTIONS) {
  OS_LIVE_DEMOS[`smoothui:${k}`] = makeLazy(() =>
    import(`../os-vendor/smoothui-mf/${k}/index.tsx`).then((m) => {
      const C = m.default;
      return {
        default: () => (
          <div className="overflow-hidden rounded-lg border border-white/10 bg-background text-left" style={{ width: w, transform: `scale(${sc})`, transformOrigin: 'center' }}>
            <C />
          </div>
        ),
      };
    })
  );
}
OS_LIVE_DEMOS['smoothui:figma-comment'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/figma-comment/index.tsx').then(({ default: FigmaComment }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <FigmaComment authorName="Maya Solis" authorAvatar={sample3} comment="Love this transition!" />
      </div>
    ),
  }))
);
const B92_SMOOTHUI_CURSOR_STAGE = [
  'ink-invert-cursor', 'loupe-caption', 'orbit-type-cursor', 'pixel-loupe',
  'proof-cursor', 'survey-cursor', 'echo-rings',
  'echo-basin', 'crystal-loupe', 'facet-drift', 'prism-sweep-transition',
  'rime-pane', 'thermal-print', 'type-scanner',
];
for (const k of B92_SMOOTHUI_CURSOR_STAGE) {
  OS_LIVE_DEMOS[`smoothui:${k}`] = makeLazy(() =>
    import(`../os-vendor/smoothui-mf/${k}/index.tsx`).then((m) => {
      const C = m.default || Object.values(m).find((v) => typeof v === 'function');
      return {
        default: () => (
          <div className="w-56 h-28 overflow-hidden rounded-lg border border-white/10 bg-slate-950/80 flex items-center justify-center relative">
            <C>
              <div className="px-3 py-2 text-xs font-semibold text-sky-300">Hover Preview</div>
            </C>
          </div>
        ),
      };
    })
  );
}


// Batch 93: final 14 eldoraui sections (eldoraui -> 55/55 = 100.0%!) + smoothui:shared (462/466 = 99.1%!)
const B93_ELDORA_MAP = [
  ['cta-01', 'cta', 680, 0.32],
  ['cta-02', 'cta-02', 640, 0.34],
  ['cta-03', 'cta-03', 620, 0.36],
  ['footer-01', 'footer', 680, 0.32],
  ['header-01', 'navbar', 680, 0.32],
  ['header-02', 'nav-menu', 560, 0.42],
  ['logo-cloud-01', 'logo-cloud', 640, 0.34],
  ['logo-cloud-04', 'logo-cloud-04', 520, 0.44],
  ['pricing-01', 'pricing', 680, 0.32],
  ['pricing-02', 'pricing-table', 680, 0.32],
];
for (const [key, file, w, sc] of B93_ELDORA_MAP) {
  OS_LIVE_DEMOS[`eldoraui:${key}`] = makeLazy(() =>
    import(`../os-vendor/eldoraui/${file}.tsx`).then((m) => {
      const C = m.default || Object.values(m).find((v) => typeof v === 'function');
      return {
        default: () => (
          <div className="overflow-hidden rounded-lg border border-white/10 bg-background text-left" style={{ width: w, transform: `scale(${sc})`, transformOrigin: 'center' }}>
            <C />
          </div>
        ),
      };
    })
  );
}
OS_LIVE_DEMOS['eldoraui:features-01'] = makeLazy(() =>
  import('../os-vendor/eldoraui/features.tsx').then(({ Features }) => ({
    default: () => (
      <div className="w-[680px] scale-[0.32] origin-center overflow-hidden rounded-lg border border-white/10 bg-background text-left">
        <Features
          data={[
            { id: 1, title: 'Instant Previews', content: 'Every component runs live locally.', image: sample3 },
            { id: 2, title: 'Zero External CDNs', content: 'All assets are bundled safely.', image: sample4 },
            { id: 3, title: 'Accessible Motion', content: 'Built with reduced-motion support.', image: sample5 },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['eldoraui:testimonal-02'] = makeLazy(() =>
  import('../os-vendor/eldoraui/testimonals.tsx').then(({ Testimonials }) => ({
    default: () => (
      <div className="w-[680px] scale-[0.32] origin-center overflow-hidden rounded-lg border border-white/10 bg-background text-left">
        <Testimonials />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['eldoraui:logo-cloud-03'] = makeLazy(() =>
  import('../os-vendor/eldoraui/marquee.tsx').then(({ Marquee }) => ({
    default: () => (
      <div className="w-56 overflow-hidden">
        <Marquee className="[--duration:14s]">
          {['Acme', 'Northstar', 'Harbor', 'Kite'].map((b) => (
            <span key={b} className="mx-2 rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-semibold">{b}</span>
          ))}
        </Marquee>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['eldoraui:testimonal-01'] = makeLazy(() =>
  import('../os-vendor/eldoraui/carousel.tsx').then(({ Carousel, CarouselContent, CarouselItem }) => ({
    default: () => (
      <div className="w-56 text-left">
        <Carousel>
          <CarouselContent>
            {['Super smooth motion!', 'Clean Tailwind API.', 'Zero runtime overhead.'].map((q, i) => (
              <CarouselItem key={i}>
                <div className="rounded-lg border border-border bg-card p-3 text-xs text-foreground">"{q}"</div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:shared'] = makeLazy(() =>
  import('../components/smoothui/shared.tsx').then(({ AnimatedGroup, AnimatedText }) => ({
    default: () => (
      <AnimatedGroup className="flex flex-col items-center gap-1 p-3 text-center">
        <AnimatedText as="h3" className="text-sm font-bold text-sky-300">SmoothUI Shared</AnimatedText>
        <AnimatedText as="p" className="text-[11px] text-slate-400">AnimatedGroup &amp; AnimatedText primitives</AnimatedText>
      </AnimatedGroup>
    ),
  }))
);


// Batch 94: final 3 genuine self-contained items -> 3,532 / 3,605 = 98.0%!
OS_LIVE_DEMOS['animate-ui:buttons-github-stars'] = makeLazy(() =>
  import('../os-vendor/animate-ui/buttons-github-stars.tsx').then(({ GitHubStarsButton }) => ({
    default: () => <div className="flex items-center justify-center"><GitHubStarsButton /></div>,
  }))
);
OS_LIVE_DEMOS['paceui:free-dashboard-template'] = makeLazy(() =>
  import('../os-vendor/paceui/free-dashboard-template-widget-1.tsx').then(({ Widget1 }) => ({
    default: () => <div className="flex items-center justify-center gap-2 text-xs text-slate-300"><Widget1 /><span>Referral Dialog</span></div>,
  }))
);
OS_LIVE_DEMOS['paceui:native-ai-resend-pricing'] = makeLazy(() =>
  import('../os-vendor/paceui/native-ai-resend-pricing.tsx').then(({ ChatSuggestions }) => ({
    default: function PricingSuggestionsDemo() {
      const [picked, setPicked] = useState('');
      return (
        <div className="w-60 text-left flex flex-col gap-1.5">
          <ChatSuggestions suggestions={['Free Tier', 'Pro Plan', 'Enterprise']} onSelect={setPicked} />
          {picked ? <span className="text-[10px] text-sky-300">Selected: {picked}</span> : null}
        </div>
      );
    },
  }))
);


// Batch 95: CDP blank-card polish — pass real children & offline-safe props to 14 blank cards
OS_LIVE_DEMOS['smoothui:github-stars-animation'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/github-stars-animation/index.tsx').then(({ default: GitHubStarsAnimation }) => ({
    default: () => (
      <div className="scale-[0.82] origin-center">
        <GitHubStarsAnimation
          owner="react-uis"
          repo="gallery"
          starCount={12840}
          stargazers={[
            { login: 'maya', avatar_url: sample3, html_url: '#' },
            { login: 'liam', avatar_url: sample4, html_url: '#' },
            { login: 'aria', avatar_url: sample5, html_url: '#' },
            { login: 'noah', avatar_url: sample6, html_url: '#' },
          ]}
        />
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:tilt-card'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/tilt-card/index.tsx').then(({ default: TiltCard }) => ({
    default: () => (
      <TiltCard className="w-48 rounded-xl border border-white/15 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 p-4 text-left">
        <p className="text-xs font-bold text-white">3D Tilt Card</p>
        <p className="mt-1 text-[11px] text-slate-300">Move cursor for glare &amp; parallax depth.</p>
      </TiltCard>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:dynamic-island'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/dynamic-island/index.tsx').then((m) => {
    const DynamicIsland = m.DynamicIsland || m.default;
    return {
      default: () => (
        <div className="scale-[0.82] origin-center flex flex-col items-center gap-1">
          <DynamicIsland />
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:siri-orb'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/siri-orb/index.tsx').then((m) => {
    const SiriOrb = m.SiriOrb || m.default;
    return {
      default: () => (
        <div className="flex flex-col items-center justify-center gap-1.5">
          <SiriOrb size="88px" />
          <span className="text-[10px] font-medium text-slate-400">Listening</span>
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:accordion'] = makeLazy(() =>
  import('../os-vendor/smoothui/accordion.tsx').then(({ AccordionRoot, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel }) => ({
    default: () => (
      <div className="w-56 text-left text-xs">
        <AccordionRoot defaultValue={['a']}>
          <AccordionItem value="a" className="border-b border-white/10">
            <AccordionHeader><AccordionTrigger className="flex w-full justify-between py-2 font-medium text-slate-200">SmoothUI Motion</AccordionTrigger></AccordionHeader>
            <AccordionPanel className="pb-2 text-[11px] text-slate-400">CSS height animated panel.</AccordionPanel>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionHeader><AccordionTrigger className="flex w-full justify-between py-2 font-medium text-slate-200">Reduced Motion</AccordionTrigger></AccordionHeader>
            <AccordionPanel className="pb-2 text-[11px] text-slate-400">Respects system preference.</AccordionPanel>
          </AccordionItem>
        </AccordionRoot>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:collapsible'] = makeLazy(() =>
  import('../os-vendor/smoothui/collapsible.tsx').then(({ CollapsibleRoot, CollapsibleTrigger, CollapsiblePanel }) => ({
    default: () => (
      <div className="w-52 text-left text-xs">
        <CollapsibleRoot defaultOpen>
          <CollapsibleTrigger className="w-full rounded-md border border-white/15 bg-slate-900 px-3 py-1.5 text-left font-medium text-slate-200">Details ▾</CollapsibleTrigger>
          <CollapsiblePanel className="mt-1.5 rounded-md bg-slate-900/60 p-2 text-[11px] text-slate-400">Collapsible panel content.</CollapsiblePanel>
        </CollapsibleRoot>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:tabs'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/tabs/index.tsx').then(({ TabsRoot, TabsList, TabsTab, TabsPanel, TabsIndicator }) => ({
    default: () => (
      <div className="w-56 text-left text-xs">
        <TabsRoot defaultValue="design">
          <TabsList className="relative flex gap-2 border-b border-white/10 pb-1">
            <TabsTab value="design" className="px-2 py-1 text-slate-200">Design</TabsTab>
            <TabsTab value="code" className="px-2 py-1 text-slate-400">Code</TabsTab>
            <TabsIndicator />
          </TabsList>
          <TabsPanel value="design" className="pt-2 text-[11px] text-slate-300">Spring animated indicator.</TabsPanel>
          <TabsPanel value="code" className="pt-2 text-[11px] text-slate-300">Copy-ready TSX snippet.</TabsPanel>
        </TabsRoot>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:toggle-group'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/toggle-group/index.tsx').then(({ ToggleGroupRoot, ToggleGroupItem }) => ({
    default: () => (
      <ToggleGroupRoot defaultValue={['left']} className="flex gap-1 rounded-lg border border-white/10 bg-slate-900 p-1">
        <ToggleGroupItem value="left" className="rounded px-2.5 py-1 text-xs text-slate-200">Left</ToggleGroupItem>
        <ToggleGroupItem value="center" className="rounded px-2.5 py-1 text-xs text-slate-200">Center</ToggleGroupItem>
        <ToggleGroupItem value="right" className="rounded px-2.5 py-1 text-xs text-slate-200">Right</ToggleGroupItem>
      </ToggleGroupRoot>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:checkbox-group'] = makeLazy(() =>
  import('../os-vendor/smoothui/checkbox-group.tsx').then(({ CheckboxGroup, CheckboxGroupItem }) => ({
    default: () => (
      <div className="w-48 text-left text-xs">
        <CheckboxGroup defaultValue={['react']} allValues={['react', 'motion']}>
          <div className="flex flex-col gap-1.5 text-slate-200">
            <CheckboxGroupItem value="react" label="React 19" />
            <CheckboxGroupItem value="motion" label="Motion" />
          </div>
        </CheckboxGroup>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:field'] = makeLazy(() =>
  import('../os-vendor/smoothui/field.tsx').then(({ default: Field, FieldLabel, FieldControl, FieldDescription }) => ({
    default: () => (
      <div className="w-52 text-left text-xs">
        <Field>
          <FieldLabel className="block font-medium text-slate-200">Email</FieldLabel>
          <FieldControl placeholder="you@react-uis.dev" className="mt-1 w-full rounded border border-white/15 bg-slate-900 px-2.5 py-1 text-xs text-slate-100" />
          <FieldDescription className="mt-1 text-[10px] text-slate-400">We never share your email.</FieldDescription>
        </Field>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:radio-group'] = makeLazy(() =>
  import('../os-vendor/smoothui/radio-group.tsx').then(({ RadioGroup, Radio }) => ({
    default: () => (
      <div className="w-48 text-left text-xs">
        <RadioGroup defaultValue="pro" className="flex flex-col gap-1.5 text-slate-200">
          <Radio value="free" label="Free Plan" />
          <Radio value="pro" label="Pro Plan" />
        </RadioGroup>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:chart-dither-pattern'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/chart-dither-pattern/index.tsx').then(({ ChartDitherPattern }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1">
        <svg width="160" height="72" viewBox="0 0 160 72" className="rounded-lg border border-white/10 bg-slate-950">
          <defs>
            <ChartDitherPattern id="cdp-b95" color="#38bdf8" size={4} />
          </defs>
          <rect x="8" y="18" width="40" height="46" rx="4" fill="url(#cdp-b95)" />
          <rect x="60" y="10" width="40" height="54" rx="4" fill="url(#cdp-b95)" />
          <rect x="112" y="28" width="40" height="36" rx="4" fill="url(#cdp-b95)" />
        </svg>
        <span className="text-[10px] text-slate-400">Bayer 4×4 dither</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:gooey-filter'] = makeLazy(() =>
  import('../os-vendor/smoothui/gooey-filter.tsx').then((m) => {
    const GooeyFilter = m.GooeyFilter || m.default;
    return {
      default: () => (
        <div className="flex flex-col items-center gap-1">
          <GooeyFilter>
            <div className="flex items-center -space-x-2">
              <span className="h-9 w-9 rounded-full bg-sky-400" />
              <span className="h-9 w-9 rounded-full bg-indigo-400" />
              <span className="h-9 w-9 rounded-full bg-cyan-300" />
            </div>
          </GooeyFilter>
          <span className="text-[10px] text-slate-400">Gooey SVG filter</span>
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:liquid-cluster'] = makeLazy(() =>
  import('../os-vendor/smoothui/liquid-cluster.tsx').then(({ default: LiquidCluster }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 scale-90 origin-center">
        <LiquidCluster expanded />
        <span className="text-[10px] text-slate-400">Liquid Cluster</span>
      </div>
    ),
  }))
);


// Batch 96: real blank-card bug fixes (floating-paths NaN position, bento-grid empty, sortable-list, bokeh-flight, etc.)
OS_LIVE_DEMOS['bundui:floating-paths'] = makeLazy(() =>
  import('../os-vendor/bundui/floating-paths.tsx').then(({ FloatingPathsBackground }) => ({
    default: () => (
      <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-white/10 bg-slate-950">
        <FloatingPathsBackground position={1} className="h-full w-full flex items-center justify-center">
          <span className="relative z-10 text-sm font-bold tracking-tight text-white">Floating Paths</span>
        </FloatingPathsBackground>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:fluid-particles'] = makeLazy(() =>
  import('../os-vendor/bundui/fluid-particles.tsx').then(({ default: FluidParticles }) => ({
    default: () => (
      <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-white/10 bg-slate-950 flex items-center justify-center">
        <FluidParticles />
        <span className="relative z-10 text-xs font-semibold text-sky-200 pointer-events-none">Fluid Particles</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:meteor-shower-animation'] = makeLazy(() =>
  import('../os-vendor/bundui/meteor-shower.tsx').then(({ default: MeteorShower }) => ({
    default: () => (
      <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-white/10 bg-slate-950 flex items-center justify-center">
        <MeteorShower />
        <span className="relative z-10 text-xs font-semibold text-slate-200 pointer-events-none">Meteor Shower</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:stars'] = makeLazy(() =>
  import('../os-vendor/bundui/stars.tsx').then(({ StarsBackground }) => ({
    default: () => (
      <div className="relative h-32 w-60 overflow-hidden rounded-xl border border-white/10 bg-slate-950 flex items-center justify-center">
        <StarsBackground className="absolute inset-0 h-full w-full" />
        <span className="relative z-10 text-xs font-semibold text-slate-100 pointer-events-none">Stars Background</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:bento-grid'] = makeLazy(() =>
  import('../os-vendor/spectrumui/bento-grid.tsx').then(({ BentoGrid }) => ({
    default: () => (
      <div className="w-60 p-2 text-left">
        <BentoGrid className="!grid-cols-2 !gap-2">
          {['Motion', 'Shaders', 'Charts', 'Forms'].map((t) => (
            <div key={t} className="rounded-lg border border-white/10 bg-slate-900/90 p-2.5">
              <div className="text-[11px] font-semibold text-sky-300">{t}</div>
              <div className="text-[9px] text-slate-400">Live preview</div>
            </div>
          ))}
        </BentoGrid>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:sortable-list'] = makeLazy(() =>
  import('../os-vendor/cult-ui/sortable-list.tsx').then(({ default: SortableList }) => ({
    default: function SortableListDemo() {
      const [items, setItems] = useState([
        { id: 1, text: 'Design tokens', description: 'Colors & spacing', checked: true },
        { id: 2, text: 'Motion springs', description: 'Tactile feedback', checked: false },
        { id: 3, text: 'Ship gallery', description: '3,530+ live', checked: false },
      ]);
      return (
        <div className="w-56 max-h-36 overflow-hidden scale-[0.78] origin-center text-left">
          <SortableList
            items={items}
            setItems={setItems}
            onCompleteItem={(id) => setItems((prev) => prev.map((it) => (it.id === id ? { ...it, checked: !it.checked } : it)))}
            renderItem={(item) => (
              <div className="rounded border border-white/10 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-100">{item.text}</div>
            )}
          />
        </div>
      );
    },
  }))
);
OS_LIVE_DEMOS['tailark:sources'] = makeLazy(() =>
  import('../os-vendor/tailark/sources.tsx').then(({ Source, SourceTrigger, SourceContent }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5">
        <Source href="https://syedareeb06.github.io/animations/">
          <SourceTrigger label="react-uis.dev" showFavicon={false} />
          <SourceContent title="React Uis" description="3,532 self-hosted live demos" />
        </Source>
        <span className="text-[10px] text-slate-400">Inline citation source</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['smoothui:bokeh-flight'] = makeLazy(() =>
  import('../os-vendor/smoothui/bokeh-flight.tsx').then(({ default: BokehFlight }) => ({
    default: () => (
      <div className="relative h-32 w-56 overflow-hidden rounded-xl border border-white/10 bg-slate-950 flex items-center justify-center">
        <BokehFlight className="absolute inset-0 h-full w-full" images={[sample3, sample4, sample5, sample6]} />
        <span className="relative z-10 text-xs font-bold text-white drop-shadow pointer-events-none">Bokeh Flight</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:poll-widget'] = makeLazy(() =>
  import('../os-vendor/cult-ui/poll-widget.tsx').then(({ PollWidgetRoot, PollWidgetContent }) => ({
    default: () => (
      <div className="w-56 scale-[0.82] origin-center rounded-lg border border-white/10 bg-slate-900/90 p-2 text-left">
        <PollWidgetRoot
          question="Best animation lib?"
          options={[{ id: 'm', label: 'Motion' }, { id: 'g', label: 'GSAP' }]}
          votes={{ m: 32, g: 18 }}
          onVote={() => {}}
        >
          <PollWidgetContent />
        </PollWidgetRoot>
        <div className="mt-1 flex justify-between text-[10px] text-slate-400">
          <span>Motion · 64%</span><span>GSAP · 36%</span>
        </div>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['cult-ui:terminal-animation'] = makeLazy(() =>
  import('../os-vendor/cult-ui/terminal-animation.tsx').then(({ TerminalAnimationRoot, TerminalAnimationContainer, TerminalAnimationWindow, defaultTerminalTabs }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1">
        <div className="w-64 max-h-32 overflow-hidden scale-[0.6] origin-center rounded-lg border border-white/10">
          <TerminalAnimationRoot tabs={defaultTerminalTabs}>
            <TerminalAnimationContainer>
              <TerminalAnimationWindow />
            </TerminalAnimationContainer>
          </TerminalAnimationRoot>
        </div>
        <span className="text-[10px] text-slate-400">Terminal Animation</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:color-swatch-picker'] = makeLazy(() =>
  import('../os-vendor/intentui/color-swatch-picker.tsx').then(({ ColorSwatchPicker, ColorSwatchPickerItem }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5">
        <ColorSwatchPicker className="flex gap-2">
          {['#38bdf8', '#a855f7', '#34d399', '#f43f5e'].map((c) => (
            <ColorSwatchPickerItem key={c} color={c} />
          ))}
        </ColorSwatchPicker>
        <span className="text-[10px] text-slate-400">Color Swatches</span>
      </div>
    ),
  }))
);


// Batch 97: final polish for remaining 16 minimal cards (drive uniqueBlanks -> 0!)
OS_LIVE_DEMOS['smoothui:spinner'] = makeLazy(() =>
  import('../os-vendor/smoothui/spinner.tsx').then((m) => { const Spinner = m.Spinner || m.default; return ({
    default: () => (
      <div className="flex flex-col items-center justify-center gap-1.5">
        <Spinner />
        <span className="text-[10px] text-slate-400">Loading...</span>
      </div>
    ),
  }); })
);
OS_LIVE_DEMOS['smoothui:grid-loader'] = makeLazy(() =>
  import('../os-vendor/smoothui/grid-loader.tsx').then((m) => {
    const C = m.default;
    return {
      default: () => (
        <div className="flex flex-col items-center justify-center gap-1.5 scale-90 origin-center">
          <C />
          <span className="text-[10px] text-slate-400">Grid Loader</span>
        </div>
      ),
    };
  })
);
OS_LIVE_DEMOS['smoothui:chart-shader-reveal'] = makeLazy(() =>
  import('../os-vendor/smoothui-mf/chart-shader-reveal/index.tsx').then(({ ChartShaderReveal }) => ({
    default: () => (
      <div className="w-56 h-28 rounded-lg overflow-hidden border border-white/10 bg-slate-950 flex flex-col items-center justify-center gap-1">
        <ChartShaderReveal>
          <div className="flex items-end gap-2 h-14 px-4">
            {[40, 68, 52, 90, 74].map((h, i) => <div key={i} className="w-5 rounded-t bg-sky-400" style={{ height: `${h}%` }} />)}
          </div>
        </ChartShaderReveal>
        <span className="text-[10px] text-slate-400">Shader Reveal</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['spectrumui:dynamic-island'] = makeLazy(() =>
  import('../os-vendor/spectrumui/dynamic-island.tsx').then(({ DynamicIsland }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 scale-[0.82] origin-center">
        <DynamicIsland />
        <span className="text-[10px] text-slate-400">Dynamic Island</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:color-picker'] = makeLazy(() =>
  import('../os-vendor/intentui/color-picker.tsx').then(({ ColorPicker }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 scale-90 origin-center">
        <ColorPicker label="Accent" defaultValue="#38bdf8" />
        <span className="text-[10px] text-slate-400">Color Picker</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:stagger-on-scroll'] = makeLazy(() =>
  import('../os-vendor/paceui/stagger-on-scroll.tsx').then(({ StaggerOnScroll }) => ({
    default: () => (
      <StaggerOnScroll effect="scale" className="grid grid-cols-3 gap-2">
        {['01', '02', '03'].map((n) => (
          <div key={n} className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/15 bg-sky-500/15 text-xs font-bold text-sky-300">{n}</div>
        ))}
      </StaggerOnScroll>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:notification-1'] = makeLazy(() =>
  import('../os-vendor/paceui/notification-1.tsx').then(({ Notification1 }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1">
        <div className="w-56 max-h-36 overflow-hidden scale-[0.82] origin-center flex items-center justify-center">
          <Notification1 />
        </div>
        <span className="text-[10px] text-slate-400">Notifications</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['paceui:dot-loader'] = makeLazy(() =>
  import('../os-vendor/paceui/dot-loader.tsx').then(({ DotLoader }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5">
        <DotLoader frames={[[0,1,9,10],[2,3,11,12],[4,5,13,14]]} />
        <span className="text-[10px] text-slate-400">LED Matrix Loader</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:progress'] = makeLazy(() =>
  import('../os-vendor/bundui/progress.tsx').then((m) => { const ProgressDemo = m.ProgressDemo || m.default; return ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 w-52">
        <ProgressDemo />
        <span className="text-[10px] text-slate-400">66% Complete</span>
      </div>
    ),
  }); })
);
OS_LIVE_DEMOS['coss:p-progress-1'] = makeLazy(() =>
  import('../os-vendor/coss/p-progress-1.tsx').then(({ default: C }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 w-52">
        <C />
        <span className="text-[10px] text-slate-400">Progress</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['hextaui:skeleton'] = makeLazy(() =>
  import('../os-vendor/hextaui/skeleton.tsx').then(({ Skeleton }) => ({
    default: () => (
      <div className="flex flex-col gap-1.5 w-48">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-full" />
        <span className="text-[10px] text-slate-400">Loading placeholder</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['intentui:skeleton'] = makeLazy(() =>
  import('../os-vendor/intentui/skeleton.tsx').then(({ Skeleton }) => ({
    default: () => (
      <div className="flex flex-col gap-1.5 w-48">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-full" />
        <span className="text-[10px] text-slate-400">Skeleton</span>
      </div>
    ),
  }))
);
OS_LIVE_DEMOS['bundui:skeleton'] = makeLazy(() =>
  import('../os-vendor/bundui/skeleton.tsx').then((m) => { const SkeletonDemo = m.SkeletonDemo || m.default; return ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 scale-90 origin-center">
        <SkeletonDemo />
        <span className="text-[10px] text-slate-400">Skeleton</span>
      </div>
    ),
  }); })
);
OS_LIVE_DEMOS['smoothui:skeleton'] = makeLazy(() =>
  import('../os-vendor/smoothui/skeleton.tsx').then((m) => { const Skeleton = m.Skeleton || m.default; return ({
    default: () => (
      <div className="flex flex-col gap-1.5 w-48">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-3 w-full" />
        <span className="text-[10px] text-slate-400">Shimmer placeholder</span>
      </div>
    ),
  }); })
);
OS_LIVE_DEMOS['spectrumui:skeleton-card'] = makeLazy(() =>
  import('../os-vendor/spectrumui/skeleton-card.tsx').then(({ SkeletonCard }) => ({
    default: () => (
      <div className="flex flex-col items-center gap-1.5 scale-[0.86] origin-center">
        <SkeletonCard />
        <span className="text-[10px] text-slate-400">Skeleton Card</span>
      </div>
    ),
  }))
);


// Batch 98: final 73 items -> 3,605 / 3,605 = 100.0% across all 17 registries!
const b98 = (pick) => makeLazy(() => import('../os-vendor/final-73-demos.tsx').then((m) => ({ default: () => pick(m) })));

OS_LIVE_DEMOS['animate-ui:components-page-transition'] = b98((m) => <m.PageTransitionDemo label="Page Transition" />);
OS_LIVE_DEMOS['animate-ui:components-page-transition-react-router'] = b98((m) => <m.PageTransitionDemo label="Page Transition · RR" />);
OS_LIVE_DEMOS['animate-ui:components-page-transition-tanstack-router'] = b98((m) => <m.PageTransitionDemo label="Page Transition · TSR" />);

OS_LIVE_DEMOS['coss:use-composer-editor'] = b98((m) => <m.HookComposerDemo />);
OS_LIVE_DEMOS['coss:use-copy-to-clipboard'] = b98((m) => <m.HookClipboardDemo title="useCopyToClipboard" />);
OS_LIVE_DEMOS['coss:use-media-query'] = b98((m) => <m.HookMediaDemo title="useMediaQuery" />);

OS_LIVE_DEMOS['diceui:media-player'] = b98((m) => <m.MediaPlayerDemo />);

OS_LIVE_DEMOS['hextaui:use-autosize'] = b98((m) => <m.HookAutosizeDemo title="useAutosize" />);
OS_LIVE_DEMOS['hextaui:use-button-feedback'] = b98((m) => <m.HookFeedbackDemo title="useButtonFeedback" />);
OS_LIVE_DEMOS['hextaui:use-composed-ref'] = b98((m) => <m.HookRefDemo title="useComposedRef" />);
OS_LIVE_DEMOS['hextaui:use-delayed-loading'] = b98((m) => <m.HookDelayedLoadingDemo />);
OS_LIVE_DEMOS['hextaui:use-held-keys'] = b98((m) => <m.HookHeldKeysDemo />);
OS_LIVE_DEMOS['hextaui:use-invalid-shake'] = b98((m) => <m.HookShakeDemo />);
OS_LIVE_DEMOS['hextaui:use-merged-ref'] = b98((m) => <m.HookRefDemo title="useMergedRef" />);
OS_LIVE_DEMOS['hextaui:use-pagination'] = b98((m) => <m.HookPaginationDemo />);
OS_LIVE_DEMOS['hextaui:use-today'] = b98((m) => <m.HookTodayDemo />);

for (const v of ['01', '02', '03']) {
  OS_LIVE_DEMOS[`intentui:auth-${v}`] = b98((m) => <m.IntentAuthDemo variant={v} />);
  OS_LIVE_DEMOS[`intentui:chart-${v}`] = b98((m) => <m.IntentChartDemo variant={v} />);
}
for (const v of ['01', '02', '03', '04', '05']) {
  OS_LIVE_DEMOS[`intentui:navbar-${v}`] = b98((m) => <m.IntentNavbarDemo variant={v} />);
}
for (const v of ['01', '02', '03', '04', '05', '06', '07', '08', '09', '12', '15', '16', '17', '18', '19']) {
  OS_LIVE_DEMOS[`intentui:sidebar-${v}`] = b98((m) => <m.IntentSidebarDemo variant={v} />);
}
OS_LIVE_DEMOS['intentui:use-clipboard'] = b98((m) => <m.HookClipboardDemo title="useClipboard" />);
OS_LIVE_DEMOS['intentui:use-media-query'] = b98((m) => <m.HookMediaDemo title="useMediaQuery" />);
OS_LIVE_DEMOS['intentui:use-mobile'] = b98((m) => <m.HookMediaDemo title="useMobile" />);

OS_LIVE_DEMOS['kokonutui:use-auto-resize-textarea'] = b98((m) => <m.HookAutosizeDemo title="useAutoResizeTextarea" />);
OS_LIVE_DEMOS['kokonutui:use-click-outside'] = b98((m) => <m.HookClickOutsideDemo />);
OS_LIVE_DEMOS['kokonutui:use-copy-to-clipboard'] = b98((m) => <m.HookClipboardDemo title="useCopyToClipboard" />);
OS_LIVE_DEMOS['kokonutui:use-mobile'] = b98((m) => <m.HookMediaDemo title="useMobile" />);

OS_LIVE_DEMOS['magicui:tweet-card'] = b98((m) => <m.OfflineTweetCard label="Tweet Card" />);
OS_LIVE_DEMOS['magicui:client-tweet-card'] = b98((m) => <m.OfflineTweetCard label="Client Tweet Card" />);

OS_LIVE_DEMOS['paceui:craft-test'] = b98((m) => <m.CraftCardDemo label="Craft Test" />);
OS_LIVE_DEMOS['paceui:craft-test-2'] = b98((m) => <m.CraftCardDemo label="Craft Test 2" />);
OS_LIVE_DEMOS['paceui:mcp-block-viewer'] = b98((m) => <m.McpViewerDemo />);
OS_LIVE_DEMOS['paceui:native-ai-browser-support'] = b98((m) => <m.HookBrowserSupportDemo />);
OS_LIVE_DEMOS['paceui:native-ai-chat-header'] = b98((m) => <m.PaceUiAiPanel label="AI Chat Header" text="Assistant · Ready" />);
OS_LIVE_DEMOS['paceui:native-ai-chat-input'] = b98((m) => <m.PromptInputDemo />);
OS_LIVE_DEMOS['paceui:native-ai-chat-suggestions'] = b98((m) => <m.PaceUiAiPanel label="AI Suggestions" text="Summarize · Refactor · Test" />);
OS_LIVE_DEMOS['paceui:native-ai-response-renderer'] = b98((m) => <m.PaceUiAiPanel label="AI Response" text="Markdown response ready" />);
OS_LIVE_DEMOS['paceui:plugin-filepond'] = b98((m) => <m.FilePondDemo />);
OS_LIVE_DEMOS['paceui:use-browser-support'] = b98((m) => <m.HookBrowserSupportDemo />);
OS_LIVE_DEMOS['paceui:use-native-ai'] = b98((m) => <m.HookNativeAiDemo />);

OS_LIVE_DEMOS['smoothui:chat-template'] = b98((m) => <m.SmoothChatTemplateDemo />);
OS_LIVE_DEMOS['smoothui:cli'] = b98((m) => <m.SmoothCliDemo />);
OS_LIVE_DEMOS['smoothui:dashboard-template'] = b98((m) => <m.SmoothDashboardTemplateDemo />);
OS_LIVE_DEMOS['smoothui:tweet-card'] = b98((m) => <m.OfflineTweetCard label="SmoothUI Tweet Card" />);

OS_LIVE_DEMOS['spectrumui:event-badge-3d'] = b98((m) => <m.EventBadge3DDemo />);
OS_LIVE_DEMOS['spectrumui:use-surface-theme'] = b98((m) => <m.HookThemeDemo />);
OS_LIVE_DEMOS['spectrumui:use-toast'] = b98((m) => <m.HookToastDemo />);
OS_LIVE_DEMOS['spectrumui:use-typewriter'] = b98((m) => <m.HookTypewriterDemo />);

OS_LIVE_DEMOS['tailark:core-copyright-year'] = b98((m) => <m.CopyrightYearDemo />);
OS_LIVE_DEMOS['tailark:core-prompt-input'] = b98((m) => <m.PromptInputDemo />);
OS_LIVE_DEMOS['tailark:core-use-media'] = b98((m) => <m.HookMediaDemo title="useMedia" />);

const GENERIC_DEMO_BASENAMES = new Set([
  'shared', 'utils', 'index', 'section', 'icons', 'theme-toggler', 'border-beam', 'swap', 'animated-text'
]);

export function resolveLiveOsDemo(sourceId, name, files) {
  const exact = OS_LIVE_DEMOS[`${sourceId}:${name}`];
  if (exact) return exact;
  if (Array.isArray(files) && files.length > 0) {
    const f0 = files[0];
    if (typeof f0 === 'string') {
      const base = f0.split('/').pop().replace(/\.(tsx|jsx|ts|js)$/, '');
      if (base && !GENERIC_DEMO_BASENAMES.has(base)) {
        return OS_LIVE_DEMOS[`${sourceId}:${base}`] || null;
      }
    }
  }
  return null;
}

export function hasLiveOsDemo(sourceId, name, files) {
  return Boolean(resolveLiveOsDemo(sourceId, name, files));
}

export const LIVE_OS_DEMO_COUNT = Object.keys(OS_LIVE_DEMOS).length;
