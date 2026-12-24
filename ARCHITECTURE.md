# Real-Time-Object-Detection

## How it works

The model loader initializes TensorFlow and COCO-SSD. React manages camera, canvas and speech controls. Model inference runs on the device.

Start with [src/services/detection.ts](src/services/detection.ts).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Check camera permission and model loading on localhost or HTTPS.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
