# mysocialapp

A REST API for a small social network: accounts with email verification, JWT sessions, profiles with image upload, a feed with visibility rules, reactions and friend requests.

Built with Node.js, TypeScript, Express 5, MongoDB and Redis.

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20.6%2B-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%209-47A248?logo=mongodb&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-6-DC382D?logo=redis&logoColor=white)

## Overview

mysocialapp is a backend-only project. It exposes a JSON API over Express and a GraphQL endpoint, stores data in MongoDB, and uses Redis for short-lived state: OTP codes, resend throttles, lockouts and login sessions.

The code is organized in layers, so HTTP handlers stay thin and business logic stays testable:

- **Controllers** parse the request, run validation and call a service.
- **Services** hold the business rules (auth flows, post visibility, reactions).
- **Repositories** wrap Mongoose models behind one small base class.
- **Models** define the schemas, indexes and query hooks.

Every response uses the same envelope:

```json
{
  "status": 200,
  "data": {},
  "message": "Success"
}
```

## Tech stack

| Layer | Choice |
| --- | --- |
| Language | TypeScript (strict, compiled to CommonJS) |
| Runtime | Node.js 20.6+ |
| HTTP | Express 5 |
| Database | MongoDB with Mongoose 9 |
| Cache / sessions | Redis 6 (`redis` client) |
| Auth | JSON Web Tokens (`jsonwebtoken`), bcrypt password hashing |
| Validation | Zod |
| File uploads | Multer (memory storage), `file-type` magic-number checks, AWS SDK v3 (S3) |
| Email | Nodemailer over Gmail |
| GraphQL | `graphql` + `graphql-http` |

## Features

### Accounts and authentication

- Sign-up with bcrypt-hashed passwords and a 6-digit OTP sent by email.
- OTP codes are stored hashed in Redis with a 5-minute TTL, never in plain text and never in the database.
- Resend is throttled (60 seconds) and repeated failed attempts trigger escalating lockouts.
- Login returns a JWT access token (1 hour) and a refresh token (7 days). Both carry a session id (`jti`) that is stored in Redis for 7 days, so a session can be revoked server-side before the token expires.
- The auth middleware verifies the token, loads the user, rejects unverified accounts, and checks the session still exists in Redis.
- Role-based authorization (`user`, `admin`, `superAdmin`) through a separate middleware.
- Password reset with an emailed OTP and the same attempt limits as sign-up.
- Phone numbers are encrypted at rest with AES-256-CBC and decrypted transparently through schema getters.

### Profiles and media

- Profile image upload through `PATCH /user/Image`.
- Uploads go to memory first, then the real file type is checked from the magic number (`file-type`) instead of trusting the `Content-Type` header, then the file is streamed to S3 with a generated, non-guessable key.
- A hard-disk storage mode is also available for local development.

### Posts

- Create a post with text, up to 5 image attachments, or both.
- Visibility per post: `public`, `friends`, or `onlyme`.
- Tag other users; tag ids are validated against real accounts before saving.
- Per-post `allowComments` flag.
- Paginated feed (`page`, `limit`, max 50) sorted newest first, filtered by a single visibility query so a user only ever sees posts they are allowed to see.
- Soft delete: posts and their comments are marked `deletedAt` instead of being removed, and a Mongoose pre-hook keeps deleted documents out of every read.
- Reactions (like, love, smile, angry, wow, sad) handled atomically with one MongoDB update pipeline, so adding, switching or removing a reaction is a single round trip with no read-modify-write race.

### Friends

- Send a friend request, list pending requests (both incoming and outgoing), accept or reject.
- A pre-save hook blocks duplicate and reciprocal requests, so two users cannot end up with conflicting pending requests.

### Comments

- Comment schema with threaded replies (`commentId` parent reference), virtual `replies` and `repliesCount`, reactions, soft delete, and an index on `(postId, commentId, createdAt)`.

## API reference

All routes are JSON. Protected routes need `Authorization: Bearer <accessToken>`.

### Users `/user`

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/user/signup` | No | Create an account and send the verification OTP |
| POST | `/user/confirmEmail` | No | Verify the account with `{ email, otp }` |
| POST | `/user/resendOtp` | No | Resend the verification OTP |
| POST | `/user/resetPassword` | No | Send a password-reset OTP |
| PATCH | `/user/confirmPasswerd` | No | Set a new password with `{ email, otp, passwerd }` |
| POST | `/user/login` | No | Log in with `{ idntfair, passwerd }`, where `idntfair` is an email or username |
| GET | `/user/GitProfile` | Yes | Return the current user |
| PATCH | `/user/Image` | Yes | Upload a profile image (`multipart/form-data`, field `file`) |
| POST | `/user/Send-Frind` | Yes | Send a friend request `{ to }` |
| GET | `/user/Send-Frind` | Yes | List pending friend requests |
| PATCH | `/user/Send-Frind` | Yes | Accept or reject a request `{ frindReq, status }` |

### Posts `/posts`

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| POST | `/posts` | Yes | Create a post (`multipart/form-data`: `content`, `availability`, `allowComments`, `tags`, `attachments[]`) |
| GET | `/posts` | Yes | Paginated feed (`page`, `limit`, optional `userId`) |

### GraphQL

| Method | Path | Description |
| --- | --- | --- |
| ALL | `/graphql` | GraphQL endpoint served by `graphql-http` |

The GraphQL schema is a small sandbox (`sayHello`, `Numbers`, a `mutationss` field) used to try the setup. The REST API is the main interface.

### Example: sign up, log in, call a protected route

```bash
# 1. Create an account
curl -X POST http://localhost:3000/user/signup \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "Omar",
    "LastName": "Reda",
    "username": "omar",
    "email": "omar@example.com",
    "phone": "+201000000000",
    "passwerd": "Str0ngPassw0rd",
    "age": 22
  }'

