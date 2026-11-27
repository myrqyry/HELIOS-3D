import { researchRecords } from './research-ingestion';

export type SourceVerificationStatus = 'accessible' | 'unverified' | 'missing-url';

export interface SourceRegistryEntry {
  id: string;
  title: string;
  publisher: string;
  url?: string;
  archiveUrl?: string;
  status: SourceVerificationStatus;
  notes: string;
}

const accessibleRecordIds = new Set([
  'iea-ai-energy-crisis',
  'iizumi-crud-accounting',
  'ding-qiu-reservoir-thermodynamics',
  'ushakov-hybrid-domain-walls',
  'catalan-antiferroelectric-perspective',
  'ghanbari-oxide-moire-superlattices',
  'barrera-magnetic-flux-concentrators',
  'mustaf-kagome-superconductors',
  'park-programmable-crit-slow-light',
  'rf-seb-dispersive-spin-sensing',
  'shno-mutual-synchronization',
  'su8-one-shot-holographic-printing',
  'alphaevolve-quantum-lithography-discovery',
  'mos2-cerebellum-memtransistors-spintronics',
  'edge-slm-delta-net-qpu-self-correction',
  'super-moire-dmi-hopfion-stabilizer',
  'cte-graded-nanolaminate-scaffold-buffer',
  'plasmonic-spin-galvanic-optoelectronic-readout',
  'adak-excitons-vdw-magnetism',
  'lin-colloidal-metal-nitrides',
  'siskins-polymer-free-vdw-assembly',
  'kovnir-ai-magnito-magnets',
  'ouellette-agf-post-von-neumann',
  'inphinie-frustro-voltaic-storage',
  'inphinie-ipf-programmable-matter',
  'inphinie-twistronique',
  'inphinie-lsp1-thermodynamic-sailing',
  'inphinie-lichen-geometry',
  'inphinie-biophysique-frustration',
  'inphinie-ordinateur-matiere',
  'inphinie-post-von-neumann-architecture',
  'halcrow-skyrmions3d-julialab',
  'katase-science-tokyo-thermoelectric-2026',
  'kochmann-eth-phononic-metamaterial-2026',
  'quvet-physorg-quantum-vibronics-2026',
  'physorg-room-temp-multiferroic-2026',
  'uccs-magnon-bec-coherence-2026',
  'sato-larh3b2-borophene-2026',
  'su-lindner-active-brownian-states-2023',
  'scitokyo-q-director-helimagnet-2026',
  'tud-twist-ultrathin-magnet-retention-2026',
  'demming-molecular-ratchets-2026',
  'you-magana-loaiza-quantum-metacrystals-2026',
  'yumigeta-mutlu-agnr-gamma-irradiation-2026',
  'fujisawa-okada-cete3-frustration-2026',
  'ngirmang-lin-quantum-pic-simulation-2026',
  'fu-ichibha-nnqmc-pseudopotential-2026',
  'chun-kwak-qd-solvent-engineering-2026',
  'barbieri-demoulin-vlasov-stochastic-2026',
  'basak-biswas-moffatt-fractal-2026',
  'zhou-liang-incoherent-milnor-2026',
  'mizrachi-raveh-storm-rdma-2026',
  'yadav-chuntonov-vibronic-transduction-2026',
  'ge-gonski-quantum-autoencoder-fpga-2026',
  'jaouni-ghobadi-knot-sorter-2026',
  'kinder-gauged-hopf-oam-flux-2026',
  'binnie-fang-vector-ptycho-hopf-2026',
  'lin-spin-proximity-graphene-2026',
  'tseng-bcn-p-channel-2026',
  'dinh-uote-chiral-afm-2026',
  'xie-ouroworld-periodic-4dgs-2026',
  'zhang-crsbr-polariton-2026',
  'qiu-huang-perovskite-spin-cascade-2026',
  'wang-yu-helical-edge-altermagnet-stm-2026',
  'tornow-soavi-nonlinear-cd-berry-curvature-2026',
  'yama-wu-gap-diamond-siv-spin-photon-2026',
  'prabhu-dixit-forbidden-quantum-harmonics-2026',
  'coelho-zhao-lc-skyrmion-hall-2026',
  'duffy-tu-spin-fluctuation-pairing-lcco-2026',
  'bnl-great-sky-superconducting-neural-plasma-2026',
  'khalid-patel-optical-beam-shaping-pt-co-2026',
  'kobori-cryptochrome-chiral-spin-2026',
  'heimig-weber-res2-polaritonic-flatbands-2026',
  'sbalbi-kronenberger-spontaneous-valency-2026',
  'ling-xiong-diffusive-memristor-hots-2026',
]);

const recordSources: SourceRegistryEntry[] = researchRecords.map((record) => {
  const status: SourceVerificationStatus = !record.url
    ? 'missing-url'
    : accessibleRecordIds.has(record.id)
      ? 'accessible'
      : 'unverified';

  return {
    id: record.id,
    title: record.title,
    publisher: record.source,
    url: record.url,
    status,
    notes: status === 'accessible'
      ? 'Live URL checked during verification; no archive capture is recorded.'
      : status === 'unverified'
        ? 'URL recorded; accessibility and archive capture still require verification.'
        : 'Research record has no source URL or archive reference.',
  };
});

export const sourceRegistry: SourceRegistryEntry[] = [
  ...recordSources,
  {
    id: 'xiong-confseq-2026',
    title: 'ConfSeq: 3D molecular structures and AI',
    publisher: 'Xiong et al. / Nature Machine Intelligence',
    url: 'https://github.com/jiachengxiong/ConfSeq',
    archiveUrl: undefined,
    status: 'accessible',
    notes: 'Repository was accessible during verification; the cited research module currently attributes this work incorrectly as Zheng et al. and needs correction.',
  },
];

export function getSourceVerificationSummary() {
  return sourceRegistry.reduce(
    (summary, source) => {
      summary.total += 1;
      summary[source.status] += 1;
      if (!source.archiveUrl) summary.missingArchives += 1;
      return summary;
    },
    { total: 0, accessible: 0, unverified: 0, 'missing-url': 0, missingArchives: 0 },
  );
}
