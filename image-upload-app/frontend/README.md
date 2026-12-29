# Image Upload App Frontend

This React and Vite website lets you upload an image with an optional caption
and browse previously uploaded images. Start the
[backend API](../backend/README.md) before using the pages.

## Run the frontend

From this directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Use the pages

- `/upload`: choose an image, optionally enter a caption, and select **Upload
  image**. The page shows an image preview and upload status.
- `/my-images`: view the image URLs and captions saved by the backend.
- `/` redirects to `/upload`.

The Vite development server forwards `/upload-image` and `/my-images` requests
to `http://localhost:3000`. No frontend environment file is needed for the
default local setup.

## Check the frontend

```sh
npm run lint
npm run build
```
