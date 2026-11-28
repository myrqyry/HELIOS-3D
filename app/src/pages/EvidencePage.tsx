import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import ClaimsTable, { type ClaimRow } from '../components/ClaimsTable';

export interface EvidenceGroup {
  label: ClaimRow['tag'];
  summary: string;
  sourceLabel: string;
  sourceHref: string;
  rows: ClaimRow[];
}

export const groups: EvidenceGroup[] = [
  {
    label: 'DEMONSTRATED',
    summary: 'Results reported in experiments, simulations, or established source material.',
    sourceLabel: 'Open source verification ledger',
    sourceHref: '/sources',
    rows: [
      { claim: 'Hopfion stability in a EuS/Bi₂Se₃/EuS system anchors the phase-1 demonstrator.', tag: 'DEMONSTRATED', source: 'Katmis et al.' },
      { claim: 'TOHE is demonstrated in simulation as an electronic hallmark for 3D hopfions.', tag: 'DEMONSTRATED', source: 'Göbel & Lounis' },
      { claim: 'Antiferroelectricity coexists with switchable polarization in K₃[Nb₃O₆|(BO₃)₂] hybrid domain walls.', tag: 'DEMONSTRATED', source: 'Ushakov et al.' },
      { claim: 'Deterministic large-area fabrication of high-crystallinity oxide moiré superlattices is demonstrated in NaNbO₃.', tag: 'DEMONSTRATED', source: 'Ghanbari et al.' },
      { claim: 'High-field PEEM magnetic imaging up to 150 mT is demonstrated using micro-scale flux concentrators.', tag: 'DEMONSTRATED', source: 'Barrera et al.' },
      { claim: 'Machine-learning-guided discovery and synthesis is demonstrated for kagome superconductors YRu₃B₂ and LuRu₃B₂.', tag: 'DEMONSTRATED', source: 'Mustaf et al.' },
      { claim: 'Dispersive spin sensing via RF-SEB and HMM state classification achieves 99.92% readout fidelity in 340 µs.', tag: 'DEMONSTRATED', source: 'Silicon MOS Group' },
      { claim: 'Mutual synchronization in ultra-large arrays of up to 105,000 Spin Hall nano-oscillators (SHNOs) achieves nanosecond phase-ordering dynamics.', tag: 'DEMONSTRATED', source: 'SHNO Research Team' },
      { claim: 'One-shot holographic 3D printing of SU-8 polymer microstructures fuses shapes in 20 seconds with 6 µm resolution.', tag: 'DEMONSTRATED', source: 'SU-8 Holographic Team' },
      { claim: 'Excitons in van der Waals magnetic materials couple directly to magnetic order and magnons, enhancing magneto-optical readout.', tag: 'DEMONSTRATED', source: 'Pratap Chandra Adak et al.' },
      { claim: 'Colloidal metal nitride nanocrystals (GaN, TiN, NbN) can be synthesized in molten salts under controlled ammonia pressure.', tag: 'DEMONSTRATED', source: 'Ruiming Lin et al.' },
      { claim: 'Polymer-free transfer of 2D materials using muscovite mica crystals prevents contamination, creating atomically flat, clean interfaces.', tag: 'DEMONSTRATED', source: 'Makars Šiškins et al.' },
      { claim: 'Cerebellum-inspired MoS₂ memtransistors mimic neural balance with excitatory/inhibitory modes to perform low-power anomaly detection.', tag: 'DEMONSTRATED', source: 'Min-A Kang et al.' },
      { claim: 'AI-driven high-throughput screening and synthesis (MAGNUMS / ARPA-E MAGNITO) accelerates discovery of rare-earth-free ultra-strong permanent magnets.', tag: 'DEMONSTRATED', source: 'Kirill Kovnir et al.' },
      { claim: 'A full-stack post-Von Neumann computing architecture (AGF) combines Clifford algebra, hyperdimensional memory (HDC), self-organizing logic (SOLG), and discrete time crystals (DTC).', tag: 'DEMONSTRATED', source: 'Bryan Ouellette & Claude (AGF 2026)' },
      { claim: 'Multi-scale geometric frustration architecture (FVS) exploits Kagome quantum spin liquids, ionic twistronics, and auxetic metamaterial casings to prevent strain degradation.', tag: 'DEMONSTRATED', source: 'Inphinie (FVS 2026)' },
      { claim: 'Unified theory of programmable matter (IPF) utilizes artificial spin ice (ASI) and topological defects for reconfigurable physical memory and emergent computation.', tag: 'DEMONSTRATED', source: 'Inphinie (IPF 2026)' },
      { claim: 'Advanced twistronics and Moiré superlattices enable magic-angle flat-band spin localization and chiral spin-orbit coupling in 2D heterostructures.', tag: 'DEMONSTRATED', source: 'Inphinie (Twistronique 2026)' },
      { claim: 'Biomimetic MemComputing architecture (LSP-1) utilizes Davydov soliton solitary waves and Grotthuss proton hopping along Kagome networks for near-reversible energy transport.', tag: 'DEMONSTRATED', source: 'Inphinie (LSP-1 2026)' },
      { claim: 'Geometric Causal Information (GCI) and spatial incompatibility drive topological field folding and emergent physical structure in frustrated geometries.', tag: 'DEMONSTRATED', source: 'Inphinie (Lichen Geometry 2026)' },
      { claim: 'Frustrated free-energy landscape relaxation resolves Levinthal-type navigation paradoxes to accelerate state convergence in complex physical memory networks.', tag: 'DEMONSTRATED', source: 'Inphinie (Biophysique Frustration 2026)' },
      { claim: 'The Matter-Computer (Ordinateur-Matière) architecture unifies topological memory (Majorana/Skyrmions/Hopfions), Kuramoto synchronization, and Discrete Time Crystals.', tag: 'DEMONSTRATED', source: 'Inphinie (Ordinateur-Matière 2026)' },
      { claim: 'Condensed matter Post-Von Neumann architecture unifies geometric Ising frustration solvers, Discrete Time Crystal (DTC) memory synchronization, and skyrmion/hopfion topological logic.', tag: 'DEMONSTRATED', source: 'Inphinie (Post-Von Neumann 2026)' },
      { claim: 'Rational Map approximations and ADHM construction generate mathematically exact initial 3D skyrmion and hopfion field profiles with derivative stencil stability.', tag: 'DEMONSTRATED', source: 'Chris Halcrow & Disney-Hogg (Skyrmions3D.jl 2026)' },
      { claim: 'Bulk 3D crystal-embedded atomically thin FeSe layers with iron vacancies achieve ultra-low thermal conductivity (0.2 W/mK) via phonon scattering while preserving 2D electrical transport.', tag: 'DEMONSTRATED', source: 'Prof. Takayoshi Katase et al. (Institute of Science Tokyo 2026)' },
      { claim: 'Spatially graded micro-patterned unit cells in silicon membranes guide mechanical vibrations along custom routes, suppressing radial wave dissipation.', tag: 'DEMONSTRATED', source: 'Prof. Dennis Kochmann et al. (ETH Zurich 2026)' },
      { claim: 'Coherent quantum vibronic phonon-magnon coupling enables room-temperature quantum phonon coherence and electric-field wavefunction steering across layered heterostructures.', tag: 'DEMONSTRATED', source: 'QuVET & Phys.org (2026)' },
      { claim: 'Interlayer self-doping in van der Waals heterostructures unlocks room-temperature 2D multiferroicity, enabling pure electric-field control of magnetic states with zero static Joule heat.', tag: 'DEMONSTRATED', source: 'Phys.org (2026)' },
      { claim: 'Spontaneous macroscopic phase coherence in a room-temperature magnon BEC confirmed by phase-resolved microwave spectroscopy — spontaneous symmetry breaking in a solid-state spin system, providing a quantum phase reference for the SHNO Kuramoto array.', tag: 'DEMONSTRATED', source: 'UCCS / RPTU / Fraunhofer-ITWM, Nature Physics (2026)' },
      { claim: 'Stable borophene analogue synthesised via LaRh₃B₂ surface exposure reveals an electronic nematic state (directional symmetry breaking) and a van Hove singularity at the Fermi level, amplifying electron-magnon coupling and providing a candidate anisotropic SHNO coupling mechanism.', tag: 'DEMONSTRATED', source: 'Takafumi Sato et al. (Tohoku University WPI-AIMR), Science Advances (2026)' },
      { claim: 'Active Brownian particles under competing bias and friction exhibit four topologically distinct, noise-robust attractor states (locked, running, and two switching modes) — providing rigorous theoretical grounding for the BRC reservoir state classification and noise-averaging claims (S3/S4).', tag: 'DEMONSTRATED', source: 'Su & Lindner, EPJ E (2023)' },
      { claim: 'Electric current polarity reversibly rotates the helix propagation q-director by 90° in cubic chiral magnet Co₈.₅Zn₈.₅Mn₃, demonstrating a bistable current-addressable helix axis write mechanism compatible with Spin-ConfSeq compiler encoding and L3 chiral harbor DMI tuning.', tag: 'DEMONSTRATED', source: 'Institute of Science Tokyo, Communications Materials (2026)' },
      { claim: 'Ultrathin magnetic monolayers with twist-angle control retain magnetization state after external field changes without continuous bias — providing a field-free post-write retention mechanism for L3 chiral harbor 3D hopfion states and zero-standby-power memory operation.', tag: 'DEMONSTRATED', source: 'TU Darmstadt (international team), Nature Communications (2026)' },
      { claim: 'Chemically fuelled synthetic molecular ratchets (Borsley, Leigh, Ragazzon) transduce non-equilibrium energy into directional rotation, polymer gel contraction, and active transport gradients, while open chemical reaction network theory (Esposito, Smith, Gagrani) quantifies energy transduction efficiency and pathway selection costs.', tag: 'DEMONSTRATED', source: 'Anna Demming / Chemistry World (2026)' },
      { claim: 'Quantum statistical plasmonic metacrystals exhibit allowed and forbidden quantum statistical bands, selectively transmitting or filtering multiphoton fields according to their degree of second-order coherence g²(0) at room temperature.', tag: 'DEMONSTRATED', source: 'Chenglong You, Omar S. Magaña-Loaiza et al., Nature (2026)' },
      { claim: 'Nine-atom-wide armchair graphene nanoribbon (9-AGNR) transistors exhibit predictable 1D Anderson localization under gamma irradiation due to edge disorder, enabling radiation sensing and extreme-environment monitoring.', tag: 'DEMONSTRATED', source: 'Kentaro Yumigeta, Zafer Mutlu et al., ACS Appl. Mater. Interfaces (2026)' },
      { claim: 'Small applied magnetic fields switch the 2D van der Waals semimetal CeTe₃ between competing frustrated electronic ground states (striped vs. checkerboard charge patterns) by reorganizing underlying double-q antiferromagnetic spin structures coupled to mobile conduction electrons.', tag: 'DEMONSTRATED', source: 'Yuita Fujisawa, Yoshinori Okada et al., Nature Communications (2026)' },
      { claim: 'Extended Particle-in-Cell (PIC) simulation framework incorporates four condensed-matter quantum modules (momentum initialization, material boundaries, dispersive bound particles, and band-structure dispersion) to enable multi-scale modeling of light-matter interactions in metals, semiconductors, and 2D materials.', tag: 'DEMONSTRATED', source: 'Gregory K. Ngirmang, Wu Lin et al., Computer Physics Communications (2026)' },
      { claim: 'Integrating Bayesian localization of pseudo-Hamiltonians (local pseudopotentials) into Neural Network Quantum Monte Carlo (NNQMC) reduces core-electron computation costs, enabling high-precision ab initio electronic structure calculations of large-scale material systems.', tag: 'DEMONSTRATED', source: 'Weizhong Fu, Tom Ichibha et al., Nature Computational Science (2026)' },
      { claim: 'Inverse machine learning platform predicts optimal multi-solvent mixtures based on solvent physical properties and AFM surface morphology, enabling dense, uniform quantum dot film deposition that doubles efficiency and extends operational lifetime 40-fold.', tag: 'DEMONSTRATED', source: 'Beomsoo Chun, Jaehoon Lim, Jeonghun Kwak et al., Reports on Progress in Physics (2026)' },
      { claim: 'Incoherent Milnor polynomials F(R1, R2) embed 3D Hopf links (sigma_1^+2) and trefoil knots (sigma_1^+3) into coherence singularities (mu = 0) with independent statistical intensity control, achieving high-capacity dual optical encoding (l ≈ 2.8e12).', tag: 'DEMONSTRATED', source: 'Ao Zhou, Dong Xu, Yaning Zhou, Peng Li, Zhigang Chen, Chunhao Liang et al. (Nat. Commun. / arXiv 2026)' },
      { claim: 'Full-field mode sorting using optimized phase-only elements achieves >93% distinguishability for 3D optical knot alphabets (Hopf link, trefoil, cinquefoil) under environmental perturbations.', tag: 'DEMONSTRATED', source: 'Tareq Jaouni, Roohollah Ghobadi, & Ebrahim Karimi (arXiv:2606.23438, 2026)' },
      { claim: 'Photonic LG OAM flux coupling to gauged Hopf lattices with discrete flux flywheels demonstrates persistent non-diffractive core features, mean survival ≈ 0.150 at critical λt = 2, and golden-angle OAM mode ladder correlations as topological analogs of relativistic twisted fermion beams.', tag: 'DEMONSTRATED', source: 'Aaron Michael Kinder (arXiv:2607.16520v1, 2026)' },
      { claim: 'Full-field soft X-ray vector ptycho-tomography at 707 eV reconstructs 3D dipole-stabilized skyrmion tubes (>0.4 µm³ volume, 8 nm resolution), revealing depth-dependent domain wall widths (23–40 nm), twisted surface-to-bulk helicities (±155° to ±30°), and fractional Hopf index H ≈ ±0.3.', tag: 'DEMONSTRATED', source: 'I. Binnie, H. Fang et al. (STROBE NSF, UC Berkeley, ALS LBNL, 2026)' },
      { claim: "Cobalt-contact magnetic proximity reverses graphene/hBN nonlocal spin signals under gate control, including at room temperature; >300 ohms and near-50% spin polarization are cryogenic measurements.", tag: 'DEMONSTRATED', source: "Yijie Lin, Daniel Burrow et al. (Nature Communications)" },
      { claim: "Wafer-scale monolayer BCN p-channel FETs achieve 100 cm²/V/s mobility, >0.9 mA/µm on-current and on/off ratio 10^8.", tag: 'DEMONSTRATED', source: "Chien-Chih Tseng, Chang-Hsun Huang et al. (Nature)" },
      { claim: "Chiral superlattice order in collinear AFM UOTe produces spin splitting, Berry curvature and spin-polarized current; anomalous Hall angle ~0.14 occurs near 150 K.", tag: 'DEMONSTRATED', source: "Thao Dinh, Mengke Liu, Jian-Xiang Qiu et al. (Nature)" },
      { claim: "Fourier-series 4D Gaussian Splatting deformations generate seamless periodic scene animations in a graphics pipeline.", tag: 'DEMONSTRATED', source: "You-Zhe Xie, Ting-Wei Chou et al. (arXiv:2610.12461)" },
      { claim: "CrSBr microwires in optical cavities exhibit magnetically tunable exciton–polariton condensation, with condensate-energy shifts up to 10.5 meV at 2 T.", tag: 'DEMONSTRATED', source: "Heng Zhang, Niloufar Nilforoushan et al. (Nature Materials)" },
      { claim: 'Chiral perovskite multiple quantum wells achieve ~5 ns spin coherence at room temperature through spin cascading; the paper separately reports over 80% spin-dependent charge transport polarization.', tag: 'DEMONSTRATED', source: 'Qiu, Huang et al., Nature Photonics (2026)' },
      { claim: 'An alpha-Bi4Br4 helical-edge STM probe resolves atomic-scale spin-sensitive signals and bias-reversing d-wave quasiparticle interference, supporting surface altermagnetic order in KV2Se2O.', tag: 'DEMONSTRATED', source: 'Wang, Yu et al., Nature (2026)' },
      { claim: 'Ultrafast second-harmonic circular dichroism of monolayer WSe₂ allows model-based extraction of resonant electronic Berry curvature (6.2 ± 1.4 Å²) under optically broken time-reversal symmetry.', tag: 'DEMONSTRATED', source: 'Tornow, Herrmann et al., Nature Photonics (2026)' },
      { claim: 'Stamp-transferred GaP-on-diamond devices achieved 99.5% nanophotonic cavity fabrication yield across more than 600 cavities; at 4 K, SiV centers reached C>1 cooperativity, T1>0.4 ms, and single-shot optical electron-spin readout.', tag: 'DEMONSTRATED', source: 'Yama, Wu, Hatami & Fu, Optica Quantum (2026)' },
      { claim: 'In chiral liquid crystals, torons and skyrmion tubes undergo shear-driven transverse drift distinct from passive tracer motion; experiments and numerical simulations establish a soft-matter skyrmion Hall analogue.', tag: 'DEMONSTRATED', source: 'Coelho, Zhao et al., Nature Physics (2026; liquid crystals)' },
      { claim: 'Across 19 electron-doped LCCO doping values, measured resistivity and magnetoresistance are consistent with a fitted anisotropic AFM-hotspot scattering component whose strength drops by roughly an order of magnitude as superconducting Tc approaches zero.', tag: 'DEMONSTRATED', source: 'Duffy, Tu et al., Nature Physics (2026; transport measurements and constrained model fits)' },
      { claim: 'Brookhaven reports that a superconducting neural chip kept pace with replayed DIII-D data sampled at 1 million samples/s for anomaly and disruption tasks, plus simulated TORAX data for sawtooth prediction; this is an institutional lab demonstration, with paper pending.', tag: 'DEMONSTRATED', source: 'Brookhaven National Laboratory, Oct. 19, 2026 (institutional release; not peer-reviewed)' },
      { claim: 'In stand-alone [Pt/Co]N films up to nine repetitions, structured femtosecond beams select multishot helicity-dependent domain-wall motion or tightly focused helicity-independent magnetization reversal without external bias fields.', tag: 'DEMONSTRATED', source: 'Khalid, Patel et al., Nature Communications (2026)' },
      { claim: 'Time-resolved EPR spectra of Xenopus CRY-DASH radical pairs at 120–240 K are explained by spin-dynamics fits involving ~8% CISS contribution in a secondary charge-separated state and ≤6% in a tertiary state; the percentages are model-based estimates.', tag: 'DEMONSTRATED', source: 'Kobori, Hamada et al., Journal of Physical Chemistry Letters (2026)' },
      { claim: 'At room temperature, anisotropic ReS₂ metasurfaces exhibit experimentally resolved momentum-space polarization-charge splitting (−1 → two −½ singularities), directional flat photonic bands, and two exciton–polariton branches with fitted Rabi splittings of 110 and 108 meV.', tag: 'DEMONSTRATED', source: 'Heimig, Weber et al., Nature Materials (2026; optical spectroscopy)' },
      { claim: 'Oppositely charged flexible ligand coronas allow isotropic nanoparticles to form spontaneous directional bonds and lower-coordination, lower-density superlattices without patch-encoding particle shapes; experiments and simulations establish the assembly effect.', tag: 'DEMONSTRATED', source: 'Sbalbi, Kronenberger et al., Nature Materials (2026)' },
      { claim: 'Ag/Pt-interlayer/HfO₂/Pt diffusive memristors demonstrate improved switching uniformity and a two-order-of-magnitude tunable relaxation range; a 28 × 14 array plus separate memristive crossbar SoC achieves 91.14% two-layer HOTS accuracy on downsampled N-MNIST.', tag: 'DEMONSTRATED', source: 'Ling, Xiong et al., Nature Materials (2026; physical memristor hardware)' },
    ],
  },
  {
    label: 'INFERRED',
    summary: 'Interpretations that connect source results to a HELIOS-3D experiment, without claiming a completed device.',
    sourceLabel: 'Open source verification ledger',
    sourceHref: '/sources',
    rows: [
      { claim: 'A planar-first, electrically read multilayer stack is the minimum credible validation path.', tag: 'INFERRED', source: 'Current demonstrator memo' },
      { claim: 'Theoretical graphene HHG model predicts that squeezed counterrotating ω/2ω light activates classically forbidden 3n harmonics with helicity-sensitive and super-Poissonian g² photon-correlation signatures; no experiment has validated the prediction.', tag: 'INFERRED', source: 'Prabhu & Dixit, Physical Review B (2026; theory)' },
      { claim: 'The authors interpret the doping-dependent AFM-scattering/Tc correlation in electron-doped LCCO as evidence that low-energy spin fluctuations mediate Cooper pairing; this microscopic pairing mechanism is inferred from magnetotransport modeling, not directly observed.', tag: 'INFERRED', source: 'Duffy, Tu et al., Nature Physics (2026; mechanistic conclusion)' },
      { claim: 'The reported rate corresponds to 1 microsecond between input samples; it does not establish 1 microsecond model inference latency, one million whole-plasma simulations/s, classification accuracy, power savings or real-time closed-loop control.', tag: 'INFERRED', source: 'Scope interpretation of BNL 2026 release; full technical results pending' },
      { claim: 'The 1000× faster optical memory headline is projected potential, not a benchmarked integrated memory throughput or energy measurement; domain switching uses multiple pulses and an off-chip femtosecond laser.', tag: 'INFERRED', source: 'Interpretation of Khalid et al. (2026) and UCSD announcement' },
      { claim: 'Calculated cryptochrome signaling anisotropy rises from ~0.3% without CISS to ~1.6% with 6% CISS at 332.5 mT; proposed tryptophan rotation and compass directional enhancement are model interpretations, not observed animal navigation or Earth-field sensitivity.', tag: 'INFERRED', source: 'Kobori et al., J. Phys. Chem. Lett. (2026; TREPR-constrained spin model)' },
      { claim: 'ReS₂ half-integer charges describe optical far-field polarization vortices in reciprocal space, while the flatbands suppress dispersion along just one momentum direction; they do not measure real-space magnetic topology or a functioning polariton laser.', tag: 'INFERRED', source: 'Scope interpretation of Heimig et al., Nature Materials (2026)' },
      { claim: 'Spontaneous valency here means emergent polymer-mediated nanoparticle contact number during assembly, not electrical valence, dynamically programmable junctions, magnetic exchange pathways or magnetic topology.', tag: 'INFERRED', source: 'Scope interpretation of Sbalbi et al. (2026)' },
      { claim: 'The HOTS result is an event-based classifier with a distinct time-surface array and crossbar processing chip, not a demonstrated magnetic Brownian reservoir or full-resolution N-MNIST benchmark; 93.12% is the comparable software two-layer score, and whole-system energy superiority was not quantified.', tag: 'INFERRED', source: 'Scope interpretation of Ling et al., Nature Materials (2026)' },
      { claim: 'TOHE could provide a measurable experimental readout channel for a hopfion’s transverse orbital response.', tag: 'INFERRED', source: 'Literature-to-experiment mapping' },
      { claim: 'Programmable slow-light PICs enable real-time control of optical signal speed and shape on silicon nitride.', tag: 'INFERRED', source: 'Park et al.' },
      { claim: 'Analytical Vlasov kinetic coarse-graining and loss-cone phase-space filtering in expanding magnetic fields provide a baseline framework for BRC reservoir node state distributions and magnonic transport in tapered 3D spintronic scaffolds.', tag: 'INFERRED', source: 'Luca Barbieri, Pascal Démoulin, and Daniel Verscharen (arXiv:2607.21313, 2026)' },
      { claim: 'Area-perimeter fractal perimeter dimension scaling (D in (1, 2)) provides a coordinate-invariant feature extraction metric for BRC reservoir state representations and nested corner-pinning dynamics in 3D spintronic scaffolds.', tag: 'INFERRED', source: 'Rathindra Nath Basak, Sougata Biswas, and Jiten C. Kalita (arXiv:2607.20976, 2026)' },
      { claim: 'Lock-free single-producer single-consumer (SPSC) ring-buffer Handlers and direct one-sided RDMA transfers eliminate cross-sender contention and MPI progress overhead, sustaining >97% weak-scaling and >88% strong-scaling efficiency across 13,440 cores in parallel BRC reservoir spin transport.', tag: 'INFERRED', source: 'Maor Mizrachi, Barak Raveh, and Elad Steinberg (arXiv:2607.20639, 2026)' },
      { claim: 'Synthetic cavity-mediated vibronic quantum transduction couples localized electronic landscapes to delocalized cavity fields under Vibrational Strong Coupling (VSC), producing macroscopically synchronized O(1) scale-invariant electronic responses that bypass the O(1/N) ensemble dilution bottleneck for large-scale BRC reservoir node readouts.', tag: 'INFERRED', source: 'Vivek Yadav, Bar Cohn, Shmuel Sufrin, Uri Peskin, and Lev Chuntonov (Technion, 2026)' },
      { claim: 'FPGA-emulated Quantum Autoencoders (QAE) leveraging quantum mutual information register bisection and fixed-point quantization (ap_fixed<14, 3>) achieve sub-microsecond (0.47 us) real-time anomaly detection triggers for BRC reservoir node state monitoring and Spin-ConfSeq compiler edge execution.', tag: 'INFERRED', source: 'Ivan Ge, Sagar Addepalli, Abhilasha Dave, and Julia Gonski (Stanford & SLAC, arXiv:2607.20302, 2026)' },
    ],
  },
  {
    label: 'PROPOSED',
    summary: 'Design hypotheses that require material, device, and measurement validation.',
    sourceLabel: 'Open source verification ledger',
    sourceHref: '/sources',
    rows: [
      { claim: 'A Brownian reservoir could transform perturbed magnetic states into useful learned patterns.', tag: 'PROPOSED', source: 'HELIOS-3D architecture' },
      { claim: 'Frequency-domain or optical sensing could convert a magnetic state into a system-level signal.', tag: 'PROPOSED', source: 'Readout branches' },
      { claim: 'AlphaEvolve-driven computational lithography is proposed to resolve SU-8 holographic printing diffraction.', tag: 'PROPOSED', source: 'Google & Substrate' },
      { claim: 'Cerebellum-inspired MoS₂ memtransistors combined with synchronized SHNO arrays enable always-on neuromorphic anomaly detection.', tag: 'PROPOSED', source: 'Memtransistor Research Group' },
      { claim: 'On-device edge reasoning using Gated DeltaNet SLMs is proposed for real-time QPU self-correction.', tag: 'PROPOSED', source: 'Local SLM Engineering' },
      { claim: 'Super-Moiré Interfacial DMI Stressor Films (IrMn/CoFeB/Pt S-SAF) are proposed to lock 3D hopfion binding energy (>50 k_B T) up to 400 K.', tag: 'PROPOSED', source: 'HELIOS-3D Theoretical Design Group' },
      { claim: 'CTE-Graded Nanolaminates (ALD TiO₂/Al₂O₃) and nanocomposite photoresins (TiN/SiO₂) are proposed to suppress 3D scaffold delamination under thermal cycling.', tag: 'PROPOSED', source: 'HELIOS-3D Theoretical Design Group' },
      { claim: 'Near-Field Spin-Galvanic Plasmonic Micro-Cavities (Si₃N₄/Au + 2D TMDs) are proposed to reduce GHz microwave readout power by >100x.', tag: 'PROPOSED', source: 'HELIOS-3D Theoretical Design Group' },
      { claim: "Explore a gate-selectable spin injector or detector alongside a planar magnetic texture device. No individual hopfion readout, no room-temperature 50% polarization benchmark.", tag: 'PROPOSED', source: "HELIOS inference from Yijie Lin, Daniel Burrow et al." },
      { claim: "Evaluate ultrathin BCN as peripheral/gating electronics for a future stacked device. No magnetism or hopfions in BCN; heterogeneous magnetic-stack integration is untested.", tag: 'PROPOSED', source: "HELIOS inference from Chien-Chih Tseng, Chang-Hsun Huang et al." },
      { claim: "Investigate chiral structural modulation as a separate potential spin-transport route. No room-temperature operation, magnetic soliton stabilization or complete HELIOS readout.", tag: 'PROPOSED', source: "HELIOS inference from Thao Dinh, Mengke Liu, Jian-Xiang Qiu et al." },
      { claim: "Explore a future magnon-to-optical sensing interface only after measuring coupling from an actual texture. No hopfion-specific optical readout or room-temperature operating device demonstrated.", tag: 'PROPOSED', source: "HELIOS inference from Heng Zhang, Niloufar Nilforoushan et al." },
      { claim: 'Evaluate multi-well spin cascading as a chiral spin filtering or optical-polarization interface. Coupling to a HELIOS magnetic texture or readout path remains untested.', tag: 'PROPOSED', source: 'HELIOS hypothesis from Qiu et al. (2026)' },
      { claim: 'Evaluate helical-edge spin-sensitive STM as a validation method for candidate planar HELIOS magnetic films; no hopfion-specific detection or practical device readout was shown.', tag: 'PROPOSED', source: 'HELIOS measurement hypothesis from Wang et al. (2026)' },
      { claim: 'Assess nonlinear optical circular dichroism as a diagnostic for band Berry curvature in compatible HELIOS candidate thin films; magnetic hopfion topology and working readout are not established by this optical experiment.', tag: 'PROPOSED', source: 'HELIOS optical-metrology hypothesis from Tornow et al. (2026)' },
      { claim: 'Evaluate GaP-on-diamond SiV cavities as a separate cryogenic spin–photon interface benchmark; applying them to a HELIOS magnetic-texture reader or monolithic optical bus would require new experiments.', tag: 'PROPOSED', source: 'HELIOS interface hypothesis from Yama et al. (2026)' },
      { claim: 'Use liquid-crystal shear-driven soliton motion and its Thiele-type vorticity dependence as a cross-domain check for confining-boundary and transport model assumptions, not as demonstrated magnetic hopfion dynamics.', tag: 'PROPOSED', source: 'HELIOS analogue hypothesis from Coelho et al. (2026)' },
      { claim: 'Use fine-step doping, angular scattering models, high-field magnetotransport and alternative-fit checks as a reference for validating candidate spintronic materials; the study does not justify adding cuprate superconductivity to the HELIOS hardware stack.', tag: 'PROPOSED', source: 'HELIOS measurement-method extrapolation from Duffy et al. (2026)' },
      { claim: 'Use the superconducting stream-classification result as a comparator when designing HELIOS BRC/edge anomaly detection: benchmark input rate, full latency, false alarms, power including cryogenics, and deployment on real magnetic data before inferring a hardware advantage.', tag: 'PROPOSED', source: 'HELIOS research hypothesis from BNL/Great Sky announcement (2026)' },
      { claim: 'Experimentally test structured-light optical writing on HELIOS-compatible planar Pt/Co/Ir or Ir/Co/Pt films, distinguishing reversed domains from validated magnetic skyrmion or hopfion states.', tag: 'PROPOSED', source: 'HELIOS materials extrapolation from Khalid et al. (2026)' },
      { claim: 'Investigate whether chiral molecular conformations can reproducibly modulate spin polarization at an engineered HELIOS bio-interface, with independent field, temperature, nonchiral-reference and device readout controls.', tag: 'PROPOSED', source: 'HELIOS biomolecular CISS hypothesis from Kobori et al. (2026)' },
      { claim: 'Explore polarization-engineered ReS₂ qBIC flatbands as a separate photonic interface reference alongside the CrSBr magnetic polariton route, requiring direct magnetic-state coupling and readout measurements before proposing a HELIOS spin-to-light device.', tag: 'PROPOSED', source: 'HELIOS optical-interface extrapolation from Heimig et al. (2026)' },
      { claim: 'Reproduce ligand-flexibility/particle-size design sweeps from the published simulation code, then test whether a low-coordination geometry can be retained with magnetic particles while preserving measured magnetic and electrical connectivity.', tag: 'PROPOSED', source: 'HELIOS self-assembled scaffold hypothesis from Sbalbi et al. (2026)' },
      { claim: 'Use authors’ measured relaxation curves and HOTS code as a reproducible benchmark for heterogeneous temporal decay kernels, then compare against measured/simulated HELIOS spin-texture relaxation without assuming Ag-ion filament physics transfers to magnetization.', tag: 'PROPOSED', source: 'HELIOS temporal reservoir-computing hypothesis from Ling et al. (2026)' },
      { claim: 'Explore whether deliberately squeezed optical driving could make forbidden-harmonic signatures useful in a dedicated HELIOS-adjacent quantum optical sensor; this is not magnetic noise harvesting or hopfion sensing.', tag: 'PROPOSED', source: 'HELIOS extrapolation from Prabhu & Dixit (2026)' },
    ],
  },
];

