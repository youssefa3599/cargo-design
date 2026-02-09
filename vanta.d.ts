// Type definitions for Vanta.js
declare module 'vanta/dist/vanta.*.min' {
  export interface VantaEffect {
    destroy(): void;
    resize(): void;
    setOptions(options: any): void;
  }

  export interface VantaOptions {
    el: HTMLElement | null;
    THREE?: any;
    mouseControls?: boolean;
    touchControls?: boolean;
    gyroControls?: boolean;
    minHeight?: number;
    minWidth?: number;
    scale?: number;
    scaleMobile?: number;
    color?: number;
    backgroundColor?: number;
    points?: number;
    maxDistance?: number;
    spacing?: number;
    showDots?: boolean;
    // Clouds specific
    skyColor?: number;
    cloudColor?: number;
    cloudShadowColor?: number;
    sunColor?: number;
    sunGlareColor?: number;
    sunlightColor?: number;
    speed?: number;
    // Globe specific
    size?: number;
    // Waves specific
    waveHeight?: number;
    waveSpeed?: number;
    zoom?: number;
    // Net specific
    // Add other effect-specific options as needed
    [key: string]: any;
  }

  export default function VANTA(options: VantaOptions): VantaEffect;
}

declare module 'vanta/dist/vanta.clouds.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.globe.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.net.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.waves.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.fog.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.birds.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.cells.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.dots.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.rings.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.halo.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}

declare module 'vanta/dist/vanta.trunk.min' {
  import VANTA from 'vanta/dist/vanta.*.min';
  export default VANTA;
}