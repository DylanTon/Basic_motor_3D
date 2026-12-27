# HueIC Virtual Lab 3D – Motor Drive Pro MVP

## Deploy to Netlify (no build command required)
1. Upload the contents of this folder to a GitHub repository (keep `index.html`, `main.js`, `style.css`, and `netlify.toml` at repository root).
2. In Netlify, import the repository.
3. Build command: leave blank.
4. Publish directory: `.`
5. Deploy.

The 3D engine is loaded from jsDelivr CDN, so the site needs internet access in the browser. This demo uses procedural Three.js geometry (detailed VFD and induction motor), not a photorealistic CAD/Blender asset. Simulation values are illustrative, not validated electrical measurements.

Controls: drag to orbit, scroll to zoom, click equipment, slider / presets to set 0–50 Hz, Start/Stop, Home view, Explore construction.

## Fix for browser error 'Failed to resolve module specifier three'
The index.html now includes an Import Map mapping the bare specifier `three` used internally by OrbitControls to the Three.js 0.161.0 module URL. Keep the import map in the HTML head before main.js is loaded as a module.
