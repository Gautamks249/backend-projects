# Image Upload API

A small Express and MongoDB backend that uploads images to ImageKit and stores each image URL with an optional caption.

## Requirements

- Node.js and npm
- A MongoDB connection string
- An ImageKit private key

## Run the server

Run these commands from the `image-upload-app/backend` directory:

1. Install dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file in the backend directory:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/image-upload-app
   IMAGEKIT_PK=your_imagekit_private_key
   ```

   Replace the values with your own MongoDB connection string and ImageKit private key. Keep real credentials in `.env`; do not commit them.

3. Start the server:

   ```sh
   node server.js
   ```

   The API listens on `http://localhost:3000`.

## Upload an image

Send a `POST` request to `http://localhost:3000/upload-image` as `multipart/form-data`:

- `image`: the image file
- `caption`: optional caption text

The backend uploads the image to ImageKit, then saves its URL and caption in MongoDB. The response includes the created post.

## Request flow

1. `server.js` loads environment variables, initiates the MongoDB connection, and starts the Express server.
2. `src/app.js` handles the upload route and reads the image into memory with Multer.
3. `services/storage.service.js` sends the image to ImageKit and returns the upload result.
4. `models/post.model.js` defines the MongoDB post model used to store the image URL and caption.

Frontend setup and integration documentation will be added when the frontend is created.
