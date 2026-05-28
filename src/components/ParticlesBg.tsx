import { useEffect, useMemo, useState } from 'react'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import type { ISourceOptions } from '@tsparticles/engine'
import { loadSlim } from '@tsparticles/slim'

export function ParticlesBg() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setReady(true))
  }, [])

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: true, zIndex: 1 },
      detectRetina: true,
      fpsLimit: 120,
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'repulse' },
          resize: { enable: true },
        },
        modes: {
          repulse: { distance: 90, duration: 0.25 },
        },
      },
      particles: {
        number: { value: 54, density: { enable: true } },
        color: { value: ['#60a5fa', '#a78bfa', '#fb7185'] },
        opacity: { value: { min: 0.08, max: 0.24 } },
        size: { value: { min: 0.7, max: 2.4 } },
        links: {
          enable: true,
          distance: 140,
          opacity: 0.12,
          width: 1,
          color: '#a78bfa',
        },
        move: {
          enable: true,
          speed: 0.55,
          direction: 'none',
          outModes: { default: 'out' },
        },
      },
      background: { color: { value: 'transparent' } },
    }),
    [],
  )

  if (!ready) return null
  return <Particles id="bg-particles" options={options} />
}

