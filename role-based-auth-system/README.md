# Role-Based Auth System

A small Express and MongoDB learning project with two roles: `user` and `artist`.

## What it demonstrates

- Registering and logging in with a hashed password
- Storing a JWT in an HTTP-only cookie
- Checking a login cookie on a protected route
- Restricting the artist dashboard to artist accounts

## Run locally

1. Install Node.js and MongoDB access.
2. In this folder, install dependencies:

   ```sh
   npm install
   ```

3. Create a `.env` file with your own values:

   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_long_random_secret
   ```

4. Start the server:

   ```sh
   npm start
   ```

The server waits for MongoDB to connect before it starts listening.

## Routes

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/register` | Create a `user` or `artist` account |
| POST | `/login` | Log in and set the authentication cookie |
| GET | `/` | Check the current login |
| GET | `/artist/dashboard` | Example route restricted to artists |

Example registration body:

```json
{
  "name": "Example Artist",
  "email": "artist@example.com",
  "password": "choose-a-password",
  "role": "artist"
}
```

Omit `role` or set it to `user` to create a regular user.

For browser requests from a separate frontend, send credentials so the browser
includes the cookie. The CORS origin may also need to be configured for that
frontend.

This is a learning project, not a production-ready authentication system.
