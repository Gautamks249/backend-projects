# Image Upload App API

This Express API uploads image files to ImageKit and saves each image URL and
optional caption in MongoDB. It is used by the
[React frontend](../frontend/README.md).

## Run the API

From this directory, install the dependencies:

```sh
npm install
```

Create a `.env` file in `image-upload-app/backend`:

```env
MONGO_URI=mongodb://127.0.0.1:27017/image-upload-app
IMAGEKIT_PK=your_imagekit_private_key
```

Replace the values with your own. Keep real credentials private.

Start the API:

```sh
node server.js
```

The API listens at `http://localhost:3000`.

## API routes

### Upload an image

`POST /upload-image` accepts `multipart/form-data`:

- `image`: required image file
- `caption`: optional text

Example:

```sh
curl -X POST http://localhost:3000/upload-image \
  -F "image=@./photo.jpg" \
  -F "caption=At the beach"
```

The response has a `post` object with the saved image URL and caption:

```json
{
  "message": "Image uploaded successfully",
  "post": {
    "_id": "saved-record-id",
    "image": "https://ik.imagekit.io/your-account/photo.jpg",
    "caption": "At the beach"
  }
}
```

### List uploaded images

`GET /my-images` returns saved image records:

```sh
curl http://localhost:3000/my-images
```

The response contains an array named `post`. Each item has an `_id`, `image`
URL, and `caption`.

## How it works

`server.js` loads environment variables, connects to MongoDB, and starts
Express. The upload route uses Multer to read the image into memory, then
`services/storage.service.js` sends it to ImageKit. The app saves the resulting
URL and caption using the Mongoose model in `models/post.model.js`. Image files
are stored in ImageKit; MongoDB stores their URLs and captions.
