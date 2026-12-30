import sample3 from '@/assets/sample-3.jpeg';
import sample4 from '@/assets/sample-4.jpeg';
import sample5 from '@/assets/sample-5.jpeg';
import sample6 from '@/assets/sample-6.jpeg';

export interface Person {
  name: string;
  role: string;
  avatar: string;
  location?: string;
  bio?: string;
  content?: string;
  company?: string;
  handle?: string;
}

const PEOPLE: Person[] = [
  { name: 'Maya Solis', role: 'Design Engineer', avatar: sample3, location: 'San Francisco', bio: 'Building expressive motion systems and accessible interfaces.', company: 'Northstar', handle: '@mayasolis', content: 'The spring physics feel remarkably crisp without ever distracting from the content.' },
  { name: 'Liam Chen', role: 'Staff Frontend', avatar: sample4, location: 'Toronto', bio: 'Focused on high-frame-rate shaders and UI craftsmanship.', company: 'Kite', handle: '@liamchen', content: 'We replaced five brittle libraries with these composable primitives in a single sprint.' },
  { name: 'Aria Patel', role: 'Product Designer', avatar: sample5, location: 'London', bio: 'Systems thinker obsessed with typography and micro-interactions.', company: 'Looma', handle: '@ariapatel', content: 'Every hover state and transition feels thoughtfully tuned straight out of the box.' },
  { name: 'Noah Brooks', role: 'Creative Developer', avatar: sample6, location: 'Berlin', bio: 'Exploring WebGL refraction, kinetic type, and tactile web UX.', company: 'Fieldwork', handle: '@noahbrooks', content: 'Drop-in quality with clean TypeScript APIs and genuine reduced-motion support.' },
  { name: 'Elena Novak', role: 'Engineering Lead', avatar: sample3, location: 'Amsterdam', bio: 'Scaling design systems across multi-product engineering teams.', company: 'Harbor', handle: '@elenanovak', content: 'Accessible keyboard interactions and silky animations finally live in the same package.' },
  { name: 'Devon Kim', role: 'Motion Designer', avatar: sample4, location: 'Seoul', bio: 'Turning subtle easing curves into memorable product moments.', company: 'Pulse', handle: '@devonkim', content: 'Our onboarding completion climbed right after we swapped in these polished transitions.' },
];

export function getAllPeople(): Person[] {
  return PEOPLE;
}

export function somePeople(count = 4): Person[] {
  return PEOPLE.slice(0, count);
}

export function getAvatarUrl(avatar?: string, _size?: number): string {
  return avatar || sample3;
}

export function getImageKitUrl(path?: string, _opts?: Record<string, unknown>): string {
  if (!path) return sample3;
  if (path.startsWith('data:') || path.includes('/assets/')) return path;
  if (path.includes('maya')) return sample4;
  if (path.includes('example')) return sample5;
  if (path.includes('hero')) return sample3;
  return sample6;
}

export function getTestimonials(count = 4): Person[] {
  return PEOPLE.slice(0, count);
}

export const landscapes = [
  { id: '1', src: sample3, alt: 'Landscape 1', label: 'Coastal Mist' },
  { id: '2', src: sample4, alt: 'Landscape 2', label: 'Alpine Glow' },
  { id: '3', src: sample5, alt: 'Landscape 3', label: 'Quiet Horizon' },
  { id: '4', src: sample6, alt: 'Landscape 4', label: 'Evening Tide' },
];