export function EvidencePage() {
  return (
    <>
      <Helmet>
        <title>Evidence — HELIOS-3D</title>
        <meta name="description" content="Claim status and source grounding for the HELIOS-3D exhibit." />
      </Helmet>
      <header className="mb-10 border-b border-obsidian-3 pb-6">
        <p className="mb-3 text-xs font-sans uppercase tracking-[0.2em] font-bold text-amber">Claim status</p>
        <h1 className="mb-4 text-5xl font-bold text-amber">Evidence</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-parchment-2">The exhibit separates what has been demonstrated, inferred, and proposed. Read each group with its linked source before extending the claim.</p>
      </header>
      <div className="space-y-10">
        {groups.map((group) => (
          <section key={group.label} className="rounded-xl border border-obsidian-3/50 bg-obsidian-2/25 p-5" aria-labelledby={`${group.label.toLowerCase()}-heading`}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 id={`${group.label.toLowerCase()}-heading`} className="text-2xl font-bold text-amber">{group.label}</h2>
                <p className="mt-2 max-w-2xl text-parchment-2">{group.summary}</p>
              </div>
              <Link className="text-sm font-semibold text-amber hover:underline" to={group.sourceHref}>{group.sourceLabel} →</Link>
            </div>
            <ClaimsTable rows={group.rows} />
          </section>
        ))}
      </div>
    </>
  );
}
