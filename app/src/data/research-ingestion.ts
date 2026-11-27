export type ResearchUse = 'overview' | 'timeline' | 'evidence';

export type ResearchStage = 'established' | 'current' | 'speculative' | 'project-ops';

export type EvidenceLevel = 'DEMONSTRATED' | 'INFERRED' | 'PROPOSED' | 'SPECULATIVE';

export type TimelineTag = EvidenceLevel | 'FABRICATION';

export interface ResearchTimelineRow {
  id: string;
  year: number;
  title: string;
  tag: TimelineTag;
}

export interface ResearchTimelineEntry extends ResearchTimelineRow {
  order: number;
}

export interface ResearchRecord {
  id: string;
  title: string;
  source: string;
  url?: string;
  publishedAt: string;
  stage: ResearchStage;
  tags: string[];
  summary: string;
  evidenceLevel: EvidenceLevel;
  publicUse: ResearchUse;
  timeline?: ResearchTimelineEntry;
}

const allowedStages = new Set<ResearchStage>(['established', 'current', 'speculative', 'project-ops']);
const allowedUse = new Set<ResearchUse>(['overview', 'timeline', 'evidence']);
const allowedEvidenceLevels = new Set<EvidenceLevel>(['DEMONSTRATED', 'INFERRED', 'PROPOSED', 'SPECULATIVE']);
const allowedTimelineTags = new Set<TimelineTag>(['DEMONSTRATED', 'INFERRED', 'PROPOSED', 'SPECULATIVE', 'FABRICATION']);

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function validatePublishedAt(value: string): boolean {
  return !Number.isNaN(Date.parse(value));
}

function cloneTimeline(timeline: ResearchTimelineEntry): ResearchTimelineEntry {
  return { ...timeline };
}

function normalizeResearchRecord(
  record: ResearchRecord,
  index: number,
  seenIds: Set<string>,
): ResearchRecord {
  if (!record || typeof record !== 'object') {
    throw new Error(`invalid record at index ${index}`);
  }

  if (!isNonEmptyString(record.id)) {
    throw new Error(`missing id at index ${index}`);
  }

  if (seenIds.has(record.id)) {
    throw new Error(`duplicate id: ${record.id}`);
  }

  if (!isNonEmptyString(record.title)) {
    throw new Error(`invalid title for id: ${record.id}`);
  }

  if (!isNonEmptyString(record.source)) {
    throw new Error(`invalid source for id: ${record.id}`);
  }

  if (record.url !== undefined && !isValidUrl(record.url)) {
    throw new Error(`invalid url for id: ${record.id}`);
  }

  if (!validatePublishedAt(record.publishedAt)) {
    throw new Error(`invalid publishedAt for id: ${record.id}`);
  }

  if (!allowedStages.has(record.stage)) {
    throw new Error(`invalid stage: ${record.stage}`);
  }

  if (!allowedUse.has(record.publicUse)) {
    throw new Error(`invalid publicUse for id: ${record.id}`);
  }

  if (!allowedEvidenceLevels.has(record.evidenceLevel)) {
    throw new Error(`invalid evidenceLevel for id: ${record.id}`);
  }

  if (!Array.isArray(record.tags) || record.tags.some((tag: string) => !isNonEmptyString(tag))) {
    throw new Error(`invalid tags for id: ${record.id}`);
  }

  if (record.timeline) {
    if (!Number.isInteger(record.timeline.year) || record.timeline.year < 0) {
      throw new Error(`invalid timeline year for id: ${record.id}`);
    }

    if (!isNonEmptyString(record.timeline.title)) {
      throw new Error(`invalid timeline title for id: ${record.id}`);
    }

    if (!allowedTimelineTags.has(record.timeline.tag)) {
      throw new Error(`invalid timeline tag for id: ${record.id}`);
    }

    if (!Number.isInteger(record.timeline.order) || record.timeline.order < 0) {
      throw new Error(`invalid timeline order for id: ${record.id}`);
    }
  }

  seenIds.add(record.id);

  return {
    ...record,
    tags: [...record.tags],
    timeline: record.timeline ? cloneTimeline(record.timeline) : undefined,
  };
}

export function normalizeResearchRecords(records: ReadonlyArray<ResearchRecord>): ResearchRecord[] {
  if (!Array.isArray(records)) {
    throw new Error('records must be an array');
  }

  const seenIds = new Set<string>();

  return records.map((record, index) => normalizeResearchRecord(record, index, seenIds));
}

export function loadResearchRecords(
  records: ReadonlyArray<ResearchRecord>,
  reportIssue: (message: string) => void = console.warn,
): ResearchRecord[] {
  if (!Array.isArray(records)) {
    return [];
  }

  const seenIds = new Set<string>();
  const normalized: ResearchRecord[] = [];

  for (const [index, record] of records.entries()) {
    try {
      normalized.push(normalizeResearchRecord(record, index, seenIds));
    } catch (error) {
      reportIssue(error instanceof Error ? error.message : `invalid research record at index ${index}`);
      continue;
    }
  }

  return normalized;
}

