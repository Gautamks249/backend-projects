# Notes-taking App

A small Express API that saves notes in MongoDB. A note has a `title` and a
`description`. The API can create, list, update, and delete notes.

## Requirements

- Node.js and npm
- MongoDB
- An API client such as curl or Postman

## Run the API

Run these commands from the `notes-taking-app` folder:

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Create a `.env` file with your MongoDB connection string:

   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net
   ```

   The app adds `/p1` to this connection string and uses the `p1` database.
   Keep your real connection string in `.env`; do not put it in a source file
   or commit it.

3. Start the server:

   ```sh
   node server.js
   ```

The API listens at `http://localhost:3000`.

## API

Send JSON bodies with the `Content-Type: application/json` header. Replace
`<note_id>` with a note's `_id` from the list response.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/notes` | Create a note |
| GET | `/notes` | Get all notes |
| PATCH | `/update/<note_id>` | Update a note |
| DELETE | `/delete/<note_id>` | Delete a note |

### Create a note

Both `title` and `description` can be sent in the body:

```sh
curl -X POST http://localhost:3000/notes \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Shopping list\",\"description\":\"Milk, bread, and apples\"}"
```

The response includes the saved note in `note`.

### List notes

```sh
curl http://localhost:3000/notes
```

The response contains the notes in the `notes` array. Copy a note's `_id` to
use it in the update or delete request.

### Update a note

Send either or both fields. Fields you leave out are not changed:

```sh
curl -X PATCH http://localhost:3000/update/<note_id> \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Groceries\"}"
```

The API responds with a success message.

### Delete a note

```sh
curl -X DELETE http://localhost:3000/delete/<note_id>
```

The API responds with a success message.

## How it works

`server.js` loads `.env`, connects to the `p1` MongoDB database, and starts
Express. The routes in `src/app.js` use the Mongoose model in
`src/models/post.model.js` to save and retrieve notes.
