import type { Realm, Unit } from './types';

export const REALMS: Realm[] = [
  { id: 'mechanics', name: 'Mechanics', color: '#F5A524', sort: 1 },
  { id: 'matter-heat', name: 'Matter and Heat', color: '#FF6B3D', sort: 2 },
  { id: 'waves', name: 'Waves', color: '#2DD4BF', sort: 3 },
  { id: 'electromagnetism', name: 'Electricity and Magnetism', color: '#3B82F6', sort: 4 },
  { id: 'light-modern', name: 'Light and Modern Physics', color: '#A78BFA', sort: 5 },
  { id: 'proving', name: 'Side region', color: '#C9B37E', sort: 6 },
];

export const UNITS: Unit[] = [
  {
    id: 'units-measurements', number: 1, realmId: 'mechanics', name: 'Units and Measurements',
    regionName: 'The Mint of Measures', brokenLaw: 'Rulers and clocks disagree; units change mid-trade.',
    boss: 'The Counterfeiter', traps: ['Wrong dimensions', 'Significant figures', 'Error propagation'],
    power: 'Truth Lens', status: 'sealed',
  },
  {
    id: 'kinematics', number: 2, realmId: 'mechanics', name: 'Kinematics',
    regionName: 'Velocity Valley', brokenLaw: 'Projectiles curve wrongly; relative speeds add up wrong.',
    boss: 'The Drifter', traps: ['Sign of acceleration', 'Distance vs displacement', 'Relative velocity frames'],
    power: 'Path Sight', status: 'sealed',
  },
  {
    id: 'laws-of-motion', number: 3, realmId: 'mechanics', name: 'Laws of Motion',
    regionName: 'Friction Falls', brokenLaw: 'Buses never stop; ropes pull without tension.',
    boss: 'The Slipmaster', traps: ['Missing forces in free-body diagrams', 'Static vs kinetic friction', 'Pseudo forces'],
    power: 'Force Grip', status: 'open',
  },
  {
    id: 'work-energy-power', number: 4, realmId: 'mechanics', name: 'Work, Energy and Power',
    regionName: 'The Powerworks', brokenLaw: 'Machines create energy from nothing.',
    boss: 'The Overloader', traps: ['Sign of work by friction', 'Conservative vs non-conservative forces', 'Power at an instant'],
    power: 'Energy Shield', status: 'sealed',
  },
  {
    id: 'rotational-motion', number: 5, realmId: 'mechanics', name: 'Rotational Motion',
    regionName: 'The Spinning Citadel', brokenLaw: 'Wheels spin without torque; ice dancers slow when pulling arms in.',
    boss: 'The Gyre', traps: ['Moment of inertia axis', 'Rolling without slipping', 'Angular momentum conservation'],
    power: 'Torque Turn', status: 'sealed',
  },
  {
    id: 'gravitation', number: 6, realmId: 'mechanics', name: 'Gravitation',
    regionName: 'Orbit Isles', brokenLaw: 'Islands fall up; orbits decay at random.',
    boss: 'The Sky Thief', traps: ['g with height vs depth', 'Escape vs orbital speed', "Kepler's laws"],
    power: 'Orbit Leap', status: 'sealed',
  },
  {
    id: 'solids-liquids', number: 7, realmId: 'matter-heat', name: 'Properties of Solids and Liquids',
    regionName: 'Tidewater Forge', brokenLaw: "Boats sink in water, wires never stretch, ice won't melt.",
    boss: 'The Melter', traps: ['Pressure vs depth', 'Surface tension', "Bernoulli's assumptions", 'Calorimetry signs'],
    power: 'Flow Control', status: 'sealed',
  },
  {
    id: 'thermodynamics', number: 8, realmId: 'matter-heat', name: 'Thermodynamics',
    regionName: 'The Heat Engine Wastes', brokenLaw: 'Engines run at 100 percent efficiency; heat flows cold to hot.',
    boss: 'The Furnace Lord', traps: ['Sign convention for work', 'Isothermal vs adiabatic', 'Cycle efficiency'],
    power: 'Entropy Sense', status: 'sealed',
  },
  {
    id: 'kinetic-theory', number: 9, realmId: 'matter-heat', name: 'Kinetic Theory of Gases',
    regionName: 'Vapor Marsh', brokenLaw: 'Gas pressure ignores temperature.',
    boss: 'The Haze', traps: ['rms vs average speed', 'Degrees of freedom', 'Mean free path'],
    power: 'Molecule Vision', status: 'sealed',
  },
  {
    id: 'oscillations-waves', number: 10, realmId: 'waves', name: 'Oscillations and Waves',
    regionName: 'Resonance Reef', brokenLaw: 'Pendulums swing forever at any length; echoes return early.',
    boss: 'The Discordant', traps: ['Phase errors', 'SHM energy', 'Beats vs resonance', 'Doppler sign'],
    power: 'Echo Pulse', status: 'sealed',
  },
  {
    id: 'electrostatics', number: 11, realmId: 'electromagnetism', name: 'Electrostatics',
    regionName: 'Static Spires', brokenLaw: 'Like charges attract; lightning strikes at random.',
    boss: 'The Arcwitch', traps: ['Field vs potential', "Gauss's law surfaces", 'Capacitor combinations'],
    power: 'Charge Shield', status: 'sealed',
  },
  {
    id: 'current-electricity', number: 12, realmId: 'electromagnetism', name: 'Current Electricity',
    regionName: 'Circuit City', brokenLaw: 'Current flows without a closed circuit; batteries never drain.',
    boss: 'The Short-Circuit', traps: ['Kirchhoff sign rules', 'Internal resistance', 'Meter bridge balance'],
    power: 'Current Sense', status: 'sealed',
  },
  {
    id: 'magnetism', number: 13, realmId: 'electromagnetism', name: 'Magnetic Effects and Magnetism',
    regionName: 'Magnetic Moors', brokenLaw: 'Compasses point anywhere; moving charges ignore fields.',
    boss: 'The Polarizer', traps: ['Right-hand rule direction', 'Force on a loop', 'Para vs dia vs ferro'],
    power: 'Field Walk', status: 'sealed',
  },
  {
    id: 'emi-ac', number: 14, realmId: 'electromagnetism', name: 'EMI and AC',
    regionName: 'The Induction Grid', brokenLaw: 'Changing flux makes no current; AC lights never flicker.',
    boss: 'The Flux Breaker', traps: ["Lenz's law direction", 'rms vs peak', 'LCR phase angle'],
    power: 'Induction Surge', status: 'sealed',
  },
  {
    id: 'em-waves', number: 15, realmId: 'electromagnetism', name: 'Electromagnetic Waves',
    regionName: 'The Spectrum Coast', brokenLaw: 'Light carries no energy; radio waves need a medium.',
    boss: 'The Static King', traps: ['Order of the spectrum', 'Displacement current', 'Wave speed in media'],
    power: 'Wave Rider', status: 'sealed',
  },
  {
    id: 'optics', number: 16, realmId: 'light-modern', name: 'Optics',
    regionName: 'The Mirror Labyrinth', brokenLaw: 'Mirrors invert focal lengths; prisms make no colours.',
    boss: 'The Prism Trickster', traps: ['Sign convention', 'Lens maker vs lens formula', 'Fringe width changes'],
    power: 'Light Bend', status: 'sealed',
  },
  {
    id: 'dual-nature', number: 17, realmId: 'light-modern', name: 'Dual Nature of Matter and Radiation',
    regionName: 'Quantum Shores', brokenLaw: 'Brighter light gives faster electrons.',
    boss: 'The Paradox', traps: ['Intensity vs frequency', 'Stopping potential', 'de Broglie wavelength'],
    power: 'Photon Step', status: 'sealed',
  },
  {
    id: 'atoms-nuclei', number: 18, realmId: 'light-modern', name: 'Atoms and Nuclei',
    regionName: 'The Atom Core', brokenLaw: 'Electrons spiral into nuclei; half-lives change daily.',
    boss: 'The Decayer', traps: ['Energy levels and spectral lines', 'Mass defect', 'Half-life arithmetic'],
    power: 'Core Stabilizer', status: 'sealed',
  },
  {
    id: 'electronic-devices', number: 19, realmId: 'light-modern', name: 'Electronic Devices',
    regionName: 'Semiconductor Hollow', brokenLaw: 'Diodes conduct both ways; logic gates lie.',
    boss: 'The Gatekeeper', traps: ['Forward vs reverse bias', 'Gate truth tables', 'Zener use'],
    power: 'Logic Key', status: 'sealed',
  },
  {
    id: 'experimental-skills', number: 20, realmId: 'proving', name: 'Experimental Skills',
    regionName: 'The Proving Grounds', brokenLaw: 'Every reading is fudged.',
    boss: 'The Fabricator', traps: ['Least count', 'Zero error', 'Graph reading', 'Experiment setups'],
    power: "Master's Seal", status: 'sealed',
  },
];