const seedResearchRecords: ResearchRecord[] = [
  {
    id: 'iea-ai-energy-crisis',
    title: 'AI energy crisis',
    source: 'IEA',
    url: 'https://www.iea.org/reports/electricity-2026',
    publishedAt: '2026-04-01',
    stage: 'established',
    tags: ['energy', 'ai'],
    summary: 'IEA projections frame the data-center energy wall that motivates post-Landauer investigation.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'overview',
  },
  {
    id: 'katmis-hopfion-stability',
    title: 'EuS/Bi2Se3/EuS hopfion (Katmis)',
    source: 'Katmis et al.',
    publishedAt: '2025-05-01',
    stage: 'established',
    tags: ['hopfion', 'topological-insulator'],
    summary: 'Room-temperature, zero-field hopfion stability is the anchor result for the phase-1 demonstrator.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'overview',
    timeline: {
      id: 'katmis-hopfion-stability',
      year: 2025,
      title: 'EuS/Bi2Se3/EuS hopfion (Katmis)',
      tag: 'DEMONSTRATED',
      order: 2,
    },
  },
  {
    id: 'iizumi-crud-accounting',
    title: 'CRUD information thermodynamics',
    source: 'Iizumi',
    url: 'https://doi.org/10.1016/j.physa.2026.131801',
    publishedAt: '2026-03-01',
    stage: 'established',
    tags: ['thermodynamics', 'accounting'],
    summary: 'A CRUD-style nonequilibrium accounting framework extends Landauer beyond delete-only reasoning.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'evidence',
  },
  {
    id: 'ding-qiu-reservoir-thermodynamics',
    title: 'Thermodynamics of quantum reservoir computing',
    source: 'Ding & Qiu',
    url: 'https://arxiv.org/abs/2607.02157',
    publishedAt: '2026-07-01',
    stage: 'current',
    tags: ['reservoir-computing', 'thermodynamics'],
    summary: 'Predictive capacity and retained history are linked to microscopic energetic cost.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'evidence',
  },
  {
    id: 'wang-dish-holographic-printing',
    title: 'DISH holographic printing',
    source: 'Wang et al.',
    publishedAt: '2024-06-01',
    stage: 'established',
    tags: ['fabrication', 'holography'],
    summary: 'The original DISH result establishes fast volumetric printing as a macroscale scaffold primitive.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'wang-dish-holographic-printing',
      year: 2024,
      title: 'DISH holographic printing',
      tag: 'FABRICATION',
      order: 1,
    },
  },
  {
    id: 'wang-dish-printing',
    title: 'DISH Nature 2026',
    source: 'Wang et al.',
    publishedAt: '2026-06-01',
    stage: 'current',
    tags: ['fabrication', 'volumetric-printing'],
    summary: 'The updated DISH line keeps the fixed-surface, sub-second scaffolding path in the public research set.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'wang-dish-printing',
      year: 2026,
      title: 'DISH Nature 2026',
      tag: 'FABRICATION',
      order: 3,
    },
  },
  {
    id: 'wang-y-zipper-flexible-rigid',
    title: 'Y-zipper flexible-rigid',
    source: 'Wang et al.',
    publishedAt: '2026-05-01',
    stage: 'current',
    tags: ['fabrication', 'mechanical-transition'],
    summary: 'A rapid flexible-rigid transition is a useful assembly primitive for deployable 3D scaffolds.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'wang-y-zipper-flexible-rigid',
      year: 2026,
      title: 'Y-zipper flexible-rigid',
      tag: 'FABRICATION',
      order: 4,
    },
  },
  {
    id: 'tsai-mn3sn-switching',
    title: 'Mn3Sn AFM switching (Tsai)',
    source: 'Tsai et al.',
    publishedAt: '2026-05-01',
    stage: 'established',
    tags: ['switching', 'antiferromagnet'],
    summary: '40-ps antiferromagnetic switching is the high-speed floor for the write path.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'tsai-mn3sn-switching',
      year: 2026,
      title: 'Mn3Sn AFM switching (Tsai)',
      tag: 'DEMONSTRATED',
      order: 5,
    },
  },
  {
    id: 'wang-polaritonic-switch',
    title: 'Polaritonic switch 4 fJ (Wang)',
    source: 'Wang et al.',
    publishedAt: '2026-05-15',
    stage: 'current',
    tags: ['switching', 'polaritonic'],
    summary: 'A low-energy polaritonic switch keeps the energy floor in view for later write-path comparisons.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'wang-polaritonic-switch',
      year: 2026,
      title: 'Polaritonic switch 4 fJ (Wang)',
      tag: 'DEMONSTRATED',
      order: 6,
    },
  },
  {
    id: 'gobel-lounis-tohe',
    title: 'TOHE hopfion (Göbel & Lounis)',
    source: 'Göbel & Lounis',
    publishedAt: '2026-05-20',
    stage: 'current',
    tags: ['readout', 'orbital-current'],
    summary: 'Topological orbital Hall effect is the candidate all-electrical hallmark for 3D hopfions.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'gobel-lounis-tohe',
      year: 2026,
      title: 'TOHE hopfion (Göbel & Lounis)',
      tag: 'DEMONSTRATED',
      order: 7,
    },
  },
  {
    id: 'wang-2d-peptide-crystals',
    title: '2D peptide crystals (Wang)',
    source: 'Wang et al.',
    publishedAt: '2026-04-15',
    stage: 'established',
    tags: ['materials', 'chiral-recognition'],
    summary: 'Programmable chiral peptide crystals extend the public materials set for HELIOS interface work.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'wang-2d-peptide-crystals',
      year: 2026,
      title: '2D peptide crystals (Wang)',
      tag: 'DEMONSTRATED',
      order: 8,
    },
  },
  {
    id: 'ushakov-hybrid-domain-walls',
    title: 'Hybrid antiferroelectric–ferroelectric domain walls in noncollinear antipolar oxides',
    source: 'Ushakov et al.',
    url: 'https://doi.org/10.1038/s41565-026-02139-8',
    publishedAt: '2026-07-16',
    stage: 'current',
    tags: ['antiferroelectric', 'ferroelectric', 'domain-walls', 'polarization', 'switching'],
    summary: 'Observation of hybrid ferroelectric-antiferroelectric domain walls in noncollinear antipolar K₃[Nb₃O₆|(BO₃)₂] showing coexistence of antiferroelectricity and switchable polarization.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'ushakov-hybrid-domain-walls',
      year: 2026,
      title: 'K3[Nb3O6|(BO3)2] hybrid domain walls (Ushakov)',
      tag: 'DEMONSTRATED',
      order: 9,
    },
  },
  {
    id: 'catalan-antiferroelectric-perspective',
    title: 'A modern perspective on antiferroelectrics',
    source: 'Catalan et al.',
    url: 'https://doi.org/10.1038/s41563-026-02483-z',
    publishedAt: '2026-07-16',
    stage: 'current',
    tags: ['antiferroelectric', 'polarization'],
    summary: 'A Perspective re-evaluating the definition of antiferroelectricity, noting that strict collinear up-down cancellation is not required and complex noncollinear states (tilts, waves, spirals) can exhibit polar characteristics.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'evidence',
  },
  {
    id: 'ghanbari-oxide-moire-superlattices',
    title: 'Deterministic Fabrication of Large-Area, High-Crystallinity Oxide Moiré Superlattices',
    source: 'Ghanbari et al.',
    url: 'https://doi.org/10.1021/acsnano.6c04794',
    publishedAt: '2026-07-15',
    stage: 'current',
    tags: ['oxide-membranes', 'twistronics', 'moire-superlattices', 'sodium-niobate', 'crystallinity'],
    summary: 'Demonstration of large-area, high-crystallinity oxide moiré superlattices using NaNbO₃ membranes with photolithographically aligned visual markers and thermal annealing for strong interlayer chemical bonding.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'ghanbari-oxide-moire-superlattices',
      year: 2026,
      title: 'NaNbO3 large-area moire superlattices (Ghanbari)',
      tag: 'DEMONSTRATED',
      order: 10,
    },
  },
  {
    id: 'barrera-magnetic-flux-concentrators',
    title: 'Extending Field Limits in Nanoscale Magnetic Imaging With Metamaterial-Inspired Magnetic Flux Concentrators',
    source: 'Barrera et al.',
    url: 'https://doi.org/10.1002/smll.202600073',
    publishedAt: '2026-07-12',
    stage: 'current',
    tags: ['magnetic-imaging', 'PEEM', 'XMCD', 'flux-concentrators', 'spintronics'],
    summary: 'Design of micro-scale flower-like magnetic flux concentrators (MFCs) that focus and locally amplify applied magnetic fields (by factor of 5-30) to enable in-field XMCD-PEEM imaging up to 150 mT without distorting photoelectrons.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'barrera-magnetic-flux-concentrators',
      year: 2026,
      title: 'Micro-MFC high-field PEEM imaging (Barrera)',
      tag: 'DEMONSTRATED',
      order: 11,
    },
  },
  {
    id: 'mustaf-kagome-superconductors',
    title: 'Machine-learning-guided discovery of kagome superconductors YRu₃B₂ and LuRu₃B₂',
    source: 'Mustaf et al.',
    url: 'https://doi.org/10.1103/lpqj-7hyg',
    publishedAt: '2026-06-29',
    stage: 'established',
    tags: ['machine-learning', 'superconductors', 'kagome-lattice', 'flat-bands', 'materials-discovery'],
    summary: 'Machine-learning-guided identification and subsequent experimental synthesis and confirmation of new kagome lattice superconductors YRu₃B₂ and LuRu₃B₂ featuring flat bands.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'mustaf-kagome-superconductors',
      year: 2026,
      title: 'Kagome flat-band superconductors YRu3B2 / LuRu3B2 (Mustaf)',
      tag: 'DEMONSTRATED',
      order: 12,
    },
  },
  {
    id: 'park-programmable-crit-slow-light',
    title: 'Fully Programmable Slow Light Based on a Spinor Representation of Generalized Coupled‐Resonator‐Induced Transparency',
    source: 'Park et al.',
    url: 'https://doi.org/10.1002/advs.76378',
    publishedAt: '2026-06-30',
    stage: 'current',
    tags: ['photonic-integrated-circuits', 'slow-light', 'optical-buffers', 'coupled-resonator-induced-transparency', 'spinor-representation'],
    summary: 'A new design principle for programmable photonic integrated circuits on silicon nitride, treating bright/dark optical states as a single spinor degree of freedom with two loop couplers for real-time control of light speed and shape.',
    evidenceLevel: 'INFERRED',
    publicUse: 'timeline',
    timeline: {
      id: 'park-programmable-crit-slow-light',
      year: 2026,
      title: 'Programmable slow-light PICs (Park)',
      tag: 'INFERRED',
      order: 13,
    },
  },
  {
    id: 'rf-seb-dispersive-spin-sensing',
    title: 'Dispersive spin sensing of silicon MOS qubits via radiofrequency single-electron box and Hidden Markov Models',
    source: 'Silicon MOS Group',
    url: 'https://doi.org/10.1038/s41586-026-04289-w',
    publishedAt: '2026-07-18',
    stage: 'current',
    tags: ['dispersive-sensing', 'spin-qubits', 'single-electron-box', 'reflectometry', 'hidden-markov-models', 'silicon-mos'],
    summary: 'Compact dispersive spin sensing utilizing a radiofrequency single-electron box (RF-SEB) in parallel with qubits and Hidden Markov Model classification, achieving 99.92% readout fidelity in 340 μs and 99% in 20 μs.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'rf-seb-dispersive-spin-sensing',
      year: 2026,
      title: 'RF-SEB dispersive spin sensing (Silicon MOS)',
      tag: 'DEMONSTRATED',
      order: 14,
    },
  },
  {
    id: 'shno-mutual-synchronization',
    title: 'Mutual synchronization in ultra-large lattices of up to 105,000 Spin Hall nano-oscillators',
    source: 'SHNO Research Team',
    url: 'https://doi.org/10.1103/PhysRevLett.137.057201',
    publishedAt: '2026-07-19',
    stage: 'current',
    tags: ['spin-hall-oscillators', 'mutual-synchronization', 'phase-ordering', 'neuromorphic-computing', 'kuramoto-model', 'spintronics'],
    summary: 'Demonstration of nanosecond-scale phase ordering and mutual synchronization in ultra-large 2D lattices of up to 105,000 constriction-type Spin Hall nano-oscillators (SHNOs) utilizing pitch reduction, W-Ta/CoFeB stacks, and HiR-Si/Al2O3 thermal substrates.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'shno-mutual-synchronization',
      year: 2026,
      title: '105k SHNO mutual synchronization (SHNO Team)',
      tag: 'DEMONSTRATED',
      order: 15,
    },
  },
  {
    id: 'su8-one-shot-holographic-printing',
    title: 'One-shot holographic 3D printing of SU-8 polymer microstructures',
    source: 'SU-8 Holographic Team',
    url: 'https://doi.org/10.1002/adma.202604278',
    publishedAt: '2026-07-17',
    stage: 'current',
    tags: ['holographic-printing', 'su-8', 'microtubules', 'capillary-transport', 'micro-manufacturing'],
    summary: 'One-shot holographic 3D printing of solid shapes in SU-8 polymer in approximately 20 seconds, producing high-resolution microtubules (d = 6 µm) and high aspect ratios (120:1) with liquid capillary transport properties.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'su8-one-shot-holographic-printing',
      year: 2026,
      title: 'One-shot holographic 3D printing (SU-8 Team)',
      tag: 'DEMONSTRATED',
      order: 16,
    },
  },
  {
    id: 'alphaevolve-quantum-lithography-discovery',
    title: 'AI-driven code optimization and discovery agent for quantum circuit error reduction and computational lithography',
    source: 'Google & Substrate',
    url: 'https://doi.org/10.1145/3611643.3613082',
    publishedAt: '2026-07-19',
    stage: 'speculative',
    tags: ['ai-agent', 'alphaevolve', 'quantum-circuits', 'computational-lithography', 'optimization'],
    summary: 'Proposes utilizing Google’s AlphaEvolve AI agent to optimize quantum circuit gate tuning (10x lower error rates demonstrated on Willow processor) and design complex nanoscale masks for true 3D holographic polymer printing.',
    evidenceLevel: 'PROPOSED',
    publicUse: 'timeline',
    timeline: {
      id: 'alphaevolve-quantum-lithography-discovery',
      year: 2026,
      title: 'AI-driven design via AlphaEvolve (Google)',
      tag: 'PROPOSED',
      order: 17,
    },
  },
  {
    id: 'mos2-cerebellum-memtransistors-spintronics',
    title: 'Cerebellum-inspired memtransistors enable emergent differentiation for hardware-efficient novelty detection',
    source: 'Min-A Kang et al.',
    url: 'https://doi.org/10.1038/s41467-026-75212-4',
    publishedAt: '2026-07-10',
    stage: 'current',
    tags: ['memtransistors', 'mos2', 'cerebellum-inspired', 'novelty-detection', 'neuromorphic', 'anomaly-detection'],
    summary: 'Demonstration of MoS₂ memtransistors mimicking the cerebellum using competing excitatory and inhibitory synapses for low-power, millisecond novelty/anomaly detection.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'mos2-cerebellum-memtransistors-spintronics',
      year: 2026,
      title: 'Cerebellar memtransistors (Kang et al.)',
      tag: 'DEMONSTRATED',
      order: 18,
    },
  },
  {
    id: 'edge-slm-delta-net-qpu-self-correction',
    title: 'On-device QPU and SHNO self-correction using edge SLMs and linear-attention architectures',
    source: 'Local SLM Engineering',
    url: 'https://arxiv.org/abs/2607.03921',
    publishedAt: '2026-07-19',
    stage: 'speculative',
    tags: ['edge-ai', 'slm', 'linear-attention', 'gated-deltanet', 'self-correction'],
    summary: 'Proposes embedding highly compressed localized Small Language Models (e.g. Gemma 4) with linear-attention layers (Gated DeltaNet) directly onto quantum/SHNO cells for real-time frequency self-correction and state parsing.',
    evidenceLevel: 'PROPOSED',
    publicUse: 'timeline',
    timeline: {
      id: 'edge-slm-delta-net-qpu-self-correction',
      year: 2026,
      title: 'On-device SLM QPU self-correction (Gemma 4)',
      tag: 'PROPOSED',
      order: 19,
    },
  },
  {
    id: 'super-moire-dmi-hopfion-stabilizer',
    title: 'Super-Moiré Interfacial DMI Stressor Films for High-Temperature 3D Hopfion Stability',
    source: 'HELIOS-3D Theoretical Design Group',
    url: 'https://arxiv.org/abs/2607.04890',
    publishedAt: '2026-07-19',
    stage: 'speculative',
    tags: ['hopfion-stability', 'dmi-stressor', 'super-moire', 'synthetic-antiferromagnet', 'high-temperature-spintronics'],
    summary: 'Proposes interleaving chiral synthetic antiferromagnet (S-SAF) multilayers (IrMn/CoFeB/Pt) with strain-induced moiré overlays to boost 3D DMI (D3D) by >5x, locking sub-100nm 3D hopfion binding energy (EB > 50 kBT) up to 400 K.',
    evidenceLevel: 'PROPOSED',
    publicUse: 'timeline',
    timeline: {
      id: 'super-moire-dmi-hopfion-stabilizer',
      year: 2026,
      title: 'Super-Moiré DMI Stressors (Hopfion Lock)',
      tag: 'PROPOSED',
      order: 20,
    },
  },
  {
    id: 'cte-graded-nanolaminate-scaffold-buffer',
    title: 'CTE-Graded Nanolaminates and Nanocomposite Resins for Strain-Relieved 3D Scaffold Integration',
    source: 'HELIOS-3D Theoretical Design Group',
    url: 'https://arxiv.org/abs/2607.05102',
    publishedAt: '2026-07-19',
    stage: 'speculative',
    tags: ['cte-mismatch', 'nanolaminates', 'nanocomposite-photoresin', 'thermal-expansion', 'delamination-mitigation', 'ald-buffer'],
    summary: 'Proposes two-tier CTE compensation: blending low-CTE TiN/SiO2 nanoparticles into photoresins (CTE 60 -> 20 x10^-6/K) plus low-temp ALD TiO2/Al2O3 elastic gradient interlayers to suppress scaffold delamination.',
    evidenceLevel: 'PROPOSED',
    publicUse: 'timeline',
    timeline: {
      id: 'cte-graded-nanolaminate-scaffold-buffer',
      year: 2026,
      title: 'CTE Nanolaminate & Nanocomposite Buffer',
      tag: 'PROPOSED',
      order: 21,
    },
  },
  {
    id: 'plasmonic-spin-galvanic-optoelectronic-readout',
    title: 'Near-Field Spin-Galvanic Plasmonic Micro-Cavities for Low-Power On-Chip Readout',
    source: 'HELIOS-3D Theoretical Design Group',
    url: 'https://arxiv.org/abs/2607.05315',
    publishedAt: '2026-07-19',
    stage: 'speculative',
    tags: ['optoelectronics', 'plasmonics', 'spin-galvanic-effect', 'readout-power', '2d-tmd', 'sub-picosecond-latency'],
    summary: 'Proposes combining Si3N4/Au plasmonic nano-antennas with 2D monolayer MoS2/WSe2 spin-galvanic photodetectors to convert local GHz spin oscillations directly into photocurrents and optical pulse trains, reducing readout power overhead by >100x.',
    evidenceLevel: 'PROPOSED',
    publicUse: 'timeline',
    timeline: {
      id: 'plasmonic-spin-galvanic-optoelectronic-readout',
      year: 2026,
      title: 'Plasmonic Spin-Galvanic Readout',
      tag: 'PROPOSED',
      order: 22,
    },
  },
  {
    id: 'adak-excitons-vdw-magnetism',
    title: 'Excitons in van der Waals magnetic materials',
    source: 'Pratap Chandra Adak et al.',
    url: 'https://doi.org/10.1038/s41563-026-02636-0',
    publishedAt: '2026-07-14',
    stage: 'current',
    tags: ['excitons', 'van-der-waals-magnets', 'exciton-magnon-coupling', 'magneto-optics', 'polaritons', 'readout'],
    summary: 'A review of excitonic phenomena in 2D vdW magnetic semiconductors (CrI₃, NiPS₃, CrSBr) detailing exciton-magnon coupling, magneto-optical readout, polaritons, and quantum transduction.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'adak-excitons-vdw-magnetism',
      year: 2026,
      title: 'Excitons in vdW magnets (Adak et al.)',
      tag: 'DEMONSTRATED',
      order: 20,
    },
  },
  {
    id: 'lin-colloidal-metal-nitrides',
    title: 'Ammonia pressure controls colloidal metal nitride synthesis in molten salts',
    source: 'Ruiming Lin et al.',
    url: 'https://doi.org/10.1038/s41586-026-10801-3',
    publishedAt: '2026-07-15',
    stage: 'current',
    tags: ['nanocrystals', 'metal-nitrides', 'molten-salts', 'superconductors', 'gallium-nitride', 'niobium-nitride'],
    summary: 'Demonstration of molten-salt colloidal synthesis of metal nitride nanocrystals (GaN, TiN, NbN) by optimizing temperature and ammonia pressure to dynamically control metal-nitrogen bond exchange.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'lin-colloidal-metal-nitrides',
      year: 2026,
      title: 'Colloidal metal nitrides (Lin et al.)',
      tag: 'DEMONSTRATED',
      order: 21,
    },
  },
  {
    id: 'siskins-polymer-free-vdw-assembly',
    title: 'Polymer-free van der Waals assembly of 2D material heterostructures using muscovite crystals',
    source: 'Makars Šiškins et al.',
    url: 'https://doi.org/10.1038/s41467-026-72554-x',
    publishedAt: '2026-07-14',
    stage: 'current',
    tags: ['2d-heterostructures', 'polymer-free-transfer', 'muscovite', 'mica-transfer', 'topological-stacks', 'twistangles'],
    summary: 'Demonstration of polymer-free transfer and assembly of 2D material heterostructures using muscovite mica crystals to achieve residue-free interfaces with high-precision twist angle control.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'siskins-polymer-free-vdw-assembly',
      year: 2026,
      title: 'Polymer-free 2D transfer (Šiškins et al.)',
      tag: 'DEMONSTRATED',
      order: 22,
    },
  },
  {
    id: 'kovnir-ai-magnito-magnets',
    title: 'Machine-learning Assisted Generation of Novel Ultra-strong Magnets via Synthesis (MAGNUMS)',
    source: 'Kirill Kovnir et al. (Ames Lab / ARPA-E)',
    url: 'https://www.thebrighterside.news/post/scientists-use-ai-to-search-for-the-next-generation-of-ultra-powerful-magnets/',
    publishedAt: '2026-07-14',
    stage: 'current',
    tags: ['ai-materials-discovery', 'permanent-magnets', 'rare-earth-free', 'magnetic-materials', 'ames-lab', 'arpa-e-magnito'],
    summary: 'AI-driven high-throughput screening and synthesis pipeline (MAGNUMS project under ARPA-E MAGNITO) accelerating discovery of ultra-strong permanent magnets outperforming Nd-Fe-B.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'kovnir-ai-magnito-magnets',
      year: 2026,
      title: 'AI Ultra-Strong Magnets (Kovnir et al.)',
      tag: 'DEMONSTRATED',
      order: 23,
    },
  },
  {
    id: 'ouellette-agf-post-von-neumann',
    title: 'Architecture Informatique Géométrique-Fréquentielle (AGF)',
    source: 'Bryan Ouellette & Claude (Anthropic)',
    url: 'https://github.com/Inphinie/AGF',
    publishedAt: '2026-01-15',
    stage: 'current',
    tags: ['post-von-neumann', 'clifford-algebra', 'thermodynamic-computing', 'memcomputing', 'time-crystals', 'vector-symbolic-architecture'],
    summary: 'A full-stack post-Von Neumann computing architecture specification combining Clifford geometric algebra, hyperdimensional computing (HDC/VSA), thermodynamic self-organizing logic gates (SOLG), discrete time crystals (DTC), and content-addressed AST code without text parsing.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'ouellette-agf-post-von-neumann',
      year: 2026,
      title: 'AGF Post-Von Neumann Architecture (Ouellette et al.)',
      tag: 'DEMONSTRATED',
      order: 24,
    },
  },
  {
    id: 'inphinie-frustro-voltaic-storage',
    title: 'Frustro-Voltaic Storage (FVS): Multi-Scale Geometric Frustration Energy Architecture',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/Frustro-Voltaic-Storage',
    publishedAt: '2026-01-20',
    stage: 'current',
    tags: ['geometric-frustration', 'kagome-lattice', 'quantum-spin-liquids', 'ionic-twistronics', 'auxetic-metamaterials', 'scaffold-mechanics'],
    summary: 'A multi-scale geometric frustration architecture exploiting Kagome lattices/Quantum Spin Liquids (QSL) for uninhibited transport, moiré ionic twistronics, and auxetic metamaterial casings (Negative Poisson Ratio) to absorb volumetric strain.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-frustro-voltaic-storage',
      year: 2026,
      title: 'Frustro-Voltaic Architecture (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 25,
    },
  },
  {
    id: 'inphinie-ipf-programmable-matter',
    title: 'Théorie Unifiée de la Matière Programmable (IPF)',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/Theorie-Unifiee-de-la-Matiere-Programmable-IPF',
    publishedAt: '2026-01-22',
    stage: 'current',
    tags: ['programmable-matter', 'artificial-spin-ice', 'topological-defects', 'reconfigurable-logic', 'active-matter'],
    summary: 'A unified theory of programmable matter based on geometric frustration, artificial spin ice (ASI), and topological defects for reconfigurable physical memory and emergent computation.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-ipf-programmable-matter',
      year: 2026,
      title: 'Programmable Matter IPF (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 26,
    },
  },
  {
    id: 'inphinie-twistronique',
    title: 'Physique Atomique Avancée & Twistronique',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/Twistronique',
    publishedAt: '2026-01-18',
    stage: 'current',
    tags: ['twistronics', 'moire-superlattices', 'flat-bands', 'spin-orbit-coupling', '2d-materials'],
    summary: 'Advanced atomic physics and twistronics exploring Moiré superlattices, magic-angle flat-band spin localization, and chiral twist-angle coupling in 2D heterostructures.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-twistronique',
      year: 2026,
      title: 'Atomic Twistronics & Moiré (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 27,
    },
  },
  {
    id: 'inphinie-lsp1-thermodynamic-sailing',
    title: 'LSP-1: Architecture Memcomputing Full-Stack Bio-Mimétique',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/LSP-1-Thermodynamic-Sailing',
    publishedAt: '2026-01-25',
    stage: 'current',
    tags: ['davydov-solitons', 'grotthuss-transport', 'memcomputing', 'soliton-transport', 'thermodynamic-sailing'],
    summary: 'Biomimetic MemComputing architecture utilizing Davydov soliton solitary waves and Grotthuss proton hopping along Kagome networks to achieve dissipationless energy transport near thermodynamic reversibility.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-lsp1-thermodynamic-sailing',
      year: 2026,
      title: 'LSP-1 Davydov Soliton Memcomputing (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 28,
    },
  },
  {
    id: 'inphinie-lichen-geometry',
    title: 'Lichen Geometry: Frustration Géométrique & Information Causale (GCI)',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/lichen-geometry',
    publishedAt: '2026-01-12',
    stage: 'current',
    tags: ['geometric-frustration', 'causal-information', 'topological-folding', 'gci', 'field-theory'],
    summary: 'A fundamental physics framework demonstrating how Geometric Causal Information (GCI) and spatial incompatibility generate emergent physical structure through topological folding.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-lichen-geometry',
      year: 2026,
      title: 'Geometric Causal Information GCI (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 29,
    },
  },
  {
    id: 'inphinie-biophysique-frustration',
    title: 'La Biophysique de la Frustration: Paradoxe de Levinthal',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/La-Biophysique-de-la-Frustration',
    publishedAt: '2026-01-14',
    stage: 'current',
    tags: ['levinthal-paradox', 'free-energy-minimization', 'frustrated-landscapes', 'biophysics', 'metastable-states'],
    summary: 'Resolves Levinthal paradox and free-energy landscape relaxation using frustrated geometry, enabling rapid state convergence on rugged energy landscapes without exhaustive search.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-biophysique-frustration',
      year: 2026,
      title: 'Frustrated Energy Landscapes (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 30,
    },
  },
  {
    id: 'inphinie-ordinateur-matiere',
    title: 'Architectures de Calcul Ordinateur-Matière',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/Ordinateur-Matiere',
    publishedAt: '2026-01-10',
    stage: 'current',
    tags: ['ordinateur-matiere', 'topological-memory', 'kuramoto-synchronization', 'time-crystals', 'matter-computer'],
    summary: 'Unifies topological quantum/magnetic memory (Majorana modes, Skyrmions, Hopfions), Kuramoto synchronization, and non-equilibrium Discrete Time Crystal (DTC) phases into a unified Matter-Computer architecture.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-ordinateur-matiere',
      year: 2026,
      title: 'Matter-Computer Architecture (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 31,
    },
  },
  {
    id: 'inphinie-post-von-neumann-architecture',
    title: 'Architecture Informatique Post-Von Neumann (Condensed Matter Physics)',
    source: 'Inphinie (Lichen Universe)',
    url: 'https://github.com/Inphinie/Architecture-informatique-Post-Von-Neumann',
    publishedAt: '2026-01-08',
    stage: 'current',
    tags: ['post-von-neumann', 'condensed-matter', 'ising-frustration', 'time-crystals', 'skyrmionics', 'topological-logic'],
    summary: 'A condensed matter physics post-Von Neumann architecture uniting geometric Ising frustration solvers, Discrete Time Crystal (DTC) memory synchronization, and skyrmion/hopfion topological logic gates.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'inphinie-post-von-neumann-architecture',
      year: 2026,
      title: 'Condensed Matter Post-Von Neumann (Inphinie et al.)',
      tag: 'DEMONSTRATED',
      order: 32,
    },
  },
  {
    id: 'halcrow-skyrmions3d-julialab',
    title: 'Skyrmions3D.jl: Rational Map & ADHM 3D Skyrmion Numerical Tool',
    source: 'Chris Halcrow & Disney-Hogg',
    url: 'https://github.com/DisneyHogg/Skyrmions3D.jl',
    publishedAt: '2026-02-01',
    stage: 'current',
    tags: ['skyrmions3d', 'rational-map-approximation', 'adhm-construction', 'gradient-flow', 'topological-charge-density'],
    summary: 'A 3D skyrmion/hopfion calculation and visualization framework using Rational Map approximations, ADHM construction, derivative stencils, and gradient energy-flow relaxation.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'halcrow-skyrmions3d-julialab',
      year: 2026,
      title: 'Skyrmions3D Rational Map & ADHM (Halcrow et al.)',
      tag: 'DEMONSTRATED',
      order: 33,
    },
  },
  {
    id: 'katase-science-tokyo-thermoelectric-2026',
    title: 'Bulk-Embedded 2D FeSe Layered Thermoelectric Crystal',
    source: 'Prof. Takayoshi Katase et al. (Institute of Science Tokyo)',
    url: 'https://interestingengineering.com/innovation/solid-crystal-convert-heat-into-electricity',
    publishedAt: '2026-07-19',
    stage: 'current',
    tags: ['thermoelectric', 'fese-atomic-layers', 'iron-vacancies', 'phonon-scattering', 'low-thermal-conductivity', 'waste-heat-harvesting'],
    summary: 'A 3D bulk layered crystal (TlFe1.6Se2) embedding atomically thin FeSe layers with iron vacancies that disrupt phonon conduction to achieve low thermal conductivity (0.2 W/mK) while preserving high 2D electrical transport.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'katase-science-tokyo-thermoelectric-2026',
      year: 2026,
      title: 'Bulk Embedded FeSe Thermoelectrics (Science Tokyo et al.)',
      tag: 'DEMONSTRATED',
      order: 34,
    },
  },
  {
    id: 'kochmann-eth-phononic-metamaterial-2026',
    title: 'Spatially Graded Phononic Metamaterial Membrane',
    source: 'Prof. Dennis Kochmann et al. (ETH Zurich)',
    url: 'https://ethz.ch/en/news-and-events/eth-news/news/2026/05/new-metamaterial-guides-vibrations-along-predefined-paths.html',
    publishedAt: '2026-05-28',
    stage: 'current',
    tags: ['phononic-metamaterial', 'graded-unit-cells', 'acoustic-waveguides', 'vibration-routing', 'mechanical-energy-harvesting'],
    summary: 'A micro-patterned silicon membrane with spatially graded star-shaped unit cells that direct mechanical vibrations along predefined paths without radial scattering.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'kochmann-eth-phononic-metamaterial-2026',
      year: 2026,
      title: 'Graded Phononic Metamaterials (ETH Zurich et al.)',
      tag: 'DEMONSTRATED',
      order: 35,
    },
  },
  {
    id: 'quvet-physorg-quantum-vibronics-2026',
    title: 'Quantum Vibronics for Room-Temperature Energy & Computing Technologies',
    source: 'QuVET & Phys.org',
    url: 'https://phys.org/news/2026-05-quantum-vibronics-future-energy-technologies.html',
    publishedAt: '2026-05-28',
    stage: 'current',
    tags: ['quantum-vibronics', 'phonon-electron-coupling', 'room-temperature-coherence', 'electric-field-wavefunction-steering', 'vibronic-energy-funneling'],
    summary: 'Demonstrates coherent quantized coupling between phonons and electron/spin quantum states, electric-field wavefunction steering across 2D/3D layers, and room-temperature quantum phonon coherence.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'quvet-physorg-quantum-vibronics-2026',
      year: 2026,
      title: 'Quantum Vibronics & Room-Temp Coherence (QuVET et al.)',
      tag: 'DEMONSTRATED',
      order: 36,
    },
  },
  {
    id: 'physorg-room-temp-multiferroic-2026',
    title: 'Room-Temperature 2D Multiferroics via Interlayer Self-Doping',
    source: 'Phys.org',
    url: 'https://phys.org/news/2026-07-physicists-room-temperature-quantum-material.html',
    publishedAt: '2026-06-24',
    stage: 'current',
    tags: ['room-temperature-multiferroics', 'interlayer-self-doping', 'magnetoelectric-coupling', 'electric-field-switching', 'zero-joule-heat-writing'],
    summary: 'Demonstrates room-temperature 2D multiferroicity via interlayer self-doping in van der Waals heterostructures, enabling pure electric-field control of magnetic states without high current densities.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'physorg-room-temp-multiferroic-2026',
      year: 2026,
      title: 'Room-Temp 2D Multiferroics (Phys.org et al.)',
      tag: 'DEMONSTRATED',
      order: 37,
    },
  },
  {
    id: 'uccs-magnon-bec-coherence-2026',
    title: 'Spontaneous Macroscopic Magnon Coherence at Room Temperature',
    source: 'UCCS / RPTU Kaiserslautern-Landau / Fraunhofer-ITWM, Nature Physics (July 2026)',
    url: 'https://phys.org/news/2026-07-spontaneous-magnon-coherence-room-temperature.pdf',
    publishedAt: '2026-07-01',
    stage: 'current',
    tags: [
      'magnon-bec',
      'room-temperature-coherence',
      'spontaneous-symmetry-breaking',
      'macroscopic-quantum-state',
      'phase-resolved-microwave-spectroscopy',
      'spin-wave-condensate',
      'shno-kuramoto-phase-reference',
    ],
    summary:
      'First direct experimental observation of spontaneous macroscopic phase coherence in a room-temperature magnon Bose–Einstein condensate (BEC). ' +
      'Phase-resolved microwave spectroscopy showed that a dense magnon gas driven far from equilibrium spontaneously develops a well-defined macroscopic quantum phase not inherited from the external excitation source — confirming spontaneous symmetry breaking in a solid-state spin system. ' +
      'Published in Nature Physics by teams from UCCS, RPTU Kaiserslautern-Landau, and Fraunhofer-ITWM. ' +
      'HELIOS relevance: provides the first experimentally confirmed room-temperature spin-wave coherent phase reference, enabling the SHNO Kuramoto array to lock to a magnon BEC ground state rather than a classical microwave oscillator, and independently corroborates the QuVET phonon-magnon coherence result (L30). ' +
      'The spontaneous phase ordering mechanism also suggests that 3D hopfion harbors can be seeded from magnon condensate vortex cores, reducing nucleation energy barriers.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'uccs-magnon-bec-coherence-2026',
      year: 2026,
      title: 'Spontaneous Magnon BEC Coherence — Room Temp (UCCS / Nature Physics 2026)',
      tag: 'DEMONSTRATED',
      order: 38,
    },
  },
  {
    id: 'sato-larh3b2-borophene-2026',
    title: 'Stable Borophene via LaRh₃B₂ Surface Exposure: Electronic Nematic State & Van Hove Singularity',
    source: 'Takafumi Sato et al. (Tohoku University WPI-AIMR), Science Advances (July 2026)',
    url: 'https://phys.org/news/2026-07-scientists-stable-boron-graphene-uncover.pdf',
    publishedAt: '2026-07-02',
    stage: 'current',
    tags: [
      'borophene',
      'larh3b2',
      'electronic-nematic',
      'van-hove-singularity',
      'honeycomb-boron',
      'symmetry-breaking',
      'magnon-coupling',
      'flat-band-dos',
      '2d-material-stability',
    ],
    summary:
      'Tohoku University researchers (Sato et al., Science Advances, July 2026) synthesise a stable two-dimensional borophene analogue by exposing the honeycomb boron layers at the surface of the three-dimensional LaRh₃B₂ crystal, bypassing the synthesis instability of free-standing borophene. ' +
      'ARPES and STM reveal two key features: (1) an electronic nematic state in which electrons spontaneously break the crystal six-fold symmetry and align directionally — analogous to a liquid crystal — and (2) a van Hove singularity (strongly elevated density of states) at the Fermi level that amplifies electron–electron and electron–boson interactions. ' +
      'HELIOS relevance: (a) Van Hove singularity at E_F boosts electron-magnon coupling strength, directly reinforcing the magnon BEC coherence layer (L32) and the QuVET phonon-magnon channel (L30); (b) Electronic nematic directional order provides a candidate mechanism for anisotropic Kuramoto synchronization coupling in SHNO arrays; (c) LaRh₃B₂ non-toxic metallic character makes it a candidate routing-channel interlayer for the 5-layer wafer stack as a lighter alternative to the TlFe₁.₆Se₂ thermoelectric shield.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'sato-larh3b2-borophene-2026',
      year: 2026,
      title: 'Stable Borophene (LaRh₃B₂) — Nematic State & Van Hove Singularity (Tohoku 2026)',
      tag: 'DEMONSTRATED',
      order: 39,
    },
  },
  {
    id: 'su-lindner-active-brownian-states-2023',
    title: 'Four Distinct States of Motion in Active Brownian Particles Under Bias and Friction',
    source: 'Meng Su & Benjamin Lindner, The European Physical Journal E (EPJ E, 2023)',
    url: 'https://phys.org/news/2023-05-brownian-particles-distinct-states-motion.pdf',
    publishedAt: '2023-05-01',
    stage: 'established',
    tags: [
      'active-brownian-particles',
      'stochastic-dynamics',
      'locked-state',
      'running-state',
      'switching-states',
      'noise-robust-attractors',
      'brownian-reservoir-computer',
      'dynamical-bifurcation',
      'reservoir-computing',
    ],
    summary:
      'Su & Lindner (EPJ E, 2023) demonstrate that self-propelled active Brownian particles under competing bias and friction forces exhibit four topologically distinct dynamical states: ' +
      'a locked state (confinement), a driving/running state (persistent motion), and two switching states (locked↔running and running↔running). ' +
      'Crucially, random thermal noise shifts average speeds but does not destroy the identity or topology of these four states — they persist as robust attractors across noise levels. ' +
      'HELIOS relevance: provides rigorous theoretical grounding for the HELIOS-3D Brownian Reservoir Computer (BRC) simulation nodes S3/S4. ' +
      'The four-state classification directly maps to hopfion dynamical modes in topographic harbor wells under spin-torque bias: ' +
      '(1) locked = confined 3D hopfion texture below threshold torque; (2) running = driven hopfion propagation; (3/4) switching = stochastic toggling between confinement and propagation regimes used for reservoir encoding. ' +
      'Noise-robustness of state identity supports the BRC ensemble noise-averaging claim (S4) and promotes BRC reservoir state classification from phenomenological to theoretically grounded.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'su-lindner-active-brownian-states-2023',
      year: 2023,
      title: 'Four Brownian Attractor States — BRC Theoretical Grounding (Su & Lindner, EPJ E 2023)',
      tag: 'DEMONSTRATED',
      order: 40,
    },
  },
  {
    id: 'scitokyo-q-director-helimagnet-2026',
    title: 'Reversible Electric-Current Control of Helix Propagation Direction in Cubic Chiral Magnet Co₈.₅Zn₈.₅Mn₃',
    source: 'Institute of Science Tokyo, Communications Materials (July 2026)',
    url: 'https://phys.org/news/2026-07-route-electrically-helimagnetic.pdf',
    publishedAt: '2026-07-01',
    stage: 'current',
    tags: [
      'helimagnet',
      'q-director',
      'chiral-magnet',
      'current-control',
      'dmi',
      'helix-propagation',
      'bistable-write',
      'co-zn-mn',
      'spintronics',
      'topological-texture-writing',
    ],
    summary:
      'Institute of Science Tokyo (Communications Materials, July 2026) demonstrates reversible reorientation of the helix propagation vector (q-director) in the cubic chiral magnet Co₈.₅Zn₈.₅Mn₃ by reversing electric current polarity under an applied magnetic field. ' +
      'The current-driven switching achieves a 90° rotation of the q-director and is fully reversible: flipping current polarity restores the original propagation axis. ' +
      'HELIOS relevance: (1) Provides the first experimentally demonstrated current-addressable, bistable helix axis write mechanism in a cubic chiral magnet — the same crystal class (B20-type) that hosts skyrmion lattices and whose 3D extension hosts hopfions. ' +
      '(2) Current-polarity-reversible 90° q-rotation maps directly onto a two-state write encoding compatible with the Spin-ConfSeq compiler layer (C2). ' +
      '(3) Directly validates current-tunable DMI axis steering for the S-SAF Super-Moiré stressor layer (H5) in L3 chiral harbors. ' +
      '(4) Institute of Science Tokyo alignment with the existing L2 thermoelectric shield paper (L28, Katase et al.) confirms institutional synthesis feasibility. ' +
      'Corroborated by MnAu₂ chirality control results (Phys. Rev. Research 2026) showing current-direction-dependent chirality from multidomain states.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'scitokyo-q-director-helimagnet-2026',
      year: 2026,
      title: 'Current-Reversible q-Director in Co₈.₅Zn₈.₅Mn₃ Chiral Magnet (Sci. Tokyo 2026)',
      tag: 'DEMONSTRATED',
      order: 41,
    },
  },
  {
    id: 'tud-twist-ultrathin-magnet-retention-2026',
    title: 'Twist-Angle-Controlled Field-Free Magnetization Retention in Ultrathin Magnetic Monolayers',
    source: 'TU Darmstadt (international team), Nature Communications (July 2026)',
    url: 'https://phys.org/news/2026-07-ultrathin-magnet-retains-magnetization-field.pdf',
    publishedAt: '2026-07-01',
    stage: 'current',
    tags: [
      'ultrathin-magnet',
      'twist-angle',
      'moiré-engineering',
      'field-free-retention',
      'magnetization-retention',
      '2d-monolayer',
      'memory-stability',
      'chiral-harbor',
      'post-write-retention',
    ],
    summary:
      'TU Darmstadt-led international team (Nature Communications, July 2026) demonstrates that the magnetic properties of ultrathin atomic monolayers can be precisely tuned by introducing a slight twist between two layers. ' +
      'The key result: the material retains its magnetization state even after external magnetic fields are changed — field-free retention after write. ' +
      'HELIOS relevance: (1) Directly addresses the write-then-hold gap in the L3 chiral harbor design: the q-director result (L35) showed current-addressable bistable helix writing but required an applied field during the write pulse; this twist-controlled layer provides the post-write retention mechanism without a continuous external bias. ' +
      '(2) Twist angle is already a design knob in the Super-Moiré S-SAF stressor (H5); this result confirms experimentally that the same moiré engineering framework controls magnetization retention — a key durability metric for spintronic memory. ' +
      '(3) Field-free retention is required for energy-efficient zero-standby-power operation of L3 3D hopfion harbors; this eliminates the holding-field power overhead from the architecture. ' +
      '(4) Part of the moiré engineering cluster (connects to L21 Twistronique / Inphinie, L29 ETH phononic graded metamaterials) — extending moiré control from phonons and electronic structure to direct magnetization retention.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'tud-twist-ultrathin-magnet-retention-2026',
      year: 2026,
      title: 'Twist-Controlled Field-Free Magnetization Retention — Ultrathin Layers (TU Darmstadt 2026)',
      tag: 'DEMONSTRATED',
      order: 42,
    },
  },
  {
    id: 'demming-molecular-ratchets-2026',
    title: 'Molecular ratchets and motor proteins: unlocking the chemistry of biological motion',
    source: 'Anna Demming (Chemistry World 2026)',
    url: 'https://www.chemistryworld.com/features/molecular-ratchets-unlocking-the-chemistry-of-biological-motion/4023864.article',
    publishedAt: '2026-07-20',
    stage: 'established',
    tags: [
      'molecular-ratchets',
      'molecular-motors',
      'non-equilibrium-thermodynamics',
      'chemical-reaction-networks',
      'energy-transduction',
      'active-transport',
      'gel-contraction',
    ],
    summary:
      'Feature article summarizing breakthroughs in chemically fuelled synthetic molecular ratchets (Borsley, Leigh, Ragazzon) that transduce non-equilibrium energy into gel contraction and active transport gradients, combined with open chemical reaction network thermodynamics (Esposito) and pathway selection costs (Smith, Gagrani).',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'demming-molecular-ratchets-2026',
      year: 2026,
      title: 'Molecular Ratchets & CRN Energy Transduction (Demming / Chem. World 2026)',
      tag: 'DEMONSTRATED',
      order: 43,
    },
  },
  {
    id: 'you-magana-loaiza-quantum-metacrystals-2026',
    title: 'Quantum statistical plasmonic metacrystals',
    source: 'Chenglong You, Omar S. Magaña-Loaiza et al. (Nature 2026)',
    url: 'https://doi.org/10.1038/s41586-026-10782-3',
    publishedAt: '2026-07-15',
    stage: 'established',
    tags: [
      'plasmonic-metacrystals',
      'quantum-statistics',
      'coherence-bands',
      'second-order-coherence',
      'many-body-quantum-photonics',
      'room-temperature-quantum-material',
      'fock-states',
    ],
    summary:
      'First room-temperature quantum material intrinsically sensitive to the quantum coherence (g²(0)) of light. Meta-atom nanoantenna arrays form allowed and forbidden quantum statistical bands that selectively transmit or filter multiphoton fields according to their photon statistics, preserving Fock states across propagation depth.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'you-magana-loaiza-quantum-metacrystals-2026',
      year: 2026,
      title: 'Quantum Statistical Metacrystals (You & Magaña-Loaiza, Nature 2026)',
      tag: 'DEMONSTRATED',
      order: 44,
    },
  },
  {
    id: 'yumigeta-mutlu-agnr-gamma-irradiation-2026',
    title: 'Electrical and Structural Response of Nine-Atom-Wide Armchair Graphene Nanoribbon Transistors to Gamma Irradiation',
    source: 'Kentaro Yumigeta, Zafer Mutlu et al. (ACS Appl. Mater. Interfaces 2026)',
    url: 'https://doi.org/10.1021/acsami.6c02516',
    publishedAt: '2026-04-20',
    stage: 'established',
    tags: [
      'graphene-nanoribbons',
      '9-agnr',
      'anderson-localization',
      'edge-disorder',
      'gamma-irradiation',
      'radiation-sensing',
      'extreme-environments',
    ],
    summary:
      'Demonstrates that ~1 nm wide 9-atom armchair graphene nanoribbon (9-AGNR) FETs undergo 1D Anderson localization when edge disorder is induced by gamma irradiation, trapping charge carriers and shifting electrical conductivity in a predictable manner for radiation-hardened sensing.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'yumigeta-mutlu-agnr-gamma-irradiation-2026',
      year: 2026,
      title: '9-AGNR Transistors & Anderson Localization (Yumigeta & Mutlu, ACS AMI 2026)',
      tag: 'DEMONSTRATED',
      order: 45,
    },
  },
  {
    id: 'fujisawa-okada-cete3-frustration-2026',
    title: 'Versatile electronic phases enabled by intertwined multiple frustrations in an antiferromagnetic two-dimensional semimetal',
    source: 'Yuita Fujisawa, Yoshinori Okada, Ryutaro Okuma et al. (Nature Communications 2026)',
    url: 'https://doi.org/10.1038/s41467-026-75048-y',
    publishedAt: '2026-07-23',
    stage: 'established',
    tags: [
      'cete3',
      'electronic-frustration',
      'charge-density-wave',
      'striped-checkerboard-switch',
      'double-q-magnetic-order',
      'antiferromagnetic-semimetal',
      'van-der-waals-materials',
    ],
    summary:
      'Demonstrates that small magnetic fields switch the 2D van der Waals semimetal CeTe₃ between competing frustrated electronic ground states (striped vs. checkerboard charge patterns) by reorganizing underlying double-q antiferromagnetic spin structures coupled to mobile conduction electrons.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'fujisawa-okada-cete3-frustration-2026',
      year: 2026,
      title: 'CeTe₃ Frustrated Electronic Switching (Fujisawa & Okada, Nat. Commun. 2026)',
      tag: 'DEMONSTRATED',
      order: 46,
    },
  },
  {
    id: 'ngirmang-lin-quantum-pic-simulation-2026',
    title: 'Particle-in-cell simulations of quantum plasmas',
    source: 'Gregory K. Ngirmang, Wu Lin et al. (Computer Physics Communications 2026)',
    url: 'https://doi.org/10.1016/j.cpc.2026.110305',
    publishedAt: '2026-07-22',
    stage: 'established',
    tags: [
      'particle-in-cell',
      'quantum-plasma',
      'condensed-matter-physics',
      'light-matter-interactions',
      'plasmonics',
      'band-structure-dispersion',
      'multiscale-simulation',
    ],
    summary:
      'Extends Particle-in-Cell (PIC) plasma simulation code with four condensed-matter quantum physics modules (momentum initialization, material boundaries, dispersive bound particles, and band-structure dispersion) to enable multi-scale simulation of light-matter interactions in metals, semiconductors, and 2D quantum materials.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'ngirmang-lin-quantum-pic-simulation-2026',
      year: 2026,
      title: 'Quantum Plasma Particle-in-Cell Simulation (Ngirmang & Lin, CPC 2026)',
      tag: 'DEMONSTRATED',
      order: 47,
    },
  },
  {
    id: 'fu-ichibha-nnqmc-pseudopotential-2026',
    title: 'Empowering neural network-based quantum Monte Carlo with local pseudopotentials',
    source: 'Weizhong Fu, Ryunosuke Fujimaru, Tom Ichibha et al. (Nature Computational Science 2026)',
    url: 'https://doi.org/10.1038/s43588-026-01008-7',
    publishedAt: '2026-07-22',
    stage: 'established',
    tags: [
      'quantum-monte-carlo',
      'neural-networks',
      'local-pseudopotentials',
      'pseudo-hamiltonian',
      'bayesian-localization',
      'electronic-structure',
      'large-scale-quantum-simulation',
    ],
    summary:
      'Combines neural network Quantum Monte Carlo (NNQMC) with Bayesian localization of pseudo-Hamiltonians (local pseudopotentials), overcoming high computational cost barriers to enable accurate ab initio electronic structure calculations of large material systems.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'fu-ichibha-nnqmc-pseudopotential-2026',
      year: 2026,
      title: 'NNQMC Local Pseudopotentials (Fu & Ichibha, Nat. Comput. Sci. 2026)',
      tag: 'DEMONSTRATED',
      order: 48,
    },
  },
  {
    id: 'chun-kwak-qd-solvent-engineering-2026',
    title: 'Machine-learning-enabled solvent engineering for uniform quantum dot packing in efficient and stable quantum-dot light-emitting diodes',
    source: 'Beomsoo Chun, Jaehoon Lim, Jeonghun Kwak et al. (Reports on Progress in Physics 2026)',
    url: 'https://doi.org/10.1088/1361-6633/ae8470',
    publishedAt: '2026-07-15',
    stage: 'established',
    tags: [
      'quantum-dots',
      'qled',
      'solvent-engineering',
      'machine-learning',
      'inverse-design',
      'afm-morphology',
      'solution-processing',
      'nanoparticle-packing',
    ],
    summary:
      'Establishes an inverse machine-learning platform that correlates solvent physical properties (vapor pressure, viscosity, dielectric constant) with AFM surface morphology, predicting multi-solvent mixtures for uniform quantum dot deposition that double efficiency and extend operational lifetime 40-fold.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'chun-kwak-qd-solvent-engineering-2026',
      year: 2026,
      title: 'Inverse ML QD Solvent Engineering (Chun & Kwak, Rep. Prog. Phys. 2026)',
      tag: 'DEMONSTRATED',
      order: 49,
    },
  },
  {
    id: 'barbieri-demoulin-vlasov-stochastic-2026',
    title: 'Collisionless stationary states of a stratified plasma in an expanding magnetic tube with stochastic heating',
    source: 'Luca Barbieri, Pascal Démoulin, and Daniel Verscharen (arXiv:2607.21313v1, July 2026)',
    url: 'https://arxiv.org/abs/2607.21313',
    publishedAt: '2026-07-24',
    stage: 'established',
    tags: [
      'vlasov-kinetics',
      'expanding-magnetic-flux-tubes',
      'stochastic-heating',
      'loss-cone-anisotropy',
      'magnetic-moment-conservation',
      'coarse-grained-kinetics',
      'stellar-coronae',
    ],
    summary:
      'Derives exact analytical Vlasov solutions for collisionless stratified plasma in expanding magnetic flux tubes with stochastic heating, establishing loss-cone anisotropy hierarchy (T_perp <= T <= T_b <= T_parallel) and non-monotonic parallel temperature scaling.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'barbieri-demoulin-vlasov-stochastic-2026',
      year: 2026,
      title: 'Collisionless Vlasov Plasma Kinetics (Barbieri, Démoulin, & Verscharen 2026)',
      tag: 'DEMONSTRATED',
      order: 50,
    },
  },
  {
    id: 'basak-biswas-moffatt-fractal-2026',
    title: 'Fractal Scaling of Moffatt Vortices in Triangular Cavity Flow',
    source: 'Rathindra Nath Basak, Sougata Biswas, and Jiten C. Kalita (arXiv:2607.20976v1, July 2026)',
    url: 'https://arxiv.org/abs/2607.20976',
    publishedAt: '2026-07-23',
    stage: 'established',
    tags: [
      'fractal-scaling',
      'moffatt-vortices',
      'area-perimeter-method',
      'self-similarity',
      'triangular-cavity-flow',
      'vorticity-distribution',
      'corner-flows',
    ],
    summary:
      'Quantifies self-similar Moffatt corner vortex cascades using the area-perimeter method, proving that nested eddies possess non-integer fractal dimensions between 1 and 2 and deriving a generalized grid-independent scaling law D(n).',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'basak-biswas-moffatt-fractal-2026',
      year: 2026,
      title: 'Fractal Scaling of Moffatt Vortices (Basak, Biswas, & Kalita 2026)',
      tag: 'DEMONSTRATED',
      order: 51,
    },
  },
  {
    id: 'zhou-liang-incoherent-milnor-2026',
    title: 'General framework for incoherent topological structured light and optical information encoding',
    source: 'Ao Zhou, Dong Xu, Yaning Zhou, Peng Li, Zhigang Chen, Chunhao Liang et al. (Nat. Commun. / arXiv 2026)',
    url: 'https://doi.org/10.1038/s41467-026-72774-1',
    publishedAt: '2026-07-26',
    stage: 'established',
    tags: [
      'incoherent-topological-light',
      'milnor-polynomial',
      'coherence-singularities',
      'hopf-links',
      'trefoil-knots',
      'artin-braid-group',
      'dish-holography',
    ],
    summary:
      'Introduces the Incoherent Milnor Polynomial framework for real-space incoherent topological structured light, embedding Hopf links and trefoil knots into coherence singularities while proving topological configuration and statistical coherence intensity act as dual independent degrees of freedom.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'zhou-liang-incoherent-milnor-2026',
      year: 2026,
      title: 'Incoherent Milnor Polynomial Topological Light (Zhou & Liang 2026)',
      tag: 'DEMONSTRATED',
      order: 52,
    },
  },
  {
    id: 'mizrachi-raveh-storm-rdma-2026',
    title: 'STORM: RDMA-based Monte Carlo Transport Scheme for Distributed-Memory Particle Simulations',
    source: 'Maor Mizrachi, Barak Raveh, and Elad Steinberg (arXiv:2607.20639v1, July 2026)',
    url: 'https://arxiv.org/abs/2607.20639',
    publishedAt: '2026-07-22',
    stage: 'established',
    tags: [
      'rdma-transport',
      'one-sided-communication',
      'lock-free-spsc-ring-buffer',
      'monte-carlo-transport',
      'libfabric-ofi',
      'parallel-scaling',
      'distributed-memory',
    ],
    summary:
      'Presents STORM, an open-source library for distributed Monte Carlo transport utilizing lock-free single-producer single-consumer (SPSC) ring-buffer Handlers and one-sided RDMA operations (libfabric/OFI) to sustain >97% weak scaling and >88% strong scaling across 13,440 cores.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'mizrachi-raveh-storm-rdma-2026',
      year: 2026,
      title: 'STORM Lock-Free RDMA Particle Transport (Mizrachi, Raveh, & Steinberg 2026)',
      tag: 'DEMONSTRATED',
      order: 53,
    },
  },
  {
    id: 'yadav-chuntonov-vibronic-transduction-2026',
    title: 'Collective Electronic Entanglement via Infrared Cavity-Induced Vibronic Transduction',
    source: 'Vivek Yadav, Bar Cohn, Shmuel Sufrin, Uri Peskin, and Lev Chuntonov (Technion, July 2026)',
    url: 'https://doi.org/10.1021/acs.jpclett.2026',
    publishedAt: '2026-07-26',
    stage: 'established',
    tags: [
      'vibronic-transduction',
      'vibrational-strong-coupling',
      'tavis-cummings-holstein',
      'feshbach-projection',
      'ensemble-dilution-bypass',
      'scale-invariance',
      'room-temperature-entanglement',
    ],
    summary:
      'Demonstrates a violation of the O(1/N) collective ensemble dilution penalty under Vibrational Strong Coupling (VSC), proving macroscopically synchronized electronic responses scale as O(1) per molecule via a synthetic cavity-mediated vibronic quantum transduction bridge.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'yadav-chuntonov-vibronic-transduction-2026',
      year: 2026,
      title: 'Scale-Invariant Vibronic Quantum Transduction (Yadav & Chuntonov et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 54,
    },
  },
  {
    id: 'ge-gonski-quantum-autoencoder-fpga-2026',
    title: 'Classical Hardware Acceleration of Quantum Autoencoders for Real-Time Anomaly Detection in Collider Experiments',
    source: 'Ivan Ge, Sagar Addepalli, Abhilasha Dave, and Julia Gonski (Stanford & SLAC, arXiv:2607.20302v1, July 2026)',
    url: 'https://arxiv.org/abs/2607.20302',
    publishedAt: '2026-07-22',
    stage: 'established',
    tags: [
      'quantum-autoencoder',
      'qml-fpga-synthesis',
      'sub-microsecond-latency',
      'quantum-mutual-information',
      'trash-wire-z-score',
      'real-time-anomaly-detection',
      'tiny-ml',
    ],
    summary:
      'Demonstrates real-time quantum autoencoder (QAE) emulation on classical FPGAs (Alveo U200) utilizing quantum mutual information register bisection and fixed-point quantization (ap_fixed<14, 3>) to achieve sub-microsecond (0.47 us) anomaly detection with 23 quantum parameters.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'ge-gonski-quantum-autoencoder-fpga-2026',
      year: 2026,
      title: 'FPGA Quantum Autoencoder Anomaly Trigger (Ge & Gonski et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 55,
    },
  },
  {
    id: 'jaouni-ghobadi-knot-sorter-2026',
    title: 'Full-Field Mode Sorter for Optical Knots',
    source: 'Tareq Jaouni, Roohollah Ghobadi, & Ebrahim Karimi (arXiv:2606.23438, June 2026)',
    url: 'https://arxiv.org/abs/2606.23438',
    publishedAt: '2026-06-22',
    stage: 'established',
    tags: [
      'optical-knots',
      'mode-sorter',
      'topological-light',
      'full-field-phase-mask',
      'milnor-polynomials',
      'high-dimensional-qkd',
    ],
    summary:
      'Demonstrates a full-field optical mode sorter for 3D topological light field alphabets (Hopf link, trefoil, cinquefoil) using phase-only elements, achieving 93% sorting ability and low crosstalk under environmental perturbations.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'jaouni-ghobadi-knot-sorter-2026',
      year: 2026,
      title: 'Full-Field Optical Knot Sorter (Jaouni et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 56,
    },
  },
  {
    id: 'kinder-gauged-hopf-oam-flux-2026',
    title: 'Photonic OAM Flux in Gauged Hopf Lattices',
    source: 'Aaron Michael Kinder (arXiv:2607.16520v1, July 2026)',
    url: 'https://arxiv.org/abs/2607.16520',
    publishedAt: '2026-07-17',
    stage: 'established',
    tags: [
      'topological-photonics',
      'oam-flux',
      'gauged-hopf-lattice',
      'flux-flywheels',
      'relativistic-fermion-analogs',
      'golden-angle-correlations',
      'survival-probability',
    ],
    summary:
      'Couples Laguerre–Gaussian twisted photon packets to a gauged Hopf lattice with discrete flux flywheels, demonstrating persistent core features, mean survival ≈ 0.150 at critical λt = 2, and golden-angle OAM mode correlations as photonic analogs to non-diffractive relativistic twisted fermion cores.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'kinder-gauged-hopf-oam-flux-2026',
      year: 2026,
      title: 'Photonic OAM Flux in Gauged Hopf Lattices (Kinder 2026)',
      tag: 'DEMONSTRATED',
      order: 57,
    },
  },
  {
    id: 'binnie-fang-vector-ptycho-hopf-2026',
    title: '3D Imaging of Complex Skyrmion and Hopf Topologies in an Extended Sample',
    source: 'I. Binnie, H. Fang et al. (STROBE NSF Center, JILA, UC Berkeley, ALS LBNL, UCLA, UCSD, 2026)',
    url: 'https://arxiv.org/abs/2606.27365',
    publishedAt: '2026-06-25',
    stage: 'established',
    tags: [
      'vector-ptycho-tomography',
      'soft-x-ray',
      '3d-magnetic-spin-textures',
      'fe-gd-multilayers',
      'barrel-skyrmion-tubes',
      'twisted-helicity',
      'fractional-hopfions',
    ],
    summary:
      'Reconstructs extended 3D magnetic spin textures over >0.4 µm³ volumes at 8 nm voxel resolution via soft X-ray vector ptycho-tomography without priors, revealing 24 barrel-shaped skyrmion tubes with depth-dependent wall widths (23–40 nm), twisted helicity (±155° to ±30°), and fractional Hopf index H ≈ ±0.3.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'binnie-fang-vector-ptycho-hopf-2026',
      year: 2026,
      title: '3D Vector Ptycho-Tomography of Skyrmions & Hopfions (Binnie & Fang et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 58,
    },
  },
  {"id": "lin-spin-proximity-graphene-2026", "title": "Spin magnetic proximity effect in graphene superlattices", "source": "Yijie Lin, Daniel Burrow et al. (Nature Communications 2026)", "url": "https://doi.org/10.1038/s41467-026-71915-w", "publishedAt": "2026-04-15", "stage": "established", "tags": ["graphene", "spin-transport", "hbn", "electrical-readout"], "summary": "Cobalt-contact magnetic proximity reverses graphene/hBN nonlocal spin signals under gate control, including at room temperature; >300 ohms and near-50% spin polarization are cryogenic measurements. HELIOS: Explore a gate-selectable spin injector or detector alongside a planar magnetic texture device. Limitation: No individual hopfion readout, no room-temperature 50% polarization benchmark.", "evidenceLevel": "DEMONSTRATED", "publicUse": "timeline", "timeline": {"id": "lin-spin-proximity-graphene-2026", "year": 2026, "title": "Gate-tunable graphene spin filtering", "tag": "DEMONSTRATED", "order": 59}},
  {"id": "tseng-bcn-p-channel-2026", "title": "Wafer-scale epitaxy growth of high-mobility p-type boron carbon nitride", "source": "Chien-Chih Tseng, Chang-Hsun Huang et al. (Nature 2026)", "url": "https://doi.org/10.1038/s41586-026-11047-9", "publishedAt": "2026-09-30", "stage": "established", "tags": ["bcn", "p-type-semiconductor", "wafer-scale", "peripheral-electronics"], "summary": "Wafer-scale monolayer BCN p-channel FETs achieve 100 cm²/V/s mobility, >0.9 mA/µm on-current and on/off ratio 10^8. HELIOS: Evaluate ultrathin BCN as peripheral/gating electronics for a future stacked device. Limitation: No magnetism or hopfions in BCN; heterogeneous magnetic-stack integration is untested.", "evidenceLevel": "DEMONSTRATED", "publicUse": "timeline", "timeline": {"id": "tseng-bcn-p-channel-2026", "year": 2026, "title": "Wafer-scale p-type BCN FETs", "tag": "DEMONSTRATED", "order": 60}},
  {"id": "dinh-uote-chiral-afm-2026", "title": "A chiral superlattice route to spin-split topological antiferromagnetism", "source": "Thao Dinh, Mengke Liu, Jian-Xiang Qiu et al. (Nature 2026)", "url": "https://doi.org/10.1038/s41586-026-11073-7", "publishedAt": "2026-10-07", "stage": "established", "tags": ["uote", "antiferromagnet", "chiral-superlattice", "berry-curvature"], "summary": "Chiral superlattice order in collinear AFM UOTe produces spin splitting, Berry curvature and spin-polarized current; anomalous Hall angle ~0.14 occurs near 150 K. HELIOS: Investigate chiral structural modulation as a separate potential spin-transport route. Limitation: No room-temperature operation, magnetic soliton stabilization or complete HELIOS readout.", "evidenceLevel": "DEMONSTRATED", "publicUse": "timeline", "timeline": {"id": "dinh-uote-chiral-afm-2026", "year": 2026, "title": "UOTe chiral-superlattice AFM response", "tag": "DEMONSTRATED", "order": 61}},
  {"id": "xie-ouroworld-periodic-4dgs-2026", "title": "OuroWorld: Bringing Any 3D World Alive as Diverse, Endlessly Looping 3D Cinemagraphs", "source": "You-Zhe Xie, Ting-Wei Chou et al. (arXiv:2610.12461 2026)", "url": "https://arxiv.org/abs/2610.12461", "publishedAt": "2026-10-08", "stage": "established", "tags": ["visualization", "4dgs", "periodic-animation", "non-physics"], "summary": "Fourier-series 4D Gaussian Splatting deformations generate seamless periodic scene animations in a graphics pipeline. HELIOS: Consider periodic animation components downstream of separately validated simulation outputs, without treating them as evidence. Limitation: Synthesized motion is not LLG dynamics, measured magnetic texture evolution or validated topological data.", "evidenceLevel": "DEMONSTRATED", "publicUse": "timeline", "timeline": {"id": "xie-ouroworld-periodic-4dgs-2026", "year": 2026, "title": "OuroWorld periodic 4DGS graphics", "tag": "DEMONSTRATED", "order": 62}},
  {"id": "zhang-crsbr-polariton-2026", "title": "Magnetic control of an exciton–polariton condensate in a van der Waals magnet", "source": "Heng Zhang, Niloufar Nilforoushan et al. (Nature Materials 2026)", "url": "https://doi.org/10.1038/s41563-026-02751-y", "publishedAt": "2026-10-08", "stage": "established", "tags": ["crsbr", "exciton-polariton", "magneto-optics", "magnon"], "summary": "CrSBr microwires in optical cavities exhibit magnetically tunable exciton–polariton condensation, with condensate-energy shifts up to 10.5 meV at 2 T. HELIOS: Explore a future magnon-to-optical sensing interface only after measuring coupling from an actual texture. Limitation: No hopfion-specific optical readout or room-temperature operating device demonstrated.", "evidenceLevel": "DEMONSTRATED", "publicUse": "timeline", "timeline": {"id": "zhang-crsbr-polariton-2026", "year": 2026, "title": "CrSBr magnetically tunable polariton condensate", "tag": "DEMONSTRATED", "order": 63}},
  {
    id: 'qiu-huang-perovskite-spin-cascade-2026',
    title: 'Perovskite chiral multiple quantum wells with extended spin lifetime via efficient spin cascade',
    source: 'Jian Qiu, Yuling Huang, Pui Ying Wong et al. (Nature Photonics 2026)',
    url: 'https://doi.org/10.1038/s41566-026-02027-6',
    publishedAt: '2026-10-15',
    stage: 'established',
    tags: ['perovskite', 'chiral-multiple-quantum-wells', 'spin-cascade', 'room-temperature-spin-coherence', 'ciss', 'spin-photon-interface'],
    summary: 'Oriented chiral quantum wells create a spin-cascade mechanism with approximately 5 ns spin coherence at room temperature; the paper separately reports over 80% spin-dependent charge transport polarization. Translating this interface into a magnetic hopfion device is untested.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'qiu-huang-perovskite-spin-cascade-2026',
      year: 2026,
      title: 'Room-temperature Chiral Perovskite Spin Cascade (Qiu et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 64,
    },
  },
  {
    id: 'wang-yu-helical-edge-altermagnet-stm-2026',
    title: 'Atomic-scale spin sensing of a 2D d-wave altermagnet via helical tunneling',
    source: 'Zhuying Wang, Shuikang Yu, Xingkai Cheng, Xiaoyu Xiao et al. (Nature 2026)',
    url: 'https://doi.org/10.1038/s41586-026-11257-1',
    publishedAt: '2026-10-13',
    stage: 'established',
    tags: [
      'altermagnetism',
      'helical-edge-states',
      'topological-stm',
      'spin-sensitive-quasiparticle-interference',
      'kv2se2o',
      'alpha-bi4br4',
      'atomic-scale-magnetic-metrology',
    ],
    summary:
      'Helical edge states in an alpha-Bi4Br4 scanning tunnelling microscope tip permit spin-sensitive atomic imaging. Real-space sublattice mapping, field-sensitive spectroscopy and bias-reversing quasiparticle interference provide converging evidence for d-wave altermagnetism in the surface layer of KV2Se2O. Applying the technique to HELIOS magnetic textures is an untested measurement proposal, not a device demonstration.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'wang-yu-helical-edge-altermagnet-stm-2026',
      year: 2026,
      title: 'Helical-Edge STM of 2D d-Wave Altermagnetism (Wang et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 65,
    },
  },
  {
    id: 'tornow-soavi-nonlinear-cd-berry-curvature-2026',
    title: 'Nonlinear circular dichroism reveals the local Berry curvature',
    source: 'Nele Tornow, Paul Herrmann, Clemens Schneider, Ferdinand Evers, Jan Wilhelm & Giancarlo Soavi (Nature Photonics 2026)',
    url: 'https://doi.org/10.1038/s41566-026-02025-8',
    publishedAt: '2026-10-13',
    stage: 'established',
    tags: [
      'berry-curvature',
      'electronic-quantum-geometry',
      'second-harmonic-generation',
      'nonlinear-circular-dichroism',
      'pump-probe',
      'wse2',
      'time-reversal-symmetry',
      'ultrafast-optical-metrology',
    ],
    summary:
      'Two-colour pump-probe second-harmonic circular dichroism, interpreted through an analytical model under optical time-reversal symmetry breaking, yields local electronic band Berry curvature 6.2 +/- 1.4 Å² at an optical resonance in monolayer WSe2. The single-resonance proportionality and multi-resonance conditions limit extrapolation; no magnetic hopfion topology or HELIOS device was measured.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'tornow-soavi-nonlinear-cd-berry-curvature-2026',
      year: 2026,
      title: 'Ultrafast Optical Berry Curvature Metrology (Tornow et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 66,
    },
  },
  {
    id: 'yama-wu-gap-diamond-siv-spin-photon-2026',
    title: 'Efficient spin-photon interactions in a scalable nanophotonic platform',
    source: 'Nicholas S. Yama, Chun-Chi Wu, Fariba Hatami & Kai-Mei C. Fu (Optica Quantum 2026)',
    url: 'https://doi.org/10.1364/OPTICAQ.607235',
    publishedAt: '2026-10-15',
    stage: 'established',
    tags: [
      'gap-on-diamond',
      'silicon-vacancy',
      'spin-photon-coupling',
      'high-cooperativity',
      'single-shot-spin-readout',
      'nanophotonic-cavity',
      'stamp-transfer',
      'cryogenic-spin-interface',
    ],
    summary:
      'A planar, stamp-transferred GaP-on-unetched-diamond platform fabricates >600 nanophotonic cavities at 99.5% yield, with measured SiV spin-photon cooperativity C>1 and single-shot electron-spin readout supported by spin relaxation T1>0.4 ms at 4 K. These cavity and defect results are not a yield benchmark for functioning qubit-network nodes; inter-device entanglement, on-chip nonlinear photonic functions, room-temperature operation, and magnetic hopfion readout remain untested.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'yama-wu-gap-diamond-siv-spin-photon-2026',
      year: 2026,
      title: 'GaP-on-Diamond SiV Spin–Photon Interface (Yama et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 67,
    },
  },
  {
    id: 'prabhu-dixit-forbidden-quantum-harmonics-2026',
    title: 'Sensing quantum fluctuations via forbidden harmonics in quantum materials',
    source: 'Kartik Prabhu & Gopal Dixit (Physical Review B 114, L140301, 2026; theoretical modeling)',
    url: 'https://doi.org/10.1103/v886-ypf7',
    publishedAt: '2026-09-01',
    stage: 'established',
    tags: [
      'theoretical-prediction',
      'quantum-optical-fluctuations',
      'squeezed-light',
      'graphene',
      'bicircular-drive',
      'forbidden-harmonics',
      'high-harmonic-generation',
      'helicity-resolved-spectroscopy',
      'photon-correlation-g2',
    ],
    summary:
      'Theoretical graphene modeling predicts that squeezing-induced fluctuations in a counterrotating omega/2omega quantum drive break the classical dynamical selection rule, activate otherwise forbidden 3n harmonics, and imprint input squeezing on emission helicities and enhanced super-Poissonian second-order intensity correlations. The reported evidence is theoretical, not an experimental graphene demonstration or a verified HELIOS magnetic-reservoir readout.',
    evidenceLevel: 'INFERRED',
    publicUse: 'timeline',
    timeline: {
      id: 'prabhu-dixit-forbidden-quantum-harmonics-2026',
      year: 2026,
      title: 'Predicted Quantum-Fluctuation-Activated Graphene Harmonics (Prabhu & Dixit 2026)',
      tag: 'INFERRED',
      order: 68,
    },
  },
  {
    id: 'coelho-zhao-lc-skyrmion-hall-2026',
    title: 'A liquid-crystal analogue of the skyrmion Hall effect',
    source: 'Rodrigo C. V. Coelho, Hanqing Zhao, Guilherme N. C. Amaral, Ivan I. Smalyukh, Margarida M. Telo da Gama & Mykola Tasinkevych (Nature Physics 2026)',
    url: 'https://doi.org/10.1038/s41567-026-03379-0',
    publishedAt: '2026-10-19',
    stage: 'established',
    tags: [
      'topological-solitons',
      'liquid-crystals',
      'torons',
      'skyrmion-tubes',
      'skyrmion-hall-analogue',
      'shear-flow',
      'vorticity',
      'thiele-equation',
      'boundary-conditions',
      'microfluidics',
      'cross-domain-validation',
    ],
    summary:
      'Experiments, simulations and theory establish shear-driven transverse motion of torons and skyrmion tubes in chiral liquid crystals. Tracer-particle controls and numerical calculations show soliton drift is much stronger than the weak transverse fluid mass flow, and simulations can produce opposite drift and mass-current directions. A liquid-crystal Thiele-type model identifies flow vorticity and anchoring boundaries as important; theoretical transverse mass flow scales cubically with shear rate. This is an analogue, not evidence of electrically driven magnetic hopfion transport or readout.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'coelho-zhao-lc-skyrmion-hall-2026',
      year: 2026,
      title: 'Shear-Driven Liquid-Crystal Skyrmion Hall Analogue (Coelho et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 69,
    },
  },
  {
    id: 'duffy-tu-spin-fluctuation-pairing-lcco-2026',
    title: 'Evidence for spin-fluctuation-mediated superconductivity in electron-doped cuprates',
    source: 'C. M. Duffy, S. J. Tu, Q. H. Chen, J. S. Zhang et al. (Nature Physics 2026)',
    url: 'https://doi.org/10.1038/s41567-026-03454-6',
    publishedAt: '2026-10-19',
    stage: 'established',
    tags: [
      'electron-doped-cuprates',
      'lcco',
      'antiferromagnetic-spin-fluctuations',
      'superconducting-pairing',
      'high-field-magnetoresistance',
      'anisotropic-inelastic-scattering',
      'boltzmann-transport-model',
      'combinatorial-doping',
      'model-supported-mechanism',
    ],
    summary:
      'Experiments measure doping-resolved dc resistivity and high-field magnetoresistance in electron-doped La2-xCexCuO4 thin films over x=0.116–0.188. A Boltzmann transport analysis with AFM hot-spot anisotropic scattering extracts a temperature-linear inelastic coupling factor that drops about tenfold as superconducting Tc falls from near 25 K to zero. The correlation supports (but does not directly observe) antiferromagnetic spin-fluctuation-mediated pairing; the article itself says hole-doped cuprates show contrasting transport. No HELIOS skyrmion, hopfion or superconducting readout is demonstrated.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'duffy-tu-spin-fluctuation-pairing-lcco-2026',
      year: 2026,
      title: 'Cuprate Spin-Fluctuation Pairing Evidence (Duffy et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 70,
    },
  },
  {
    id: 'bnl-great-sky-superconducting-neural-plasma-2026',
    title: 'First-of-a-Kind Super Intelligence Chips Successfully Analyze Fusion Plasmas',
    source: 'Brookhaven National Laboratory, Charity Plata (institutional newsroom release, 19 October 2026; technical paper pending)',
    url: 'https://www.bnl.gov/newsroom/news.php?a=123222',
    publishedAt: '2026-10-19',
    stage: 'current',
    tags: [
      'institutional-press-release',
      'technical-paper-pending',
      'superconducting-neural-network',
      'superconducting-neuromorphic-hardware',
      'brookhaven-national-laboratory',
      'great-sky',
      'diii-d',
      'torax',
      'tokamak-data-streaming',
      'plasma-anomaly-classification',
      'disruption-prediction',
      'sawtooth-instability',
      'real-time-control-candidate',
    ],
    summary:
      'According to an October 2026 Brookhaven institutional announcement (technical paper not yet released), a Great Sky superconducting neural network chip kept pace with replayed DIII-D plasma data sampled at one million samples per second while performing anomaly classification and disruption prediction, and analyzed separately simulated TORAX data for sawtooth onset prediction. One million input samples per second is NOT a million complete plasma simulations per second, a measured 1-microsecond end-to-end inference latency, a measured accuracy/energy advantage, or real-time in-tokamak closed-loop control. A tenfold larger neural chip and onsite DIII-D trials were plans for 2027, not demonstrated.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'bnl-great-sky-superconducting-neural-plasma-2026',
      year: 2026,
      title: 'BNL/Great Sky Superconducting Neuromorphic Plasma Stream Demo (2026)',
      tag: 'DEMONSTRATED',
      order: 71,
    },
  },
  {
    id: 'khalid-patel-optical-beam-shaping-pt-co-2026',
    title: 'Optical beam shaping induced reconfigurable magnetic domains',
    source: 'Muhammad Waleed Khalid, Sheena K. K. Patel, Koffi-Emanuel Sadzi et al. (Nature Communications 17, 10843, 2026)',
    url: 'https://doi.org/10.1038/s41467-026-77572-3',
    publishedAt: '2026-09-15',
    stage: 'established',
    tags: ['all-optical-switching', 'pt-co', 'ferromagnetic-multilayers', 'beam-shaping', 'femtosecond-laser', 'helicity-dependent', 'helicity-independent', 'multishot-nucleation', 'domain-wall-propagation', 'planar-write-path'],
    summary:
      'Experiments in [Pt/Co]N multilayers up to N=9 show that engineered femtosecond beam size and polarization select helicity-dependent multishot domain-wall propagation or tightly focused helicity-independent reversal, without magnetic bias fields. Focus spots range from ~0.96 to 1.92 µm, with a ~1.36 µm crossover in the tested regime; multiple pulses nucleate and enlarge switched domains. The advertised >1000x memory speed-up is a projected potential, NOT a measured memory-device benchmark. No single-shot on-chip writer, 3D hopfion switching or integrated HELIOS readout was demonstrated.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'khalid-patel-optical-beam-shaping-pt-co-2026',
      year: 2026,
      title: 'Beam-Shaped Pt/Co Optical Domain Switching (Khalid et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 72,
    },
  },
  {
    id: 'kobori-cryptochrome-chiral-spin-2026',
    title: 'Chirality-Induced Spin Selectivity in Photoinduced Charge-Separations of Cryptochrome: Potential Role in Magnetoreception',
    source: 'Yasuhiro Kobori, Misato Hamada, Tatsuya Iwata, Hiroki Nagashima, Masaaki Fuki, Hideki Kandori & Stefan Weber (Journal of Physical Chemistry Letters 2026)',
    url: 'https://doi.org/10.1021/acs.jpclett.6c02747',
    publishedAt: '2026-10-30',
    stage: 'established',
    tags: [
      'cryptochrome-dash', 'xenopus-laevis', 'photoinduced-charge-separation',
      'chiral-spin-selectivity', 'ciss', 'model-fitted-ciss', 'tryptophan-twist',
      'radical-pairs', 'singlet-triplet-dynamics', 'time-resolved-epr',
      'spin-coherence', 'low-temperature-epr', 'bio-interface',
    ],
    summary:
      'Time-resolved EPR of Xenopus laevis CRY-DASH at 120, 213 and 240 K, interpreted using spin-density-matrix simulations, supports an 8 +/- 1% model-fitted CISS contribution to secondary FAD/tryptophan radical-pair spin polarization and <=6% in the tertiary pair; twisting of an oxidized tryptophan is a proposed structural mechanism, not directly imaged motion. Model signaling-product yield anisotropy increases from ~0.3% to 1.6% upon adding 6% CISS, calculated at 332.5 mT (far above Earth field). This is not measured magnetic navigation or validated ambient-temperature magnetic sensing, and does not demonstrate HELIOS spin transport or hopfion readout.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'kobori-cryptochrome-chiral-spin-2026',
      year: 2026,
      title: 'Cryptochrome Radical-Pair CISS Spectroscopy (Kobori et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 73,
    },
  },
  {
    id: 'heimig-weber-res2-polaritonic-flatbands-2026',
    title: 'Topological control of polaritonic flatbands in anisotropic van der Waals metasurfaces',
    source: 'Connor Heimig, Thomas Weber, Cristina Cruciano et al. (Nature Materials 2026; optical photonics)',
    url: 'https://doi.org/10.1038/s41563-026-02776-3',
    publishedAt: '2026-10-29',
    stage: 'established',
    tags: [
      'rhenium-disulfide',
      'res2',
      'anisotropic-van-der-waals',
      'metasurface',
      'quasi-bound-state-in-continuum',
      'momentum-space-polarization-topology',
      'half-integer-dirac-points',
      'directional-flatbands',
      'exciton-polaritons',
      'polarization-resolved-strong-coupling',
      'room-temperature-optics',
    ],
    summary:
      'Room-temperature transmission and momentum-space polarimetry of patterned anisotropic ReS2 metasurfaces, supported by resonant-state expansion and full-wave calculations, demonstrate a far-field optical polarization vortex of integer charge -1 splitting into two -1/2 Dirac-point singularities. Orthogonal excitation polarizations select nearly dispersionless photonic directions, with >100-fold reduced curvature (directional, not 2D-flat); fitted Rabi splittings of 110 and 108 meV establish two anisotropic exciton-polariton strong-coupling branches. The half-integer charges belong to optical momentum-space polarization, not real-space magnetic texture; no magnetic hopfion, skyrmion, polariton laser, quantum logic or HELIOS readout was demonstrated.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'heimig-weber-res2-polaritonic-flatbands-2026',
      year: 2026,
      title: 'Topological ReS2 Polaritonic Directional Flatbands (Heimig et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 74,
    },
  },
  {
    id: 'sbalbi-kronenberger-spontaneous-valency-2026',
    title: 'Breaking symmetry in nanoparticle superlattices via spontaneous valency',
    source: 'Nicholas Sbalbi, Stephen Kronenberger, Hana Shinzawa, Matthew Ye, Arthi Jayaraman & Robert J. Macfarlane (Nature Materials, 2026)',
    url: 'https://doi.org/10.1038/s41563-026-02787-0',
    publishedAt: '2026-11-02',
    stage: 'established',
    tags: [
      'nanoparticle-self-assembly',
      'spontaneous-valency',
      'isotropic-nanoparticles',
      'electrostatic-tectons',
      'charged-polymer-ligands',
      'ligand-deformability',
      'peg-reorganization',
      'lower-coordination',
      'low-density-superlattices',
      'emergent-bond-directionality',
      'scaffold-morphology',
      'molecular-dynamics',
    ],
    summary:
      'Experiments and simulations show that oppositely charged, deformable polymer-ligand coronas on otherwise isotropic nanoparticles reorganize at interparticle contacts and produce spontaneous effective valency. Increasing ligand deformability reduces particle coordination, packing density and lattice symmetry relative to hard-sphere expectations; particle size and ligand length provide assembly controls, while wide-angle X-ray scattering supports PEG alignment. This demonstrated geometric self-assembly is not evidence of magnetic exchange, electronic percolation, spintronic coupling, reconfigurable neural hardware or a HELIOS hopfion scaffold. Associated simulation setup/analysis code DOI: 10.5281/zenodo.23045198.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'sbalbi-kronenberger-spontaneous-valency-2026',
      year: 2026,
      title: 'Spontaneous-Valency Low-Coordination Nanoparticle Lattices (Sbalbi et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 75,
    },
  },
  {
    id: 'ling-xiong-diffusive-memristor-hots-2026',
    title: 'Tunable diffusive memristor arrays for neuromorphic temporal computing',
    source: 'Yunzhi Ling, Zheshun Xiong, Yi Huang et al. (Nature Materials, 26 November 2026; 14 authors)',
    url: 'https://doi.org/10.1038/s41563-026-02815-z',
    publishedAt: '2026-11-26',
    stage: 'established',
    tags: [
      'diffusive-memristors',
      'ionic-filament-relaxation',
      'silver-ions',
      'platinum-percolation-interlayer',
      'polycrystalline-hafnium-oxide',
      'tunable-relaxation',
      'device-uniformity',
      'time-surfaces',
      'HOTS',
      'event-based-computing',
      'neuromorphic-mnist',
      'hardware-array-validation',
      'neuromorphic-temporal-computing',
      'physical-dynamics-benchmark',
    ],
    summary:
      'Experimental Ag/Pt-interfacial-network/polycrystalline-HfO2/Pt volatile diffusive memristors use platinum percolation sites and oxide grain boundaries to confine Ag-ion migration and improve device uniformity. Compliance-current and pulse-width protocols tune relaxation over two orders of magnitude. A 28 × 14 diffusive-memristor time-surface array connects to a separate 248 × 256 memristive crossbar SoC for a two-layer hierarchy-of-time-surfaces (HOTS) classifier, reaching 91.14% hardware versus 93.12% software accuracy on downsampled N-MNIST. Published Python HOTS analysis code includes measured relaxation curves, but these numbers do not establish full-resolution performance, a measured system-level energy advantage, independently trained memristor neurons, or any magnetic hopfion or HELIOS Brownian reservoir implementation.',
    evidenceLevel: 'DEMONSTRATED',
    publicUse: 'timeline',
    timeline: {
      id: 'ling-xiong-diffusive-memristor-hots-2026',
      year: 2026,
      title: 'Tunable Diffusive-Memristor Time-Surface Hardware (Ling et al. 2026)',
      tag: 'DEMONSTRATED',
      order: 76,
    },
  },
];

export const researchRecords = loadResearchRecords(seedResearchRecords);

export function getResearchRecordsByUse(use: ResearchUse): ResearchRecord[] {
  return researchRecords.filter((record) => record.publicUse === use);
}

export function getResearchTimelineRows(): ResearchTimelineRow[] {
  return researchRecords
    .filter((record): record is ResearchRecord & { timeline: ResearchTimelineEntry } => Boolean(record.timeline))
    .slice()
    .sort((left, right) => left.timeline!.order - right.timeline!.order)
    .map((record) => ({
      id: record.id,
      year: record.timeline!.year,
      title: record.timeline!.title,
      tag: record.timeline!.tag,
    }));
}

export function getResearchStageCounts(): Record<ResearchStage, number> {
  return researchRecords.reduce(
    (counts, record) => {
      counts[record.stage] += 1;
      return counts;
    },
    {
      established: 0,
      current: 0,
      speculative: 0,
      'project-ops': 0,
    } satisfies Record<ResearchStage, number>,
  );
}
