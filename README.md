# Backend Practice Projects

This repository contains three small projects for practicing APIs, databases,
authentication, and file uploads. Each project is independent and has its own
README and dependencies.

## Projects

- [Notes-taking app](./notes-taking-app/README.md) — an Express API that stores
  notes in MongoDB. It can create, list, update, and delete notes.
- [Image upload app](./image-upload-app/README.md) — a React website and Express
  API. Images are uploaded to ImageKit, while their URLs and captions are saved
  in MongoDB.
- [Role-based auth system](./role-based-auth-system/README.md) — an Express API
  with user and artist accounts, JWT cookie authentication, artist music
  uploads, and album creation.

## Requirements

- Node.js and npm
- MongoDB for each project
- An ImageKit account and private key for the image upload and role-based auth
  projects

Each app is started from its own folder, not from the repository root. See its
README for setup instructions, environment variables, API examples, and how its
parts work together.

Keep `.env` files and real credentials private. Do not commit secrets.
