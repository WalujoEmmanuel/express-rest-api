# Express REST API

[![codecov](https://codecov.io/gh/WalujoEmmanuel/express-rest-api/graph/badge.svg?token=N44S3ETWFT)](https://codecov.io/gh/WalujoEmmanuel/express-rest-api)

A small REST API for managing users, built with Express. I made it to practise endpoint testing with Jest and Supertest, and running those tests with GitHub Actions on every push.

Users are kept in memory, so the list resets when the server restarts.

## Run it

```bash
npm install
npm start
```

The API runs at http://localhost:3000.

## Endpoints

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get one user |
| POST | `/api/users` | Create a user (`username` and `name`) |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

An unknown ID returns `404`. Creating a user with a username that is already taken returns `400`.

## Run the tests

```bash
npm test
```
