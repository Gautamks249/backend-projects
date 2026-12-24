# Image Upload App

A simple practice app with a React frontend and an Express API. Upload an image with an optional caption, store its URL in MongoDB, and view saved images in the gallery.

## Preview

### Upload image

![Image upload page preview](./screenshots/upload-image.png)

### My images

![Image gallery preview](./screenshots/my-images.png)

## Requirements

- Node.js and npm
- MongoDB
- An ImageKit account and private key

## Start the backend

From `image-upload-app/backend`, install dependencies:

```sh
npm install
```

Create `image-upload-app/backend/.env` with your local MongoDB connection string and ImageKit private key:

```env
MONGO_URI=mongodb://127.0.0.1:27017/image-upload-app
IMAGEKIT_PK=your_imagekit_private_key
```

Start the API:

```sh
node server.js
```

The backend listens on `http://localhost:3000`. See the [backend README](./backend/README.md) for the API details.

## Start the frontend

In another terminal, from `image-upload-app/frontend`, install dependencies and start Vite:

```sh
npm install
npm run dev
```

Open `http://localhost:5173`. Vite forwards the frontend's `/upload-image` and `/my-images` requests to the backend.

## Frontend checks

From `image-upload-app/frontend`:

```sh
npm run lint
npm run build
```

Keep credentials in the backend `.env` file. Never commit real secrets.
