# Image Upload App frontend

The React and Vite frontend for the image upload app. It lets you upload an image with an optional caption and browse your saved images.

## Run locally

1. Start the backend on `http://localhost:3000` (see [the backend README](../backend/README.md)).
2. From this directory, install dependencies and start Vite:

   ```sh
   npm install
   npm run dev
   ```

Vite proxies `/upload-image` and `/my-images` requests to the backend.

## Checks

```sh
npm run lint
npm run build
```
