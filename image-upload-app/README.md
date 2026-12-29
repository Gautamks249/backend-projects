# Image Upload App

A small image gallery with a React frontend and an Express API. Choose an image,
optionally add a caption, upload it to ImageKit, and browse saved images.

## Requirements

- Node.js and npm
- MongoDB
- An ImageKit account and private key

## Run the backend

Open a terminal in `image-upload-app/backend`:

```sh
npm install
```

Create `image-upload-app/backend/.env`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/image-upload-app
IMAGEKIT_PK=your_imagekit_private_key
```

Start the API:

```sh
node server.js
```

It listens at `http://localhost:3000`. See the
[backend README](./backend/README.md) for API examples and response details.

## Run the frontend

In a second terminal, open `image-upload-app/frontend`:

```sh
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`). The site has an
upload page at `/upload` and a gallery at `/my-images`. The frontend proxies API
requests to the backend on port 3000.

## How the app works

1. The upload page sends the image and optional caption to the backend.
2. The backend sends the image bytes to ImageKit.
3. The backend saves the returned image URL and caption in MongoDB.
4. The gallery requests saved image records from the backend and displays them.

## Preview

### Upload image

![Image upload page preview](./screenshots/upload-image.png)

### My images

![Image gallery preview](./screenshots/my-images.png)

## Frontend checks

Run these commands from `image-upload-app/frontend`:

```sh
npm run lint
npm run build
```

Keep the ImageKit key in the backend `.env` file. Do not commit real credentials.
