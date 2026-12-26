import React from 'react';
import {
  Atom,
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  Palette,
  Rocket,
  Shield,
  Sparkles,
  Terminal,
  Zap,
  Box,
  Cloud,
  Laptop,
} from 'lucide-react';

const wrap = (Icon) => (props) => <Icon {...props} />;

export const Icons = {
  react: wrap(Atom),
  tailwind: wrap(Palette),
  gitHub: wrap(Code2),
  github: wrap(Code2),
  nextjs: wrap(Layers),
  next: wrap(Layers),
  typescript: wrap(Terminal),
  vercel: wrap(Zap),
  openai: wrap(Sparkles),
  claude: wrap(Cpu),
  stripe: wrap(Shield),
  supabase: wrap(Database),
  aws: wrap(Cloud),
  docker: wrap(Box),
  node: wrap(Globe),
  rocket: wrap(Rocket),
  apple: wrap(Laptop),
  compass: wrap(Compass),
};