# 2. Confirm the OTP that arrives by email
curl -X POST http://localhost:3000/user/confirmEmail \
  -H "Content-Type: application/json" \
  -d '{"email": "omar@example.com", "otp": "123456"}'

# 3. Log in
curl -X POST http://localhost:3000/user/login \
  -H "Content-Type: application/json" \
  -d '{"idntfair": "omar", "passwerd": "Str0ngPassw0rd"}'

# 4. Use the access token
curl http://localhost:3000/user/GitProfile \
  -H "Authorization: Bearer <accessToken>"
```

## Project structure

```
src/
├── index.ts                  Express app, middleware, route mounting, error handler
├── config.ts                 Reads every secret from process.env
├── Db/
│   ├── Mongoose.conected.ts  MongoDB connection
│   ├── Redis.connect.ts      Redis client
│   └── model/                Mongoose schemas: user, Post, Comment, FrindRequst
├── Graph.Ql/                 GraphQL schema wiring
├── middelware/
│   ├── auth.ts               JWT verification, session check, role guard
│   └── validation.ts         Zod request validation
├── model/
│   ├── usermodel/            User controller, service, types, validation, GraphQL
│   ├── PostModel/            Post controller, service, types, validation
│   └── CommentModel/         Comment types
├── repo/                     Repositories over the Mongoose models
└── utils/
    ├── aws/                  S3 client and upload helpers
    ├── email/                Nodemailer transport, OTP template, OTP generator
    ├── multer/               Upload configuration and magic-number file check
    ├── security/             AES-256-CBC encryption, bcrypt hashing
    └── redis.server.ts       Redis key builders
```

## Getting started

### Requirements

- Node.js 20.6 or newer (the start script uses `--env-file`, and `--watch` for reloading)
- A MongoDB database (local or Atlas)
- A Redis instance
- An S3 bucket and an IAM user with write access
- A Gmail account with an app password for sending OTP mail

### Install

```bash
git clone https://github.com/omarmeroo32/mysocialapp.git
cd mysocialapp
npm install
```

### Configure

The app reads its configuration from `config/.env`, which is ignored by git. Create it from the example file:

```bash
mkdir -p config
cp .env.example config/.env
```

Then fill in the values:

| Variable | Required | Purpose |
| --- | --- | --- |
| `port` | Yes | HTTP port the server listens on |
| `Db_Mongo_UrL` | Yes | MongoDB connection string |
| `Buffer` | Yes | 32-character key used for AES-256-CBC encryption of phone numbers |
| `ACCESS_TOKEN_SECRIT` | Yes | Secret used to sign access tokens |
| `REFRESHTOKEN_TOKEN_SECRIT` | Yes | Secret used to sign refresh tokens |
| `host_Redis` | Yes | Redis host |
| `username_Redis` | Yes | Redis username |
| `passwerd_Redos` | Yes | Redis password |
| `port_Redis` | No | Redis port, declared in config |
| `EMAIL` | Yes | Gmail address used to send OTP mail |
| `PASS_EMAIL` | Yes | Gmail app password |
| `REGIAN` | Yes | AWS region |
| `BUCKUP_NAME` | Yes | S3 bucket for uploads |
| `ACCESS_KEY` | Yes | AWS access key id |
| `SECRIT_ACCESS_KEY` | Yes | AWS secret access key |
| `APPLICTION_NAME` | Yes | Prefix for generated S3 object keys |
| `ACCESS_TOKEN`, `ACCESS_TOKEN_SECRET_KEY`, `END_POINT`, `BUCET_NAME`, `APPLICATION_NAME`, `PAUBLIC_URL` | No | Cloudflare R2 client, drafted and not wired into the upload flow yet |

Generate a key for `Buffer` instead of inventing one:

```bash
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

### Build and run

The start script runs the compiled output in `dist/`, so compile after any change in `src/`:

```bash
npx tsc          # compile src/ to dist/
npm start        # node --env-file=./config/.env --watch ./dist/index.js
```

The server prints the port it is listening on once MongoDB connects.

## Security notes

- No secret is committed. Every credential is read from `process.env` in `src/config.ts`, and `config/` and `.env` are in `.gitignore`.
- Passwords are hashed with bcrypt (cost 10); OTP codes are hashed the same way before they are cached.
- Access and refresh tokens carry a session id that is checked against Redis on every protected request, so logout and revocation work before the token expires.
- Uploaded files are validated by their magic number, not by the declared MIME type, and stored under generated keys.
- Phone numbers are encrypted at rest with AES-256-CBC and a random IV per value.
- All request bodies, queries and params that reach a write path go through Zod schemas with `strictObject`, so unknown fields are rejected.

## Roadmap

- Expose the comment endpoints (create, list replies, delete) that the schema and repository already support.
- Wire the post update, delete and reaction services to routes; the logic is written, the routes are not mounted yet.
- Replace the GraphQL sandbox with the real schema once the REST surface is stable.
- Add integration tests against a throwaway Mongo and Redis.
- Add a `build` script and a Dockerfile for one-command deploys.

## License

ISC
