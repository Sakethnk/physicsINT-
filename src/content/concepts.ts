import type { Concept } from './types';

/**
 * Concept map for the MVP region (Laws of Motion) plus the Kinematics concepts it
 * depends on, so revision paths can reach across units.
 */
export const CONCEPTS: Concept[] = [
  // Kinematics (unit 2): prerequisites only for now.
  {
    id: 'kin.vectors', unitId: 'kinematics', sort: 1, title: 'Vectors: addition and resolution',
    summary: 'Add vectors head to tail and split any vector into perpendicular components.',
    formula: 'Ax = A cos θ,  Ay = A sin θ', prerequisites: [],
  },
  {
    id: 'kin.equations-of-motion', unitId: 'kinematics', sort: 2, title: 'Equations of motion (constant acceleration)',
    summary: 'Link displacement, velocity, acceleration and time when acceleration is constant.',
    formula: 'v = u + at,  s = ut + ½at²,  v² = u² + 2as', prerequisites: [],
  },
  {
    id: 'kin.relative-velocity', unitId: 'kinematics', sort: 3, title: 'Relative velocity',
    summary: 'Velocity of one body as seen from another moving body.',
    formula: 'v_AB = v_A − v_B', prerequisites: ['kin.vectors'],
  },
  {
    id: 'kin.uniform-circular-motion', unitId: 'kinematics', sort: 4, title: 'Uniform circular motion',
    summary: 'Constant speed on a circle still needs an acceleration toward the centre.',
    formula: 'a_c = v²/r = ω²r', prerequisites: ['kin.vectors'],
  },

  // Laws of Motion (unit 3): Friction Falls.
  {
    id: 'lom.first-law', unitId: 'laws-of-motion', sort: 1, title: 'Force, inertia and the first law',
    summary: 'A body keeps its state of rest or uniform motion unless a net external force acts.',
    formula: 'ΣF = 0  ⇔  v = constant', prerequisites: [],
  },
  {
    id: 'lom.second-law', unitId: 'laws-of-motion', sort: 2, title: 'Momentum and the second law',
    summary: 'Net force equals the rate of change of momentum; for constant mass, F = ma.',
    formula: 'F = dp/dt = ma,  p = mv', prerequisites: ['lom.first-law', 'kin.equations-of-motion'],
  },
  {
    id: 'lom.impulse', unitId: 'laws-of-motion', sort: 3, title: 'Impulse',
    summary: 'A force acting over a time changes momentum by the impulse it delivers.',
    formula: 'J = ∫F dt = Δp', prerequisites: ['lom.second-law'],
  },
  {
    id: 'lom.third-law', unitId: 'laws-of-motion', sort: 4, title: 'The third law',
    summary: 'Forces come in equal and opposite pairs that act on different bodies.',
    formula: 'F_AB = −F_BA', prerequisites: ['lom.first-law'],
  },
  {
    id: 'lom.momentum-conservation', unitId: 'laws-of-motion', sort: 5, title: 'Conservation of linear momentum',
    summary: 'With no net external force, the total momentum of a system stays constant.',
    formula: 'Σp_initial = Σp_final', prerequisites: ['lom.second-law', 'lom.third-law', 'lom.impulse'],
  },
  {
    id: 'lom.free-body-diagrams', unitId: 'laws-of-motion', sort: 6, title: 'Free-body diagrams',
    summary: 'Isolate one body and draw every force acting on it, and nothing else.',
    formula: null, prerequisites: ['lom.second-law', 'lom.third-law', 'kin.vectors'],
  },
  {
    id: 'lom.equilibrium', unitId: 'laws-of-motion', sort: 7, title: 'Equilibrium of concurrent forces',
    summary: 'Forces through one point balance when their vector sum is zero.',
    formula: 'ΣFx = 0,  ΣFy = 0', prerequisites: ['lom.free-body-diagrams', 'kin.vectors'],
  },
  {
    id: 'lom.connected-bodies', unitId: 'laws-of-motion', sort: 8, title: 'Tension, strings and pulleys',
    summary: 'Bodies joined by light strings share constraints; tension transmits force.',
    formula: 'Atwood: a = (m₁ − m₂)g / (m₁ + m₂)', prerequisites: ['lom.free-body-diagrams', 'lom.second-law'],
  },
  {
    id: 'lom.static-friction', unitId: 'laws-of-motion', sort: 9, title: 'Static friction',
    summary: 'Self-adjusting friction that prevents slipping, up to a maximum value.',
    formula: 'f_s ≤ μ_s N', prerequisites: ['lom.free-body-diagrams', 'lom.equilibrium'],
  },
  {
    id: 'lom.kinetic-friction', unitId: 'laws-of-motion', sort: 10, title: 'Kinetic and rolling friction',
    summary: 'Once sliding, friction is constant and opposes relative motion; rolling friction is much smaller.',
    formula: 'f_k = μ_k N,  stopping distance s = v²/(2μ_k g)',
    prerequisites: ['lom.static-friction', 'kin.equations-of-motion'],
  },
  {
    id: 'lom.circular-dynamics', unitId: 'laws-of-motion', sort: 11, title: 'Dynamics of circular motion',
    summary: 'A net force toward the centre keeps a body on a circle, as on a level road.',
    formula: 'F_c = mv²/r,  level road: v_max = √(μ_s r g)',
    prerequisites: ['lom.second-law', 'kin.uniform-circular-motion', 'lom.static-friction'],
  },
  {
    id: 'lom.banked-road', unitId: 'laws-of-motion', sort: 12, title: 'Vehicle on a banked road',
    summary: 'Banking lets the normal force supply part of the centripetal force.',
    formula: 'v_max = √( r g (μ_s + tan θ) / (1 − μ_s tan θ) )',
    prerequisites: ['lom.circular-dynamics', 'lom.static-friction', 'kin.vectors'],
  },
  {
    id: 'lom.pseudo-forces', unitId: 'laws-of-motion', sort: 13, title: 'Non-inertial frames and pseudo forces',
    summary: 'In an accelerating frame, add −ma to every body to use Newton’s laws.',
    formula: 'F_pseudo = −m a_frame',
    prerequisites: ['lom.second-law', 'lom.free-body-diagrams', 'kin.relative-velocity'],
  },
];
