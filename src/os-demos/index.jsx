import { lazy, useEffect, useState } from 'react';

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
  )
};

export function hasLiveOsDemo(sourceId, name) {
  return Boolean(OS_LIVE_DEMOS[`${sourceId}:${name}`]);
}

export const LIVE_OS_DEMO_COUNT = Object.keys(OS_LIVE_DEMOS).length;
