import { describe, expect, it } from 'vitest';
import { getSourceVerificationSummary, sourceRegistry } from './source-registry';
import { researchRecords } from './research-ingestion';

describe('source registry', () => {
  it('tracks every research record and the external ConfSeq source', () => {
    expect(sourceRegistry.length).toBeGreaterThan(1);
    expect(sourceRegistry.some((source) => source.id === 'xiong-confseq-2026')).toBe(true);
  });

  it('keeps the corrected Binnie source and verified October research identifiers', () => {
    const expected = [
      ['binnie-fang-vector-ptycho-hopf-2026', 'https://arxiv.org/abs/2606.27365'],
      ['lin-spin-proximity-graphene-2026', 'https://doi.org/10.1038/s41467-026-71915-w'],
      ['tseng-bcn-p-channel-2026', 'https://doi.org/10.1038/s41586-026-11047-9'],
      ['dinh-uote-chiral-afm-2026', 'https://doi.org/10.1038/s41586-026-11073-7'],
      ['xie-ouroworld-periodic-4dgs-2026', 'https://arxiv.org/abs/2610.12461'],
      ['zhang-crsbr-polariton-2026', 'https://doi.org/10.1038/s41563-026-02751-y'],
      ['qiu-huang-perovskite-spin-cascade-2026', 'https://doi.org/10.1038/s41566-026-02027-6'],
      ['wang-yu-helical-edge-altermagnet-stm-2026', 'https://doi.org/10.1038/s41586-026-11257-1'],
      ['tornow-soavi-nonlinear-cd-berry-curvature-2026', 'https://doi.org/10.1038/s41566-026-02025-8'],
      ['yama-wu-gap-diamond-siv-spin-photon-2026', 'https://doi.org/10.1364/OPTICAQ.607235'],
      ['prabhu-dixit-forbidden-quantum-harmonics-2026', 'https://doi.org/10.1103/v886-ypf7'],
      ['coelho-zhao-lc-skyrmion-hall-2026', 'https://doi.org/10.1038/s41567-026-03379-0'],
      ['duffy-tu-spin-fluctuation-pairing-lcco-2026', 'https://doi.org/10.1038/s41567-026-03454-6'],
      ['bnl-great-sky-superconducting-neural-plasma-2026', 'https://www.bnl.gov/newsroom/news.php?a=123222'],
      ['khalid-patel-optical-beam-shaping-pt-co-2026', 'https://doi.org/10.1038/s41467-026-77572-3'],
      ['kobori-cryptochrome-chiral-spin-2026', 'https://doi.org/10.1021/acs.jpclett.6c02747'],
      ['heimig-weber-res2-polaritonic-flatbands-2026', 'https://doi.org/10.1038/s41563-026-02776-3'],
      ['sbalbi-kronenberger-spontaneous-valency-2026', 'https://doi.org/10.1038/s41563-026-02787-0'],
      ['ling-xiong-diffusive-memristor-hots-2026', 'https://doi.org/10.1038/s41563-026-02815-z'],
    ];

    for (const [id, url] of expected) {
      const source = sourceRegistry.find((entry) => entry.id === id);
      expect(source?.url).toBe(url);
      expect(source?.status).toBe('accessible');
    }
  });

  it('does not promote modeled forbidden graphene harmonics to experimental evidence', () => {
    const record = researchRecords.find((item) => item.id === 'prabhu-dixit-forbidden-quantum-harmonics-2026');
    expect(record?.evidenceLevel).toBe('INFERRED');
    expect(record?.timeline?.tag).toBe('INFERRED');
    expect(record?.summary).toContain('theoretical');
  });

  it('keeps the liquid-crystal Hall result distinct from magnetic texture transport', () => {
    const record = researchRecords.find((item) => item.id === 'coelho-zhao-lc-skyrmion-hall-2026');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.tags).toContain('liquid-crystals');
    expect(record?.summary).toContain('not evidence of electrically driven magnetic hopfion transport');
  });

  it('distinguishes measured LCCO magnetotransport from model-inferred pairing', () => {
    const record = researchRecords.find((item) => item.id === 'duffy-tu-spin-fluctuation-pairing-lcco-2026');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.tags).toContain('model-supported-mechanism');
    expect(record?.summary).toContain('does not directly observe');
    expect(record?.summary).toContain('No HELIOS skyrmion');
  });

  it('keeps the million-per-second superconducting chip claim scoped to input samples', () => {
    const record = researchRecords.find((item) => item.id === 'bnl-great-sky-superconducting-neural-plasma-2026');
    expect(record?.stage).toBe('current');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.tags).toContain('technical-paper-pending');
    expect(record?.summary).toContain('One million input samples per second is NOT a million complete plasma simulations per second');
    expect(record?.summary).toContain('not demonstrated');
  });

  it('keeps multishot optical domains separate from device-speed and hopfion claims', () => {
    const record = researchRecords.find((item) => item.id === 'khalid-patel-optical-beam-shaping-pt-co-2026');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.publishedAt).toBe('2026-09-15');
    expect(record?.tags).toContain('multishot-nucleation');
    expect(record?.summary).toContain('NOT a measured memory-device benchmark');
    expect(record?.summary).toContain('No single-shot on-chip writer');
  });

  it('retains the cryptochrome spectroscopy and predicted compass boundary', () => {
    const record = researchRecords.find((item) => item.id === 'kobori-cryptochrome-chiral-spin-2026');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.publishedAt).toBe('2026-10-30');
    expect(record?.tags).toContain('model-fitted-ciss');
    expect(record?.summary).toContain('332.5 mT');
    expect(record?.summary).toContain('not measured magnetic navigation');
  });

  it('preserves the distinction between optical band topology and magnetic hopfion states', () => {
    const record = researchRecords.find((item) => item.id === 'heimig-weber-res2-polaritonic-flatbands-2026');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.publishedAt).toBe('2026-10-29');
    expect(record?.tags).toContain('momentum-space-polarization-topology');
    expect(record?.summary).toContain('directional, not 2D-flat');
    expect(record?.summary).toContain('no magnetic hopfion');
  });

  it('does not confuse emergent ligand valency with magnetic nanoparticle connectivity', () => {
    const record = researchRecords.find((item) => item.id === 'sbalbi-kronenberger-spontaneous-valency-2026');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.publishedAt).toBe('2026-11-02');
    expect(record?.tags).toContain('spontaneous-valency');
    expect(record?.summary).toContain('ligand deformability');
    expect(record?.summary).toContain('not evidence of magnetic exchange');
  });

  it('keeps the measured diffusive memristor system distinct from HELIOS magnetic reservoir claims', () => {
    const record = researchRecords.find((item) => item.id === 'ling-xiong-diffusive-memristor-hots-2026');
    expect(record?.publishedAt).toBe('2026-11-26');
    expect(record?.evidenceLevel).toBe('DEMONSTRATED');
    expect(record?.tags).toContain('tunable-relaxation');
    expect(record?.summary).toContain('28 × 14');
    expect(record?.summary).toContain('91.14% hardware');
    expect(record?.summary).toContain('93.12% software');
    expect(record?.summary).toContain('downsampled N-MNIST');
    expect(record?.summary).toContain('or any magnetic hopfion');
  });

  it('does not report an incomplete registry as fully verified', () => {
    const summary = getSourceVerificationSummary();
    expect(summary['missing-url']).toBeGreaterThan(0);
    expect(summary.missingArchives).toBe(summary.total);
  });
});
