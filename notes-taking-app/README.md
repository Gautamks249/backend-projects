# Notes API

A small Express and MongoDB API for creating, listing, updating, and deleting notes. Each note has two fields: `title` and `description`.

## Requirements

- Node.js and npm
- A MongoDB connection string
- Postman

## Run the server

Run these commands from the `notes-taking-app` directory.

1. Install dependencies from the project directory:

   ```sh
   npm install
   ```

2. Create a `.env` file in the project root and set `MONGO_URI` to your MongoDB connection string. Do not include a database name in the value; the application connects to the `p1` database.

   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net
   ```

   Replace the placeholders locally with your own MongoDB connection details. Never put real credentials in source files, this README, or a commit. The `.env` file is excluded by `.gitignore`.

3. Start the server:

   ```sh
   node server.js
   ```

   The API listens on `http://localhost:3000`.

## Send requests with Postman

For requests with a body, select **Body → raw → JSON** and set the `Content-Type` header to `application/json`.

### Create a note

- Method: `POST`
- URL: `http://localhost:3000/notes`
- Body:

  ```json
  {
    "title": "Shopping list",
    "description": "Milk, bread, and apples"
  }
  ```

The response returns the created note in the `note` field.

### List notes

- Method: `GET`
- URL: `http://localhost:3000/notes`

The response contains your notes in the `notes` array. Copy a note's `_id` from this response to update or delete it.

### Update a note

- Method: `PATCH`
- URL: `http://localhost:3000/update/<note_id>`
- Body: include either or both fields to change.

  ```json
  {
    "title": "Groceries",
    "description": "Milk and bread"
  }
  ```

### Delete a note

- Method: `DELETE`
- URL: `http://localhost:3000/delete/<note_id>`

Replace `<note_id>` with the note's `_id` returned by the list request.

## Credential safety

- Keep database credentials in your local `.env` file; do not commit or share it.
- If a credential is exposed, revoke or rotate it in MongoDB Atlas immediately, then update your local `.env`.
- Do not add secrets to `z.txt`, source files, screenshots, or Postman collections that you share.
