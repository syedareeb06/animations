import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: 'src',
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@radix-ui/react-use-controllable-state': path.resolve(__dirname, 'src/os-shims/radix-controllable-state.js'),
      '@animate-ui/react/icons': path.resolve(__dirname, 'src/os-shims/animate-ui/icons.jsx'),
      '@animate-ui/react/utils/motion': path.resolve(__dirname, 'src/os-shims/animate-ui/utils/motion.js'),
      '@animate-ui/react/utils/use-page-visible': path.resolve(__dirname, 'src/os-shims/animate-ui/utils/use-page-visible.js'),
      '@animate-ui/react/utils/strict-context': path.resolve(__dirname, 'src/os-shims/animate-ui/utils/strict-context.jsx'),
      '@animate-ui/react/primitives/slot': path.resolve(__dirname, 'src/os-shims/animate-ui/primitives/slot.jsx'),
      '@animate-ui/react/primitives/buttons/button': path.resolve(__dirname, 'src/os-shims/animate-ui/primitives/button.jsx'),
      '@/registry/icons/icon-placeholder': path.resolve(__dirname, 'src/os-shims/diceui/icon-placeholder.jsx'),
      '@/registry/bases/base/ui/direction': path.resolve(__dirname, 'src/os-shims/diceui/direction.jsx'),
      '@/registry/bases/base/hooks/use-mobile': path.resolve(__dirname, 'src/hooks/use-mobile.js'),
      '@/registry/bases/base/components/visually-hidden-input': path.resolve(__dirname, 'src/os-shims/diceui/visually-hidden-input.jsx'),
      '@/registry/bases/base/ui': path.resolve(__dirname, 'src/components/ui'),
      '@daypicker/react': path.resolve(__dirname, 'src/os-shims/daypicker.jsx'),
      '@/registry/default/hooks/use-media-query': path.resolve(__dirname, 'src/hooks/use-media-query.js'),
      '@/registry/default/hooks/use-copy-to-clipboard': path.resolve(__dirname, 'src/hooks/use-copy-to-clipboard.js'),
      '@/registry/default/ui': path.resolve(__dirname, 'src/components/ui'),
      '@/registry/default/lib/utils': path.resolve(__dirname, 'src/lib/utils.js'),
      '@/lib/primitive': path.resolve(__dirname, 'src/lib/primitive.js'),
      'cn': path.resolve(__dirname, 'src/lib/utils.js'),
      '@': path.resolve(__dirname, 'src'),
      'next/link': path.resolve(__dirname, 'src/os-shims/next-link.jsx'),
      'next/image': path.resolve(__dirname, 'src/os-shims/next-image.jsx'),
      'next/navigation': path.resolve(__dirname, 'src/os-shims/next-navigation.js'),
      'cmdk': path.resolve(__dirname, 'src/os-shims/cmdk.jsx'),
      'next-themes': path.resolve(__dirname, 'src/os-shims/next-themes.jsx')
    }
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) return 'vendor-react';
          if (id.includes('node_modules/three')) return 'vendor-three';
          if (id.includes('node_modules/motion') || id.includes('node_modules/framer-motion')) return 'vendor-motion';
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          if (id.includes('node_modules/@tanstack/charts') || id.includes('node_modules/@tanstack/react-charts')) return 'vendor-tanstack-charts';
          if (id.includes('node_modules/recharts') || id.includes('node_modules/d3-') || id.includes('node_modules/react-is')) return 'vendor-recharts';
          if (id.includes('node_modules/@base-ui/')) return 'vendor-base-ui';
          if (id.includes('node_modules/react-aria') || id.includes('node_modules/@react-aria') || id.includes('node_modules/@react-stately')) return 'vendor-aria';
          if (id.includes('os-vendor/animate-ui-icons/icons-lucide-')) return 'vendor-animate-lucide';
          if (id.includes('os-vendor/animate-ui-icons/icons-hugeicons-')) return 'vendor-animate-hugeicons';
          if (id.includes('src/os-demos/index.jsx')) return 'os-demos-registry';
        }
      }
    }
  },
  server: {
    port: 5174,
    open: false
  }
});
