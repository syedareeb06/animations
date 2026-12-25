import { useMemo, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import AnimatedBarChart from '../templates/AnimatedBarChart.jsx';
import AreaSparkline from '../templates/AreaSparkline.jsx';
import ProgressRings from '../templates/ProgressRings.jsx';
import KpiMetricGrid from '../templates/KpiMetricGrid.jsx';
import LiveActivityFeed from '../templates/LiveActivityFeed.jsx';
import CommandPalette from '../templates/CommandPalette.jsx';
import GlassDock from '../templates/GlassDock.jsx';
import MegaDropdown from '../templates/MegaDropdown.jsx';
import CollapsibleSidebar from '../templates/CollapsibleSidebar.jsx';
import BreadcrumbBar from '../templates/BreadcrumbBar.jsx';
import ComparisonTable from '../templates/ComparisonTable.jsx';
import ChangelogTimeline from '../templates/ChangelogTimeline.jsx';
import LogoMarquee from '../templates/LogoMarquee.jsx';
import FeatureSpotlight from '../templates/FeatureSpotlight.jsx';
import CtaBanner from '../templates/CtaBanner.jsx';
import OnboardingWizard from '../templates/OnboardingWizard.jsx';
import KanbanBoard from '../templates/KanbanBoard.jsx';
import ChipMultiSelect from '../templates/ChipMultiSelect.jsx';
import FileDropzone from '../templates/FileDropzone.jsx';
import NotificationCenter from '../templates/NotificationCenter.jsx';
import SpotlightCards from '../templates/SpotlightCards.jsx';
import MagneticButton from '../templates/MagneticButton.jsx';
import TiltCard3D from '../templates/TiltCard3D.jsx';
import ScrollProgressRail from '../templates/ScrollProgressRail.jsx';
import CursorTrailCanvas from '../templates/CursorTrailCanvas.jsx';
import ParticleBarChart from '../templates/ParticleBarChart.jsx';
import SpotlightPricing from '../templates/SpotlightPricing.jsx';
import InteractiveTimeline from '../templates/InteractiveTimeline.jsx';
import GlassModalDemo from '../templates/GlassModalDemo.jsx';
import AudioVisualizerBars from '../templates/AudioVisualizerBars.jsx';
import ProductCardGrid from '../templates/ProductCardGrid.jsx';
import CartDrawer from '../templates/CartDrawer.jsx';
import ImageLightbox from '../templates/ImageLightbox.jsx';
import VideoBannerHero from '../templates/VideoBannerHero.jsx';
import ReviewBreakdown from '../templates/ReviewBreakdown.jsx';
import AiChatWindow from '../templates/AiChatWindow.jsx';
import ModelSwitcherPill from '../templates/ModelSwitcherPill.jsx';
import ThinkingIndicator from '../templates/ThinkingIndicator.jsx';
import CitationChips from '../templates/CitationChips.jsx';
import PromptComposer from '../templates/PromptComposer.jsx';
import BorderBeamCard from '../templates/BorderBeamCard.jsx';
import RetroGridBg from '../templates/RetroGridBg.jsx';
import AuroraTextEffect from '../templates/AuroraTextEffect.jsx';
import AnimatedBeamFlow from '../templates/AnimatedBeamFlow.jsx';
import GlobeDotCanvas from '../templates/GlobeDotCanvas.jsx';
import FlipCard3D from '../templates/FlipCard3D.jsx';
import AnimatedCounterStrip from '../templates/AnimatedCounterStrip.jsx';
import ShimmerSkeletonCard from '../templates/ShimmerSkeletonCard.jsx';
import MeteorsCard from '../templates/MeteorsCard.jsx';
import DockMagnifyBar from '../templates/DockMagnifyBar.jsx';
import TypewriterLoop from '../templates/TypewriterLoop.jsx';
import ScrambleHoverText from '../templates/ScrambleHoverText.jsx';
import PulseStatusPills from '../templates/PulseStatusPills.jsx';
import WordRotateHero from '../templates/WordRotateHero.jsx';
import ShimmerCtaButton from '../templates/ShimmerCtaButton.jsx';
import OtpCodeInput from '../templates/OtpCodeInput.jsx';
import PasswordStrengthMeter from '../templates/PasswordStrengthMeter.jsx';
import ColorPalettePicker from '../templates/ColorPalettePicker.jsx';
import RangeSliderDual from '../templates/RangeSliderDual.jsx';
import CopyCodeCard from '../templates/CopyCodeCard.jsx';
import SplitCompareSlider from '../templates/SplitCompareSlider.jsx';
import AccordionStepper from '../templates/AccordionStepper.jsx';
import TestimonialCarousel from '../templates/TestimonialCarousel.jsx';
import PricingCalculator from '../templates/PricingCalculator.jsx';
import CountdownTimer from '../templates/CountdownTimer.jsx';
import AudioPlayerMini from '../templates/AudioPlayerMini.jsx';
import SocialFeedCard from '../templates/SocialFeedCard.jsx';
import AvatarStackOverlap from '../templates/AvatarStackOverlap.jsx';
import CookieConsentBanner from '../templates/CookieConsentBanner.jsx';
import FeatureBadgeWall from '../templates/FeatureBadgeWall.jsx';
import CommandToastStack from '../templates/CommandToastStack.jsx';
import DataTableSortable from '../templates/DataTableSortable.jsx';
import CalendarMiniPicker from '../templates/CalendarMiniPicker.jsx';
import DiffViewerCard from '../templates/DiffViewerCard.jsx';
import ProgressStepBar from '../templates/ProgressStepBar.jsx';
import KeyboardShortcutsModal from '../templates/KeyboardShortcutsModal.jsx';
import TagFilterBar from '../templates/TagFilterBar.jsx';
import RichTextToolbar from '../templates/RichTextToolbar.jsx';
import HeatmapGrid from '../templates/HeatmapGrid.jsx';
import SplitPaneResizable from '../templates/SplitPaneResizable.jsx';
import VoiceWaveformCard from '../templates/VoiceWaveformCard.jsx';
import NotificationBellBadge from '../templates/NotificationBellBadge.jsx';
import ShaderColorMixer from '../templates/ShaderColorMixer.jsx';
import SpotlightMetricRow from '../templates/SpotlightMetricRow.jsx';
import CommandPalettePro from '../templates/CommandPalettePro.jsx';
import PricingTogglePro from '../templates/PricingTogglePro.jsx';
import ActivityHeatmapMini from '../templates/ActivityHeatmapMini.jsx';
import KeyboardKeycapRow from '../templates/KeyboardKeycapRow.jsx';
import ProgressPillTracker from '../templates/ProgressPillTracker.jsx';
import GlassStatusCard from '../templates/GlassStatusCard.jsx';
import InvoiceSummaryCard from '../templates/InvoiceSummaryCard.jsx';
import FeatureMatrixCompact from '../templates/FeatureMatrixCompact.jsx';
import CommandHotkeyBar from '../templates/CommandHotkeyBar.jsx';
import TestimonialMasonry from '../templates/TestimonialMasonry.jsx';
import AnalyticsSparkGrid from '../templates/AnalyticsSparkGrid.jsx';
import MetricsGaugeBoard from '../templates/MetricsGaugeBoard.jsx';
import BillingPlanDrawer from '../templates/BillingPlanDrawer.jsx';
import RolePermissionMatrix from '../templates/RolePermissionMatrix.jsx';
import ReleaseNotesFeed from '../templates/ReleaseNotesFeed.jsx';
import QuickLinksBento from '../templates/QuickLinksBento.jsx';
import HeroSplit from '../templates/HeroSplit.jsx';
import BentoFeatures from '../templates/BentoFeatures.jsx';
import PricingTable from '../templates/PricingTable.jsx';
import DashboardStats from '../templates/DashboardStats.jsx';
import TestimonialsGrid from '../templates/TestimonialsGrid.jsx';
import FaqAccordion from '../templates/FaqAccordion.jsx';
import ContactSection from '../templates/ContactSection.jsx';
import PortfolioShowcase from '../templates/PortfolioShowcase.jsx';
import AuthCard from '../templates/AuthCard.jsx';
import FooterMega from '../templates/FooterMega.jsx';

export const TEMPLATE_ITEMS = [
  { name: 'AnimatedBarChart', group: 'Data & Charts', desc: 'Interactive animated bar chart with dataset switcher, goal line, and hover tooltips.', Component: AnimatedBarChart, compact: true },
  { name: 'AreaSparkline', group: 'Data & Charts', desc: 'Smooth SVG area/line sparkline with crosshair scrubbing and 7D / 30D / 90D toggle.', Component: AreaSparkline, compact: true },
  { name: 'ProgressRings', group: 'Data & Charts', desc: 'Animated multi-ring SVG radial progress gauges with interactive legend focus.', Component: ProgressRings, compact: true },
  { name: 'KpiMetricGrid', group: 'Data & Charts', desc: 'Count-up KPI stat grid with inline mini sparklines and spotlight hover.', Component: KpiMetricGrid, compact: true },
  { name: 'LiveActivityFeed', group: 'Data & Charts', desc: 'Filterable live activity stream with status badges and expandable details.', Component: LiveActivityFeed, compact: true },
  { name: 'CommandPalette', group: 'Navigation', desc: 'Interactive spotlight command palette with search, arrow/Enter navigation, and shortcut badges.', Component: CommandPalette, compact: true },
  { name: 'GlassDock', group: 'Navigation', desc: 'Floating glassmorphic icon dock with smooth distance-based magnification.', Component: GlassDock, compact: true },
  { name: 'MegaDropdown', group: 'Navigation', desc: 'Horizontal nav bar with multi-column mega-dropdown and featured highlight card.', Component: MegaDropdown },
  { name: 'CollapsibleSidebar', group: 'Navigation', desc: 'Smoothly collapsible app sidebar with unread badges and compact icon-rail mode.', Component: CollapsibleSidebar, compact: true },
  { name: 'BreadcrumbBar', group: 'Navigation', desc: 'Interactive breadcrumb trail with segment dropdown switchers and copy-path button.', Component: BreadcrumbBar, compact: true },
  { name: 'ComparisonTable', group: 'Marketing', desc: 'Interactive feature comparison matrix with column highlight.', Component: ComparisonTable },
  { name: 'ChangelogTimeline', group: 'Marketing', desc: 'Filterable vertical release timeline (Feature, Perf, Fix).', Component: ChangelogTimeline, compact: true },
  { name: 'LogoMarquee', group: 'Marketing', desc: 'Infinite partner logo marquee with pause-on-hover and speed toggle.', Component: LogoMarquee, compact: true },
  { name: 'FeatureSpotlight', group: 'Marketing', desc: 'Tabbed feature spotlight paired with a live animated metric card.', Component: FeatureSpotlight },
  { name: 'CtaBanner', group: 'Marketing', desc: 'Glowing gradient CTA banner with inline email capture and confirmation.', Component: CtaBanner },
  { name: 'OnboardingWizard', group: 'App & Forms', desc: '3-step onboarding flow with progress bar, role/goal pickers, and summary.', Component: OnboardingWizard, compact: true },
  { name: 'KanbanBoard', group: 'App & Forms', desc: 'Interactive 3-column task board with add-task form, priority pills, and move controls.', Component: KanbanBoard },
  { name: 'ChipMultiSelect', group: 'App & Forms', desc: 'Searchable multi-select chip input with custom Enter-to-add tags.', Component: ChipMultiSelect, compact: true },
  { name: 'FileDropzone', group: 'App & Forms', desc: 'Drag-and-drop file uploader with picker fallback, sizes, and remove controls.', Component: FileDropzone, compact: true },
  { name: 'NotificationCenter', group: 'App & Forms', desc: 'Notification panel with unread badge, filter tabs, mark-all-read, and dismiss.', Component: NotificationCenter, compact: true },
  { name: 'SpotlightCards', group: 'Mouse & Motion', desc: '3-card grid with cursor-tracking glowing radial borders.', Component: SpotlightCards },
  { name: 'MagneticButton', group: 'Mouse & Motion', desc: 'Magnetic hover button with smooth cursor-following pull.', Component: MagneticButton, compact: true },
  { name: 'TiltCard3D', group: 'Mouse & Motion', desc: 'Perspective 3D tilt card with dynamic specular glare.', Component: TiltCard3D, compact: true },
  { name: 'ScrollProgressRail', group: 'Mouse & Motion', desc: 'Scroll progress bar paired with an interactive scrollable demo.', Component: ScrollProgressRail, compact: true },
  { name: 'CursorTrailCanvas', group: 'Mouse & Motion', desc: 'Lightweight HTML5 canvas glowing particle cursor trail.', Component: CursorTrailCanvas, compact: true },
  { name: 'ParticleBarChart', group: 'Modern UI', desc: 'Original HTML5 canvas dot-matrix bar chart with hover inspection and dataset toggle.', Component: ParticleBarChart, compact: true },
  { name: 'SpotlightPricing', group: 'Modern UI', desc: 'Spotlight-bordered pricing cards with annual/monthly toggle and savings badge.', Component: SpotlightPricing },
  { name: 'InteractiveTimeline', group: 'Modern UI', desc: '4-phase interactive timeline with progress line and animated detail card.', Component: InteractiveTimeline, compact: true },
  { name: 'GlassModalDemo', group: 'Modern UI', desc: 'Frosted-glass modal dialog preview over glowing backdrop orbs.', Component: GlassModalDemo, compact: true },
  { name: 'AudioVisualizerBars', group: 'Modern UI', desc: 'Animated ambient equalizer bars with play/pause and palette switcher.', Component: AudioVisualizerBars, compact: true },
  { name: 'ProductCardGrid', group: 'E-Commerce', desc: 'Product grid with category filter, wishlist toggle, and live bag counter.', Component: ProductCardGrid },
  { name: 'CartDrawer', group: 'E-Commerce', desc: 'Shopping bag panel with free-shipping bar, −/+ qty controls, and live subtotal.', Component: CartDrawer, compact: true },
  { name: 'ImageLightbox', group: 'E-Commerce', desc: 'Thumbnail gallery with full-panel lightbox preview and prev/next navigation.', Component: ImageLightbox },
  { name: 'VideoBannerHero', group: 'E-Commerce', desc: 'Ambient animated gradient media hero with glass CTA and play/pause toggle.', Component: VideoBannerHero },
  { name: 'ReviewBreakdown', group: 'E-Commerce', desc: 'Customer rating summary with interactive star-filter distribution bars.', Component: ReviewBreakdown, compact: true },
  { name: 'AiChatWindow', group: 'AI & Agents', desc: 'Interactive chat bubbles with typing pulse and quick-prompt chips.', Component: AiChatWindow, compact: true },
  { name: 'ModelSwitcherPill', group: 'AI & Agents', desc: 'Model selector pill with speed/reasoning tags and context badges.', Component: ModelSwitcherPill, compact: true },
  { name: 'ThinkingIndicator', group: 'AI & Agents', desc: 'Animated multi-stage agent reasoning timeline with replay.', Component: ThinkingIndicator, compact: true },
  { name: 'CitationChips', group: 'AI & Agents', desc: 'Prose with interactive inline citation badges and source preview card.', Component: CitationChips, compact: true },
  { name: 'PromptComposer', group: 'AI & Agents', desc: 'Multi-line prompt composer with attachment chips and mode switcher.', Component: PromptComposer, compact: true },
  { name: 'BorderBeamCard', group: 'Live FX', desc: 'Pure CSS rotating conic-gradient border beam card.', Component: BorderBeamCard, compact: true },
  { name: 'RetroGridBg', group: 'Live FX', desc: 'Animated 3D perspective scrolling retro grid background with speed toggle.', Component: RetroGridBg, compact: true },
  { name: 'AuroraTextEffect', group: 'Live FX', desc: 'Multi-stop flowing spectral aurora gradient headline.', Component: AuroraTextEffect, compact: true },
  { name: 'AnimatedBeamFlow', group: 'Live FX', desc: 'Curved SVG animated beam flow connecting UI/API/Core/Web/App nodes.', Component: AnimatedBeamFlow },
  { name: 'GlobeDotCanvas', group: 'Live FX', desc: 'Rotating 3D dotted globe canvas with live arcing signal pulses between cities.', Component: GlobeDotCanvas, compact: true },
  { name: 'FlipCard3D', group: 'Live FX', desc: 'Pure CSS 3D Y-axis flip card on click.', Component: FlipCard3D, compact: true },
  { name: 'AnimatedCounterStrip', group: 'Data & Charts', desc: 'Animated milestone counters with smooth easing and replay button.', Component: AnimatedCounterStrip, compact: true },
  { name: 'ShimmerSkeletonCard', group: 'Modern UI', desc: 'Toggleable diagonal shimmer skeleton transitioning into live profile card.', Component: ShimmerSkeletonCard, compact: true },
  { name: 'MeteorsCard', group: 'Live FX', desc: 'Dark cosmic card with glowing diagonal meteor shower streaks.', Component: MeteorsCard, compact: true },
  { name: 'DockMagnifyBar', group: 'Navigation', desc: 'Floating hover-lift action dock with live like/save toggles and counts.', Component: DockMagnifyBar, compact: true },
  { name: 'TypewriterLoop', group: 'Live FX', desc: 'Smooth cycling typewriter headline with blinking caret.', Component: TypewriterLoop, compact: true },
  { name: 'ScrambleHoverText', group: 'Live FX', desc: 'Interactive scramble decode text reveal on hover or click.', Component: ScrambleHoverText, compact: true },
  { name: 'PulseStatusPills', group: 'Modern UI', desc: 'Live animated status indicator pills with ripple pulse.', Component: PulseStatusPills, compact: true },
  { name: 'WordRotateHero', group: 'Live FX', desc: 'Vertical slot-machine word rotator inside a headline.', Component: WordRotateHero, compact: true },
  { name: 'ShimmerCtaButton', group: 'Mouse & Motion', desc: 'Glossy sweep-shimmer CTA button with color variant toggle.', Component: ShimmerCtaButton, compact: true },
  { name: 'OtpCodeInput', group: 'App & Forms', desc: '6-digit OTP verification input with auto-advance and paste support.', Component: OtpCodeInput, compact: true },
  { name: 'PasswordStrengthMeter', group: 'App & Forms', desc: 'Password input with visibility toggle, strength meter, and checklist.', Component: PasswordStrengthMeter, compact: true },
  { name: 'ColorPalettePicker', group: 'Modern UI', desc: 'Interactive accent swatch picker with hex copy and live preview.', Component: ColorPalettePicker, compact: true },
  { name: 'RangeSliderDual', group: 'App & Forms', desc: 'Dual-thumb range slider with live min/max display.', Component: RangeSliderDual, compact: true },
  { name: 'CopyCodeCard', group: 'Modern UI', desc: 'Package manager command card (npm/pnpm/bun) with copy button.', Component: CopyCodeCard, compact: true },
  { name: 'SplitCompareSlider', group: 'Marketing', desc: 'Interactive before/after drag comparison slider.', Component: SplitCompareSlider, compact: true },
  { name: 'AccordionStepper', group: 'App & Forms', desc: 'Collapsible multi-step workflow stepper with checkmarks.', Component: AccordionStepper, compact: true },
  { name: 'TestimonialCarousel', group: 'Marketing', desc: 'Auto-advancing customer quote carousel with dot controls.', Component: TestimonialCarousel, compact: true },
  { name: 'PricingCalculator', group: 'Marketing', desc: 'Usage-based pricing estimator with seats and storage sliders.', Component: PricingCalculator, compact: true },
  { name: 'CountdownTimer', group: 'Marketing', desc: 'Live animated launch countdown timer with reset button.', Component: CountdownTimer, compact: true },
  { name: 'AudioPlayerMini', group: 'Modern UI', desc: 'Mini audio player with spinning disc, seek bar, track switcher, and play/pause.', Component: AudioPlayerMini, compact: true },
  { name: 'SocialFeedCard', group: 'Modern UI', desc: 'Interactive social post with like, save, share toast, and inline reply box.', Component: SocialFeedCard, compact: true },
  { name: 'AvatarStackOverlap', group: 'Marketing', desc: 'Overlapping avatar stack with hover lift tooltips and +12 pill.', Component: AvatarStackOverlap, compact: true },
  { name: 'CookieConsentBanner', group: 'App & Forms', desc: 'Frosted-glass cookie consent bar with accept/decline/reset states.', Component: CookieConsentBanner },
  { name: 'FeatureBadgeWall', group: 'Marketing', desc: 'Interactive capability pill wall with hover glow and active selection.', Component: FeatureBadgeWall, compact: true },
  { name: 'CommandToastStack', group: 'App & Forms', desc: 'Interactive stacked toast notifications with spawn and dismiss controls.', Component: CommandToastStack, compact: true },
  { name: 'DataTableSortable', group: 'Data & Charts', desc: 'Sortable, searchable data table with row checkboxes and status tags.', Component: DataTableSortable },
  { name: 'CalendarMiniPicker', group: 'App & Forms', desc: 'Interactive month calendar date picker with prev/next controls.', Component: CalendarMiniPicker, compact: true },
  { name: 'DiffViewerCard', group: 'Modern UI', desc: 'Code diff viewer with add/remove highlights and copy-patched button.', Component: DiffViewerCard, compact: true },
  { name: 'ProgressStepBar', group: 'Data & Charts', desc: 'Animated shipping/order progress tracker with step advance/reset.', Component: ProgressStepBar, compact: true },
  { name: 'KeyboardShortcutsModal', group: 'Modern UI', desc: 'Interactive shortcut cheat-sheet with search, category tabs, and lit keycaps.', Component: KeyboardShortcutsModal, compact: true },
  { name: 'TagFilterBar', group: 'Navigation', desc: 'Scrollable tag filter pill bar with sort dropdown, result counter, and reset.', Component: TagFilterBar, compact: true },
  { name: 'RichTextToolbar', group: 'App & Forms', desc: 'Interactive text formatting toolbar with live preview and word/char count.', Component: RichTextToolbar, compact: true },
  { name: 'HeatmapGrid', group: 'Data & Charts', desc: '24-week GitHub-style activity heatmap with palette switcher and hover tooltips.', Component: HeatmapGrid },
  { name: 'SplitPaneResizable', group: 'Sections', desc: 'Draggable split-pane editor/preview workspace with ratio presets.', Component: SplitPaneResizable },
  { name: 'VoiceWaveformCard', group: 'AI & Agents', desc: 'Animated live voice waveform equalizer with Calm/Energetic/Pulse presets.', Component: VoiceWaveformCard, compact: true },
  { name: 'NotificationBellBadge', group: 'Modern UI', desc: 'Interactive bell badge with unread counter, alert trigger, and dropdown feed.', Component: NotificationBellBadge, compact: true },
  { name: 'ShaderColorMixer', group: 'Live FX', desc: 'Live CSS gradient color mixer with Hue/Angle sliders and copy-CSS button.', Component: ShaderColorMixer, compact: true },
  { name: 'SpotlightMetricRow', group: 'Data & Charts', desc: '4-metric hover-spotlight KPI strip with per-tile accent glow.', Component: SpotlightMetricRow },
  { name: 'CommandPalettePro', group: 'Navigation', desc: 'Searchable command palette with shortcut keycaps and last-action status.', Component: CommandPalettePro, compact: true },
  { name: 'PricingTogglePro', group: 'Marketing', desc: '3-way Monthly/Quarterly/Annual billing toggle with dynamic savings badge.', Component: PricingTogglePro, compact: true },
  { name: 'ActivityHeatmapMini', group: 'Data & Charts', desc: 'Compact 50-day streak heatmap with click-to-inspect day detail.', Component: ActivityHeatmapMini, compact: true },
  { name: 'KeyboardKeycapRow', group: 'Mouse & Motion', desc: 'Tactile 3D mechanical keycaps with press depth and trigger readout.', Component: KeyboardKeycapRow, compact: true },
  { name: 'ProgressPillTracker', group: 'Data & Charts', desc: 'Multi-stage Build → Test → Optimize → Deploy pill stepper.', Component: ProgressPillTracker, compact: true },
  { name: 'GlassStatusCard', group: 'Modern UI', desc: 'Frosted-glass live uptime/region status card with region switcher.', Component: GlassStatusCard, compact: true },
  { name: 'InvoiceSummaryCard', group: 'E-Commerce', desc: 'Interactive invoice summary with discount/tax toggles and live total.', Component: InvoiceSummaryCard, compact: true },
  { name: 'FeatureMatrixCompact', group: 'Marketing', desc: 'Free / Pro / Team feature comparison matrix with tier highlight.', Component: FeatureMatrixCompact },
  { name: 'CommandHotkeyBar', group: 'Navigation', desc: 'Floating quick-action hotkey bar with <kbd> keycaps.', Component: CommandHotkeyBar, compact: true },
  { name: 'TestimonialMasonry', group: 'Marketing', desc: 'Filterable customer review grid with role chips.', Component: TestimonialMasonry },
  { name: 'AnalyticsSparkGrid', group: 'Data & Charts', desc: '4-card SVG sparkline grid with 7D / 30D / 90D range toggle.', Component: AnalyticsSparkGrid },
  { name: 'MetricsGaugeBoard', group: 'Data & Charts', desc: 'Animated semicircular SVG gauge trio with Idle / Normal / Peak load switcher.', Component: MetricsGaugeBoard, compact: true },
  { name: 'BillingPlanDrawer', group: 'E-Commerce', desc: 'Interactive plan upgrade & seat calculator with annual -20% toggle and confirm state.', Component: BillingPlanDrawer, compact: true },
  { name: 'RolePermissionMatrix', group: 'App & Forms', desc: 'Interactive RBAC permissions toggle grid with live granted-count badges and reset.', Component: RolePermissionMatrix, compact: true },
  { name: 'ReleaseNotesFeed', group: 'Marketing', desc: 'Filterable product release changelog feed with expandable notes and version tags.', Component: ReleaseNotesFeed, compact: true },
  { name: 'QuickLinksBento', group: 'Navigation', desc: 'Category-filtered quick-launch bento hub with pin/star toggles.', Component: QuickLinksBento, compact: true },
  { name: 'HeroSplit', group: 'Sections', desc: 'Split hero with badge, headline, dual CTA, and visual slot.', Component: HeroSplit },
  { name: 'BentoFeatures', group: 'Sections', desc: '6-card Bento grid with cursor-tracking spotlight glow.', Component: BentoFeatures },
  { name: 'PricingTable', group: 'Sections', desc: 'Monthly / Annual toggle pricing table with featured tier.', Component: PricingTable },
  { name: 'DashboardStats', group: 'Sections', desc: '4 KPI cards paired with a responsive hover bar chart.', Component: DashboardStats },
  { name: 'TestimonialsGrid', group: 'Sections', desc: '3-column customer testimonial review grid.', Component: TestimonialsGrid },
  { name: 'FaqAccordion', group: 'Sections', desc: 'Accessible collapsible FAQ accordion.', Component: FaqAccordion },
  { name: 'ContactSection', group: 'Sections', desc: 'Split contact form with inline confirmation feedback.', Component: ContactSection },
  { name: 'PortfolioShowcase', group: 'Sections', desc: 'Filterable project showcase grid.', Component: PortfolioShowcase },
  { name: 'AuthCard', group: 'Sections', desc: 'Tabbed Sign In / Sign Up card.', Component: AuthCard, compact: true },
  { name: 'FooterMega', group: 'Sections', desc: '4-column responsive footer with newsletter input.', Component: FooterMega }
];

const GROUPS = ['All', 'Live FX', 'Data & Charts', 'Navigation', 'Marketing', 'App & Forms', 'Mouse & Motion', 'Modern UI', 'E-Commerce', 'AI & Agents', 'Sections'];

export default function TemplatesView({ selected, onToggleSelect, onCopy, onDownload, onViewCode }) {
  const [group, setGroup] = useState('All');

  const items = useMemo(
    () => (group === 'All' ? TEMPLATE_ITEMS : TEMPLATE_ITEMS.filter(t => t.group === group)),
    [group]
  );

  return (
    <div className="tpl-gallery-wrap">
      <div className="tpl-gallery-filter">
        {GROUPS.map(g => (
          <button
            key={g}
            type="button"
            className={`cat-pill ${group === g ? 'active' : ''}`}
            onClick={() => setGroup(g)}
          >
            {g}
          </button>
        ))}
        <span className="muted" style={{ marginLeft: 'auto', fontSize: '0.84rem' }}>
          100% original React + CSS (zero dependencies) · Saved in <code>animation/templates/</code>
        </span>
      </div>

      <div className="tpl-gallery-grid">
        {items.map(({ name, group: itemGroup, desc, Component, compact }) => {
          const isSel = selected.includes(name);
          return (
            <article key={name} className={`item-card tpl-gallery-card ${compact ? '' : 'tpl-span-2'} ${isSel ? 'is-selected' : ''}`}>
              <div className="card-head">
                <div>
                  <h3>{name}</h3>
                  <p className="card-desc">{desc}</p>
                </div>
                <span className="cat-badge">{itemGroup}</span>
              </div>

              <div className={`tpl-preview-frame ${compact ? 'is-compact' : 'is-wide'}`}>
                <ErrorBoundary>
                  <Component />
                </ErrorBoundary>
              </div>

              <div className="card-actions">
                <button type="button" className="btn-ghost" onClick={() => onCopy(name, `Copied "${name}"`)}>
                  Copy Name
                </button>
                <button type="button" className="btn-ghost" onClick={() => onCopy(`import ${name} from './templates/${name}.jsx';`, `Copied import for ${name}!`)}>
                  Copy Import
                </button>
                {onViewCode && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => onViewCode({ kind: 'template', name, dependencies: [] })}
                  >
                    View Code
                  </button>
                )}
                <button
                  type="button"
                  className={isSel ? 'btn-selected flex-1' : 'btn-primary flex-1'}
                  onClick={() => onToggleSelect(name)}
                >
                  {isSel ? '✓ Selected' : '+ Select'}
                </button>
              </div>
              {onDownload && (
                <button
                  type="button"
                  className="btn-download-row"
                  onClick={() => onDownload({ kind: 'template', name, dependencies: [] })}
                >
                  ⬇ Download Files (.zip)
                </button>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
