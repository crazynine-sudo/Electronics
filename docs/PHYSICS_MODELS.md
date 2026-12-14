# Scientific models and limits

All internal quantities in SI, positive passive sign convention, conventional current direction. Document parameter sources, model versions, valid domains and approximation level. These are proposed teaching models; validate them before implementation. Do not claim real hardware measurement.

## Linear circuits and measurements
KCL: sum of currents leaving a node = 0; KVL: sum of voltage drops around a loop = 0. Resistor v=Ri; capacitor i=C dv/dt; inductor v=L di/dt. In DC steady state ideal capacitor open, ideal inductor short. MNA solves Gx=b with ideal source constraints; use scaled residual checks and detect floating nodes. For transient use backward Euler initially, e.g. capacitor i_n=C(v_n-v_(n-1))/dt. Refine timestep and compare analytic references. For sinusoidal steady state use Z_R=R, Z_C=1/(j omega C), Z_L=j omega L; specify peak versus RMS phasors.

Voltage meter: finite parallel input resistance (default illustrative 10 Mohm); current meter: series burden resistance (illustrative configurable 0.1 ohm), solve the whole circuit in constant-voltage or constant-current mode as required by compliance, including faults. Resistance measurement only with source off and capacitor energy discharged. DC power P=VI; AC real power mean(v*i); sinusoidal P=Vrms Irms cos(phi). RMS=sqrt(mean(x^2)); average and RMS are distinct. Absolute error=abs(measured-reference); relative percentage=100*absolute error/abs(reference), undefined at zero. Quantization and seeded noise are simulated, not evidence of actual instrument accuracy.

RC step: v_C(t)=V_final+(V_initial-V_final) exp(-t/(RC)). Tau=RC. Reference R=1000 ohm, C=1e-6 F, V_final=5 V from zero: tau=1 ms; v(tau)=3.1606028 V.

## Oscillators
NE555 ideal astable: capacitor charges via R1+R2 to 2 VCC/3 and discharges via R2 to VCC/3. t_high=ln(2)(R1+R2)C; t_low=ln(2)R2 C; T=sum; f=1/T; duty=t_high/T. R1=10 kohm, R2=20 kohm, C=1 uF gives T=34.657359 ms, f=28.8539 Hz, duty=60%. Initial startup from zero differs from steady state; model startup separately or start at steady-state threshold and disclose. Ideal output levels 0/VCC; real NE555 output swing and discharge voltage differ. Choose valid component ranges based on datasheet before claiming nonideal fidelity.

Ideal symmetric op-amp Schmitt oscillator: output +/-Vsat, thresholds +/-beta*Vsat, 0<beta<1; T=2RC ln((1+beta)/(1-beta)); duty=0.5. Include topology and polarity explicitly; not a real op-amp bandwidth model.

## Signal processing
Sine x=A sin(2 pi f t+phi)+offset, A is peak amplitude. Square/triangle defined with explicit duty/phase conventions. For centered sine Vrms=A/sqrt(2); square A; triangle A/sqrt(3). For uniform samples dt=1/fs, DFT X[k]=sum_n x[n] exp(-j2pi kn/N), f_k=k fs/N. One-sided amplitude scaling 2|X[k]|/N except DC and Nyquist; state window and coherent gain if used. Nyquist criterion for bandlimited signals fs>2 fmax; square waves not bandlimited. Alias demo must compare original and reconstructed/sample spectrum with labels. Scope trigger must not alter physical samples.

## Transistor switches
BJT teaching approximation, low-side NPN: I_B=max(0,(Vin-VBE)/RB), I_C=min(beta*I_B,max(0,(VCC-VCEsat)/RL)) for resistive load, VCE=VCC-I_C RL. Cutoff I_B=0, active if beta*I_B below saturation limit, saturation otherwise. Illustrative VBE=0.7 V, VCEsat=0.2 V, beta=100; not a calibrated real device. For the LED experiment implement and validate a separate validated forward-voltage or diode model and series resistor. Conduction loss VCE*IC, base power distinct. Switching delay requires calibrated capacitance/storage parameters; do not infer from static model.

Enhancement NMOS teaching square-law model (long channel, no channel-length modulation): Vov=VGS-Vth; off if Vov<=0; triode ID=k*(Vov*VDS-VDS^2/2) for 0<=VDS<Vov; saturation ID=k*Vov^2/2 for VDS>=Vov. k in A/V^2. Solve load line ID=(VCC-VDS)/RL within valid interval. Ideal off leakage zero; gate current zero in DC; real devices have capacitance and leakage. Distinguish MOSFET saturation from BJT saturation; an on-state MOSFET switch ideally operates in linear region. Do not claim real RDS(on) without a calibrated model.

Ideal PWM 0/VCC: Vavg=D VCC, Vrms=VCC sqrt(D), resistive Pavg=D VCC^2/R. D in [0,1]; handle endpoints exactly. LED brightness schematic unless photometric model provided. Frequency does not change ideal average at fixed duty. Motor simulation requires additional electrical and mechanical model.

## Digital IC
CMOS inverter: PMOS pulls up, NMOS pulls down; logic abstraction NOT. Gate truth tables exact. Quantitative VTC only with a documented PMOS/NMOS model and current balance. Default logic delay zero or explicitly specified event delay, not fabricated chip timing. Use binary truth tables, test all inputs; detect unsupported feedback. Chip structures and fabrication are illustrative, not manufacturer layouts.

## Nanoelectronics
FinFET and GAAFET: geometric cross sections and gate coverage; normalized field/channel illustration is not a solved Poisson/transport field. No numerical leakage, speed or power claims for commercial nodes without calibrated sources. If compact proxy curves are added, label parameters illustrative and reuse the same normalization for comparisons.

Rectangular barrier for equal effective mass m and E between 0 and V0: kappa=sqrt(2m(V0-E))/hbar; exact T=[1+V0^2 sinh^2(kappa a)/(4E(V0-E))]^-1. Use consistent joules and meters (eV and nm converted at boundary). For large kappa*a use stable log-domain evaluation; limit E near V0 handled analytically or restrict domain. WKB exponential approximation T~exp(-2 kappa a) for thick barrier; not exact. Use electron rest mass by default, label effective mass choice. Example E=1 eV, V0=3 eV, a=0.5 nm, m=m_e gives exact transmission about 0.00253 (fraction); confirm independently in tests. No classical path visualized as quantum fact.

STM educational model: I=I_ref exp[-2 kappa (z-z_ref)] at fixed bias and simplified local density of states; kappa=sqrt(2m phi)/hbar, phi effective barrier. Generate clearly synthetic surface; constant-current feedback adjusts height toward target current with bounded step and stability checks. Illustrative phi=4 eV; delta z=0.1 nm gives I_new/I_old about 0.129. Real STM contrast includes electronic density of states, tip and bias effects; no material-specific accuracy claim.

## References to consult and verify before implementing
- Texas Instruments NE555 datasheet: https://www.ti.com/lit/ds/symlink/ne555.pdf
- OpenStax University Physics Volume 2 (circuits): https://openstax.org/details/books/university-physics-volume-2
- OpenStax University Physics Volume 3 (quantum mechanics): https://openstax.org/details/books/university-physics-volume-3
- MIT OpenCourseWare, Circuits and Electronics: https://ocw.mit.edu/
- IBM Research semiconductor publications: https://research.ibm.com/
- Device-specific BJT/MOSFET datasheets from manufacturers after device selection.
These are reference starting points, not an independently audited bibliography. Record exact document revision, relevant pages and parameter provenance during implementation.
