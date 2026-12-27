# HueIC Virtual Lab – Clean Redesign

Minimalist motor-drive training MVP: 3D scene, VFD frequency setting, motor pole options, RUN/STOP, ramp and load controls, live numeric values, oscilloscope-style traces and one quick-test explanation.

## Deploy to Netlify
- Push the contents of this folder to a GitHub repository.
- In Netlify choose Add new site → Import an existing project → GitHub.
- Build command: leave blank. Publish directory: `.`
- Deploy site.

Three.js and OrbitControls load from public CDNs, so internet access is required. The instrument readings and waveforms are simulated, not hardware measurements. The 3D model is a procedural teaching visualization, not a manufacturer CAD model.
