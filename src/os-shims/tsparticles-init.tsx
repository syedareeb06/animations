import React from 'react';
import { ParticlesProvider, Particles } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { Engine } from '@tsparticles/engine';

// Single stable init reference required by @tsparticles/react v4 ParticlesProvider
const stableInit = async (engine: Engine) => {
  await loadSlim(engine);
};

export function SlimParticles(props: React.ComponentProps<typeof Particles>) {
  return (
    <ParticlesProvider init={stableInit}>
      <Particles {...props} />
    </ParticlesProvider>
  );
}
