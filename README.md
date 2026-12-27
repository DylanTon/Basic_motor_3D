# HueIC Virtual Lab — Industrial Realistic MVP

## Deploy to Netlify
This is a static website. No npm build step is required.
1. Upload the contents of this folder to a GitHub repository (include `index.html` and `netlify.toml`).
2. In Netlify, import the repository.
3. Build command: leave blank. Publish directory: `.`.
4. Deploy.

Three.js is loaded from unpkg via Import Map. The browser must have internet access to load the 3D engine.

## Features
- Industrial-style VFD and 3-phase induction motor 3D scene
- Orbit/zoom camera controls by drag and wheel
- RUN/STOP controls, 0–50 Hz setpoint, ramp and load controls
- Live VFD display and simulated RPM/current/torque/voltage readouts
- Motor rotor, shaft and cooling fan animated during operation

## Important
Educational visual simulation only; readings are model-generated, not actual instrument measurements. This MVP uses procedural geometry, not a manufacturer CAD model. Replace the geometry with licensed/owned GLB assets for photorealistic equipment.
