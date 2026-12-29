# Role-Based Auth System

A Node.js and Express API using MongoDB for user accounts, JWT cookies for
authentication, and ImageKit for artist music uploads.

## Features

- Register and log in as a `user` or `artist`
- Hash passwords with bcrypt
- Issue an HTTP-only authentication cookie containing a JWT
- Protect routes and restrict artist-only actions
- Upload music to ImageKit and save its title, URL, and artist in MongoDB

## Requirements

- Node.js
- A MongoDB database
- An ImageKit account and private API key

## Setup

1. Install dependencies from this directory:

   ```sh
   npm install
   ```

2. Create a `.env` file in this directory:

   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_long_random_secret
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   ```

   Keep `.env` private; do not commit credentials.

3. Start the API:

   ```sh
   npm start
   ```

The server connects to MongoDB before listening on the configured port (3000
by default).

## API

All endpoints are served from `http://localhost:3000` by default.

| Method | Path | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register` | None | Create a `user` or `artist` account and log in |
| POST | `/auth/login` | None | Log in and set the authentication cookie |
| GET | `/auth/` | Required | Check the current authenticated user |
| GET | `/auth/artist/dashboard` | Artist | Example artist-only route |
| POST | `/music/upload` | Artist | Upload a music file and save its metadata |

### Register

Send JSON with `name`, `email`, and `password`. Set `role` to `artist` for an
artist account; if omitted, the account role defaults to `user`.

```json
{
  "name": "Example Artist",
  "email": "artist@example.com",
  "password": "choose-a-password",
  "role": "artist"
}
```

To register and save the authentication cookie for the upload example:

```sh
curl -i -c cookies.txt -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Example Artist\",\"email\":\"artist@example.com\",\"password\":\"choose-a-password\",\"role\":\"artist\"}"
```

Successful registration and login set an HTTP-only cookie named `token`.
Include that cookie in requests to protected endpoints.

### Upload music

Only authenticated artists can upload music. Send a `multipart/form-data`
request with a `title` field and a `file` field. The file is uploaded to the
ImageKit `/music` folder; its URL and metadata are stored in MongoDB.

```sh
curl -X POST http://localhost:3000/music/upload \
  -b cookies.txt \
  -F "title=Example track" \
  -F "file=@/path/to/track.mp3"
```

The registration example saves the cookie to `cookies.txt`; the upload request
passes it with `-b cookies.txt`. Browser clients making cross-origin requests
may also need credentialed requests and an appropriately configured CORS origin.

This is a learning project, not a production-ready authentication system.
