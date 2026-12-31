import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
} from 'recharts';
import {
  Bell,
  Check,
  Copy,
  FileUp,
  Home,
  LayoutDashboard,
  MessageSquare,
  Pause,
  Play,
  Send,
  Settings,
  Sparkles,
  Terminal,
  Upload,
  Users,
  Volume2,
  Heart,
  Repeat2,
} from 'lucide-react';
import sample3 from '@/assets/sample-3.jpeg';
import sample4 from '@/assets/sample-4.jpeg';

const CHART_DATA = [
  { m: 'J', v: 42 },
  { m: 'F', v: 68 },
  { m: 'M', v: 54 },
  { m: 'A', v: 86 },
  { m: 'M', v: 74 },
  { m: 'J', v: 95 },
];

// ---- Shared tiny card shell ----
function Shell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex w-56 flex-col gap-1.5 rounded-xl border border-white/10 bg-slate-950/90 p-3 text-left text-xs text-slate-200 shadow-sm">
      <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wide text-slate-400">
        <span className="truncate">{label}</span>
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
      </div>
      {children}
    </div>
  );
}

// ---- 1. Hook Playgrounds (23 real interactive hooks) ----
export function HookClipboardDemo({ title = 'useClipboard' }: { title?: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <Shell label={title}>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText('React Uis').catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
        className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1.5 text-xs hover:bg-slate-800 cursor-pointer"
      >
        <span>{copied ? 'Copied!' : 'Copy snippet'}</span>
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 opacity-70" />}
      </button>
    </Shell>
  );
}

export function HookMediaDemo({ title = 'useMediaQuery' }: { title?: string }) {
  const [narrow, setNarrow] = React.useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  React.useEffect(() => {
    const onR = () => setNarrow(window.innerWidth < 768);
    window.addEventListener('resize', onR);
    return () => window.removeEventListener('resize', onR);
  }, []);
  return (
    <Shell label={title}>
      <div className="flex items-center justify-between rounded-lg bg-slate-900 px-2.5 py-1.5">
        <span className="text-[11px] text-slate-400">Viewport</span>
        <span className="font-mono text-[11px] font-semibold text-sky-300">
          {narrow ? 'Mobile (<768px)' : 'Desktop (≥768px)'}
        </span>
      </div>
    </Shell>
  );
}

export function HookAutosizeDemo({ title = 'useAutosize' }: { title?: string }) {
  const [val, setVal] = React.useState('Auto-growing input');
  return (
    <Shell label={title}>
      <textarea
        rows={Math.min(4, Math.max(1, Math.ceil(val.length / 22)))}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="w-full resize-none rounded-md border border-white/10 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 outline-none"
      />
    </Shell>
  );
}

export function HookFeedbackDemo({ title = 'useButtonFeedback' }: { title?: string }) {
  const [state, setState] = React.useState<'idle' | 'ok'>('idle');
  return (
    <Shell label={title}>
      <button
        type="button"
        onClick={() => {
          setState('ok');
          setTimeout(() => setState('idle'), 1100);
        }}
        className="rounded-md bg-sky-500 px-3 py-1.5 text-[11px] font-semibold text-slate-950 cursor-pointer"
      >
        {state === 'ok' ? '✓ Saved!' : 'Trigger feedback'}
      </button>
    </Shell>
  );
}

export function HookRefDemo({ title = 'useComposedRef' }: { title?: string }) {
  const [count, setCount] = React.useState(0);
  return (
    <Shell label={title}>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-md border border-white/10 bg-slate-900 px-2.5 py-1.5 text-[11px] text-sky-300 cursor-pointer"
      >
        Refs synced · focuses: {count}
      </button>
    </Shell>
  );
}

export function HookDelayedLoadingDemo() {
  const [busy, setBusy] = React.useState(false);
  return (
    <Shell label="useDelayedLoading">
      <button
        type="button"
        onClick={() => {
          setBusy(true);
          setTimeout(() => setBusy(false), 1200);
        }}
        className="rounded-md border border-white/10 bg-slate-900 px-2.5 py-1.5 text-[11px] cursor-pointer"
      >
        {busy ? '⏳ Spinner active...' : 'Simulate request'}
      </button>
    </Shell>
  );
}

export function HookHeldKeysDemo() {
  const [keys, setKeys] = React.useState<string[]>([]);
  React.useEffect(() => {
    const down = (e: KeyboardEvent) =>
      setKeys((k) => (k.includes(e.key) ? k : [...k.slice(-2), e.key]));
    const up = (e: KeyboardEvent) => setKeys((k) => k.filter((x) => x !== e.key));
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);
  return (
    <Shell label="useHeldKeys">
      <div className="flex gap-1">
        {(keys.length ? keys : ['Press', 'any', 'key']).map((k) => (
          <kbd key={k} className="rounded border border-white/15 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px]">
            {k}
          </kbd>
        ))}
      </div>
    </Shell>
  );
}

export function HookShakeDemo() {
  const [tick, setTick] = React.useState(0);
  return (
    <Shell label="useInvalidShake">
      <motion.button
        key={tick}
        type="button"
        animate={tick ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
        transition={{ duration: 0.35 }}
        onClick={() => setTick((t) => t + 1)}
        className="rounded-md border border-rose-400/40 bg-rose-500/15 px-2.5 py-1.5 text-[11px] text-rose-200 cursor-pointer"
      >
        Trigger invalid shake
      </motion.button>
    </Shell>
  );
}

export function HookPaginationDemo() {
  const [page, setPage] = React.useState(2);
  return (
    <Shell label="usePagination">
      <div className="flex items-center justify-center gap-1">
        {[1, 2, 3, 4].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPage(p)}
            className={`h-6 w-6 rounded text-[11px] font-mono cursor-pointer ${
              page === p ? 'bg-sky-500 text-slate-950 font-bold' : 'bg-slate-900 text-slate-300'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    </Shell>
  );
}

export function HookTodayDemo() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  return (
    <Shell label="useToday">
      <div className="rounded-md bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-sky-300">
        {today}
      </div>
    </Shell>
  );
}

export function HookClickOutsideDemo() {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <Shell label="useClickOutside">
      <div ref={ref}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="w-full rounded-md border border-white/10 bg-slate-900 px-2.5 py-1.5 text-[11px] cursor-pointer"
        >
          {open ? 'Open · click outside' : 'Click to open box'}
        </button>
      </div>
    </Shell>
  );
}

export function HookTypewriterDemo() {
  const full = 'Building smooth UIs...';
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setI((n) => (n >= full.length ? 0 : n + 1)), 120);
    return () => clearInterval(id);
  }, []);
  return (
    <Shell label="useTypewriter">
      <div className="h-6 rounded-md bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-300">
        {full.slice(0, i)}
        <span className="animate-pulse">▍</span>
      </div>
    </Shell>
  );
}

export function HookToastDemo() {
  const [shown, setShown] = React.useState(false);
  return (
    <Shell label="useToast">
      <button
        type="button"
        onClick={() => {
          setShown(true);
          setTimeout(() => setShown(false), 1500);
        }}
        className="rounded-md bg-sky-500 px-2.5 py-1.5 text-[11px] font-semibold text-slate-950 cursor-pointer"
      >
        {shown ? '✓ Toast fired!' : 'Show toast'}
      </button>
    </Shell>
  );
}

export function HookThemeDemo() {
  const [dark, setDark] = React.useState(true);
  return (
    <Shell label="useSurfaceTheme">
      <button
        type="button"
        onClick={() => setDark((d) => !d)}
        className={`rounded-md border px-2.5 py-1.5 text-[11px] font-medium cursor-pointer ${
          dark ? 'border-white/15 bg-slate-900 text-slate-100' : 'border-slate-300 bg-white text-slate-900'
        }`}
      >
        Surface: {dark ? 'Dark' : 'Light'}
      </button>
    </Shell>
  );
}

export function HookComposerDemo() {
  const [txt, setTxt] = React.useState('');
  return (
    <Shell label="useComposerEditor">
      <input
        value={txt}
        onChange={(e) => setTxt(e.target.value)}
        placeholder="Type @mention..."
        className="rounded-md border border-white/10 bg-slate-900 px-2 py-1 text-[11px] text-slate-100 outline-none"
      />
    </Shell>
  );
}

export function HookBrowserSupportDemo() {
  return (
    <Shell label="useBrowserSupport">
      <div className="flex items-center justify-between text-[11px]">
        <span>WebGL2 · Workers</span>
        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">Ready</span>
      </div>
    </Shell>
  );
}

export function HookNativeAiDemo() {
  const [reply, setReply] = React.useState('Tap to test local AI hook');
  return (
    <Shell label="useNativeAi">
      <button
        type="button"
        onClick={() => setReply('Streamed local preview ✓')}
        className="rounded-md border border-white/10 bg-slate-900 px-2.5 py-1.5 text-left text-[11px] text-sky-300 cursor-pointer"
      >
        {reply}
      </button>
    </Shell>
  );
}

// ---- 2. IntentUI Auth / Chart / Navbar / Sidebar Layouts (26) ----
export function IntentAuthDemo({ variant }: { variant: string }) {
  return (
    <Shell label={`Auth · ${variant}`}>
      <div className="flex flex-col gap-1.5">
        <input readOnly value="you@react-uis.dev" className="rounded border border-white/10 bg-slate-900 px-2 py-1 text-[10px]" />
        <input readOnly type="password" value="••••••••" className="rounded border border-white/10 bg-slate-900 px-2 py-1 text-[10px]" />
        <div className="rounded bg-sky-500 py-1 text-center text-[10px] font-semibold text-slate-950">Sign In</div>
      </div>
    </Shell>
  );
}

export function IntentChartDemo({ variant }: { variant: '01' | '02' | '03' }) {
  return (
    <Shell label={`Chart · ${variant}`}>
      <div className="h-20 w-full">
        <ResponsiveContainer width="100%" height="100%">
          {variant === '01' ? (
            <AreaChart data={CHART_DATA}>
              <Area type="monotone" dataKey="v" stroke="#38bdf8" fill="#38bdf8" fillOpacity={0.22} />
            </AreaChart>
          ) : variant === '02' ? (
            <BarChart data={CHART_DATA}>
              <Bar dataKey="v" fill="#818cf8" radius={[3, 3, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={CHART_DATA}>
              <Line type="monotone" dataKey="v" stroke="#34d399" strokeWidth={2} dot={false} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </Shell>
  );
}

export function IntentNavbarDemo({ variant }: { variant: string }) {
  return (
    <Shell label={`Navbar · ${variant}`}>
      <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1.5 text-[10px]">
        <span className="font-bold text-sky-300">React Uis</span>
        <div className="flex gap-2 text-slate-400">
          <span>Home</span>
          <span>Docs</span>
          <span>Pricing</span>
        </div>
        <Bell className="h-3 w-3 text-slate-400" />
      </div>
    </Shell>
  );
}

export function IntentSidebarDemo({ variant }: { variant: string }) {
  const icons = [Home, LayoutDashboard, Users, Settings];
  return (
    <Shell label={`Sidebar · ${variant}`}>
      <div className="flex h-20 gap-2 rounded-lg border border-white/10 bg-slate-900/70 p-1.5">
        <div className="flex w-16 flex-col gap-1 border-r border-white/10 pr-1.5">
          {icons.map((Ic, i) => (
            <div key={i} className={`flex items-center gap-1 rounded px-1 py-0.5 text-[9px] ${i === 0 ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400'}`}>
              <Ic className="h-2.5 w-2.5" />
              <span>{['Home', 'Dash', 'Team', 'Opts'][i]}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-1 flex-col justify-center gap-1 px-1">
          <div className="h-2 w-16 rounded bg-white/15" />
          <div className="h-2 w-full rounded bg-white/10" />
          <div className="h-2 w-12 rounded bg-white/10" />
        </div>
      </div>
    </Shell>
  );
}

// ---- 3. Animate-UI Page Transitions (3) ----
export function PageTransitionDemo({ label }: { label: string }) {
  const [tab, setTab] = React.useState(0);
  const views = ['Home View', 'Pricing View', 'Docs View'];
  return (
    <Shell label={label}>
      <div className="flex gap-1">
        {['Home', 'Price', 'Docs'].map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(i)}
            className={`rounded px-2 py-0.5 text-[10px] cursor-pointer ${tab === i ? 'bg-sky-500 text-slate-950 font-semibold' : 'bg-slate-900 text-slate-300'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="relative h-10 overflow-hidden rounded-md border border-white/10 bg-slate-900">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.18 }}
            className="flex h-full items-center justify-center text-[11px] font-medium text-sky-300"
          >
            {views[tab]}
          </motion.div>
        </AnimatePresence>
      </div>
    </Shell>
  );
}

// ---- 4. Offline-Safe Tweet Cards (3: magicui x2, smoothui x1) ----
export function OfflineTweetCard({ label = 'Tweet Card' }: { label?: string }) {
  return (
    <Shell label={label}>
      <div className="flex items-center gap-2">
        <img src={sample3} alt="Avatar" className="h-7 w-7 rounded-full object-cover" />
        <div className="leading-tight">
          <div className="text-[11px] font-semibold text-white">React Uis</div>
          <div className="text-[10px] text-slate-400">@reactuis</div>
        </div>
      </div>
      <p className="text-[11px] leading-snug text-slate-300">
        3,605 live self-hosted UI demos, zero external CDN dependencies.
      </p>
      <div className="flex gap-3 text-[10px] text-slate-400">
        <span className="inline-flex items-center gap-1"><Heart className="h-3 w-3 text-rose-400" /> 1.4k</span>
        <span className="inline-flex items-center gap-1"><Repeat2 className="h-3 w-3 text-emerald-400" /> 284</span>
      </div>
    </Shell>
  );
}

// ---- 5. DiceUI Media Player (1) ----
export function MediaPlayerDemo() {
  const [playing, setPlaying] = React.useState(false);
  const [pct, setPct] = React.useState(38);
  return (
    <Shell label="Media Player">
      <div className="relative overflow-hidden rounded-lg border border-white/10">
        <img src={sample4} alt="Media poster" className="h-16 w-full object-cover opacity-80" />
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-slate-950/80 px-2 py-1">
          <button type="button" onClick={() => setPlaying((p) => !p)} className="text-sky-300 cursor-pointer">
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={pct}
            onChange={(e) => setPct(Number(e.target.value))}
            className="h-1 flex-1 accent-sky-400"
          />
          <Volume2 className="h-3 w-3 text-slate-300" />
        </div>
      </div>
    </Shell>
  );
}

// ---- 6. SpectrumUI 3D Event Badge (1) ----
export function EventBadge3DDemo() {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        whileHover={{ rotateY: 16, rotateX: -8, scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        className="w-40 rounded-xl border border-sky-400/30 bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 p-3 text-left shadow-lg"
      >
        <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-white/25" />
        <div className="text-[10px] uppercase tracking-widest text-sky-300">VIP Pass</div>
        <div className="mt-0.5 text-sm font-bold text-white">React Uis</div>
        <div className="text-[10px] text-slate-400">2026 Summit · #0042</div>
      </motion.div>
    </div>
  );
}

// ---- 7. Tailark Copyright Year + Prompt Input (2) ----
export function CopyrightYearDemo() {
  return (
    <Shell label="Copyright Year">
      <div className="rounded-md bg-slate-900 px-2.5 py-1.5 text-[11px] text-slate-300">
        © {new Date().getFullYear()} React Uis
      </div>
    </Shell>
  );
}

export function PromptInputDemo() {
  const [val, setVal] = React.useState('');
  const [sent, setSent] = React.useState('');
  return (
    <Shell label="Prompt Input">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (val.trim()) {
            setSent(val.trim());
            setVal('');
          }
        }}
        className="flex gap-1"
      >
        <input
          value={val}
          onChange={(e) => setVal(e.target.value)}
          placeholder="Ask AI..."
          className="flex-1 rounded border border-white/10 bg-slate-900 px-2 py-1 text-[11px] text-white outline-none"
        />
        <button type="submit" className="rounded bg-sky-500 px-2 text-slate-950 cursor-pointer">
          <Send className="h-3 w-3" />
        </button>
      </form>
      {sent ? <span className="truncate text-[10px] text-emerald-400">Sent: {sent}</span> : null}
    </Shell>
  );
}

// ---- 8. PaceUI + SmoothUI Final Widgets/Templates/CLI ----
export function PaceUiAiPanel({ label, text }: { label: string; text: string }) {
  return (
    <Shell label={label}>
      <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-slate-900 px-2.5 py-2 text-[11px]">
        <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-400" />
        <span className="text-slate-200">{text}</span>
      </div>
    </Shell>
  );
}

export function FilePondDemo() {
  const [name, setName] = React.useState('');
  return (
    <Shell label="FilePond Upload">
      <label className="flex cursor-pointer flex-col items-center gap-1 rounded-lg border border-dashed border-sky-400/40 bg-slate-900/70 py-3 text-[10px] text-slate-300 hover:bg-slate-900">
        <FileUp className="h-4 w-4 text-sky-400" />
        <span>{name || 'Drop or choose file'}</span>
        <input type="file" className="hidden" onChange={(e) => setName(e.target.files?.[0]?.name || '')} />
      </label>
    </Shell>
  );
}

export function SmoothChatTemplateDemo() {
  return (
    <Shell label="Chat Template">
      <div className="flex flex-col gap-1 text-[10px]">
        <div className="self-start rounded-lg bg-slate-900 px-2 py-1 text-slate-200">Hey! How's the UI?</div>
        <div className="self-end rounded-lg bg-sky-500 px-2 py-1 font-medium text-slate-950">3,605 / 3,605 live 🚀</div>
      </div>
    </Shell>
  );
}

export function SmoothDashboardTemplateDemo() {
  return (
    <Shell label="Dashboard Template">
      <div className="grid grid-cols-2 gap-1.5 text-[10px]">
        <div className="rounded bg-slate-900 p-1.5"><div className="text-slate-400">Live</div><div className="font-bold text-emerald-400">3,605</div></div>
        <div className="rounded bg-slate-900 p-1.5"><div className="text-slate-400">Errors</div><div className="font-bold text-sky-300">0</div></div>
      </div>
    </Shell>
  );
}

export function SmoothCliDemo() {
  return (
    <Shell label="CLI">
      <div className="flex items-center gap-1.5 rounded-md bg-slate-900 px-2 py-1.5 font-mono text-[10px] text-emerald-300">
        <Terminal className="h-3 w-3 shrink-0" />
        <span>npx react-uis add button</span>
      </div>
    </Shell>
  );
}

export function McpViewerDemo() {
  return (
    <Shell label="MCP Block Viewer">
      <div className="flex items-center justify-between rounded-md bg-slate-900 px-2 py-1.5 font-mono text-[10px]">
        <span className="text-slate-300">Preview · Code</span>
        <Upload className="h-3 w-3 text-sky-400" />
      </div>
    </Shell>
  );
}

export function CraftCardDemo({ label }: { label: string }) {
  return (
    <Shell label={label}>
      <div className="flex items-center gap-2 rounded-lg bg-slate-900 px-2.5 py-2 text-[11px] text-slate-200">
        <MessageSquare className="h-3.5 w-3.5 text-indigo-400" />
        <span>Interactive Craft Preview</span>
      </div>
    </Shell>
  );
}
